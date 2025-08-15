import React, {useRef, useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Formik, FormikProps} from 'formik';
import {Button, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {loginForm, loginSchema} from '@/services/validators';
import {useAuthStore} from '@/store/slices/authSlice';

const Login = () => {
  const formikRef = useRef<FormikProps<any>>(null);
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {setRefreshToken, setToken, setUserRole, setUserData, isLoggedIn} =
    useAuthStore();

  const handleSignin = async (values: any) => {
    showSuccess('Login Successfully');
    setUserData({name: 'yahya'});
    router.replace('/(tabs)/Home');
    return;
  };

  return (
    <Wrapper>
      <Formik
        innerRef={formikRef}
        initialValues={loginForm}
        validationSchema={loginSchema}
        onSubmit={handleSignin}>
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
              placeholder="Password"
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
            <Pressable onPress={() => router.push('/auth/ForgetPassword')}>
              <Text
                size={16}
                color={colors.gray600}
                style={styles.forgotPassword}>
                Forgot Password?
              </Text>
            </Pressable>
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
        title="Log In"
        variant="primary"
        onPress={() => formikRef.current?.handleSubmit()}
        // fullWidth
      />
      <Text color={colors.gray800} size={18} style={styles.bottomText}>
        Don't have an account?{' '}
        <Text
          size={18}
          variant="medium"
          color={colors.secondary}
          onPress={() => router.replace('/auth/Signup')}>
          Sign Up
        </Text>
      </Text>
    </Wrapper>
  );
};

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    forgotPassword: {
      textAlign: 'right',
      marginTop: heightPixel(10),
    },
    bottomText: {
      color: colors?.gray800,
      textAlign: 'center',
      fontFamily: fonts?.medium,
      fontSize: fontPixel(18),
      marginTop: heightPixel(10),
      // marginVertical: heightPixel(15),
    },
    continueText: {
      textAlign: 'center',
    },
    signUpText: {
      color: colors?.secondary,
      fontFamily: fonts?.medium,
      fontSize: fontPixel(18),
      fontWeight: '600',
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

export default Login;
