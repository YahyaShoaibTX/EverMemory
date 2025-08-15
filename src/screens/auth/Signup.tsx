import React, {useRef, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Formik, FormikProps} from 'formik';
import {Button, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {signupForm, signupSchema} from '@/services/validators';
import {useAuthStore} from '@/store/slices/authSlice';

const Signup = () => {
  const formikRef = useRef<FormikProps<any>>(null);
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const setRole = useAuthStore(state => state.setUserRole);
  const setToken = useAuthStore(state => state.setToken);
  const setRefreshToken = useAuthStore(state => state.setRefreshToken);
  const setUserData = useAuthStore(state => state.setUserData);

  const handleSignup = async (values: any) => {
    showSuccess('OTP has been sent to your email.');
    router.navigate('/auth/VerifyOTP');
    return;
  };

  return (
    <Wrapper>
      <Formik
        innerRef={formikRef}
        initialValues={signupForm}
        validationSchema={signupSchema}
        onSubmit={handleSignup}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          isValid,
        }: any) => (
          <>
            <TextInput
              leftIcon={appIcons?.userTB}
              noTitle
              placeholder="Full Name"
              value={values.fullName}
              onChangeText={handleChange('fullName')}
              onBlur={handleBlur('fullName')}
              error={errors.fullName}
              touched={touched.fullName}
              autoCapitalize="none"
            />
            <TextInput
              leftIcon={appIcons?.emailTB}
              noTitle
              placeholder="Email"
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              touched={touched.email}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              noTitle
              leftIcon={appIcons?.passTB}
              placeholder="Create Password"
              value={values.password}
              onChangeText={handleChange('password')}
              secureTextEntry={passwordVisible ? false : true}
              rightIcon={
                passwordVisible
                  ? appIcons?.passwordVisible
                  : appIcons?.passwordHide
              }
              rightIconPress={() => setPasswordVisible(!passwordVisible)}
              onBlur={handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              autoCapitalize="none"
            />
          </>
        )}
      </Formik>
      <View style={styles.seperator}>
        <View style={styles.seperatorLine} />
        <Text
          size={20}
          variant="medium"
          color={colors.gray400}
          style={styles.orContText}>
          or
        </Text>
        <View style={styles.seperatorLine} />
      </View>
      <Text color={colors.gray900} size={16} style={styles.continueText}>
        Continue with
      </Text>
      <View style={styles?.socialCont}>
        <View style={styles?.socialButton}>
          <Image source={appIcons?.google} style={styles?.socialImage} />
        </View>

        <View style={styles?.socialButton}>
          <Image source={appIcons?.apple} style={[styles?.socialImage]} />
        </View>
      </View>
      <View style={{flex: 1}} />
      <Button
        isLoading={false}
        style={{marginTop: heightPixel(50)}}
        title="Create account"
        variant="primary"
        onPress={() => formikRef.current?.handleSubmit()}
        // fullWidth
      />
      <Text color={colors.gray800} size={18} style={styles.bottomText}>
        Already have a account ?{' '}
        <Text
          size={18}
          variant="medium"
          color={colors.secondary}
          onPress={() => router.replace('/auth/Login')}>
          Log In
        </Text>
      </Text>
    </Wrapper>
  );
};

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    forgotPassword: {
      color: colors?.gray700,
      textAlign: 'right',
      fontFamily: fonts?.semibold,
      fontSize: fontPixel(16),
      marginTop: heightPixel(10),
    },
    bottomText: {
      textAlign: 'center',
      marginTop: heightPixel(10),
      // marginVertical: heightPixel(15),
    },
    continueText: {
      textAlign: 'center',
    },
    seperator: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: heightPixel(25),
    },
    orContText: {
      marginHorizontal: widthPixel(10),
    },
    seperatorLine: {
      backgroundColor: colors?.border,
      height: heightPixel(1),
      flex: 1,
    },
    socialCont: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: heightPixel(20),
      width: wp(50),
      alignSelf: 'center',
    },
    socialButton: {
      backgroundColor: colors?.gray200,
      height: wp(11),
      width: wp(19),
      borderRadius: wp(5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    socialImage: {
      height: '70%',
      width: '35%',
      resizeMode: 'contain',
    },
  });

export default Signup;
