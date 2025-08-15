import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {Button, Loader, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';

const ForgetPassword = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const [seconds, setSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(false);

  // Formik setup
  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Email is required'),
    }),
    onSubmit: async values => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        router.navigate({
          pathname: '/auth/VerifyOTP',
          params: {isFromForget: 'true'},
        });
        setSeconds(60);
        showSuccess('OTP has been sent to your email.');
      }, 1000);
    },
  });

  // Countdown logic
  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);

  return (
    <Wrapper>
      <View style={{flex: 1, marginVertical: heightPixel(30)}}>
        <Text size={18} style={styles.text}>
          Enter your email address and we’ll send you a code to reset it.
        </Text>

        <TextInput
          leftIcon={appIcons?.userTB}
          noTitle
          placeholder="Email"
          value={formik.values.email}
          onChangeText={formik.handleChange('email')}
          onBlur={formik.handleBlur('email')}
          error={formik.errors.email}
          touched={formik.touched.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title={'Send Code'}
            onPress={formik.handleSubmit}
            isLoading={isLoading}
          />
          <Text color={colors.gray800} size={18} style={styles.bottomText}>
            Remember Password?{' '}
            <Text
              size={18}
              variant="medium"
              color={colors.secondary}
              onPress={() => router.navigate('/auth/Login')}>
              Log In
            </Text>
          </Text>
        </View>
      </View>

      <Loader visible={false} />
    </Wrapper>
  );
};

export default ForgetPassword;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    text: {
      textAlign: 'left',
      width: '97%',
    },
    bottomText: {
      textAlign: 'center',
      marginTop: heightPixel(10),
    },
  });
