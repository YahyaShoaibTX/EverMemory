import React, {useEffect, useState} from 'react';
import {Pressable, Text, View} from 'react-native';
import {router, useGlobalSearchParams, useLocalSearchParams} from 'expo-router';
import {Button, Loader, OtpField, Wrapper} from '@/components';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {useAuthStore} from '@/store';

const VerifyOTP = () => {
  const colors = useThemeColor();
  // const styles = createStyles(colors);
  const {isFromForget} = useLocalSearchParams();
  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyLoading, setIsVerifyLoading] = useState(false);
  const {isFromSignup, email} = useGlobalSearchParams();
  const user = useAuthStore(state => state.userData);
  const role = useAuthStore(state => state.userRole);
  const setUserData = useAuthStore(state => state.setUserData);
  const setToken = useAuthStore(state => state.setToken);
  const setRefreshToken = useAuthStore(state => state.setRefreshToken);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(seconds - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);
  const formatTime = (sec: any) => {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return `${minutes < 10 ? `0${minutes}` : minutes}:${
      seconds < 10 ? `0${seconds}` : seconds
    }`;
  };

  const handleVerifyOTP = async () => {
    otp.length === 6 && setIsVerifyLoading(true);
    showSuccess('OTP Verified Successfully');
    if (isFromForget) {
      router.replace('/auth/Login');
    } else {
      router.replace('/auth/CreateProfile');
    }
    return;
  };

  const handleResendOTP = async () => {
    setSeconds(60);
    showSuccess('OTP has been sent to your email.');
    return;
  };

  return (
    <Wrapper>
      <View style={{flex: 1, marginVertical: heightPixel(30)}}>
        <OtpField otp={otp} setOtp={setOtp} />
        <Text
          style={{
            color: colors.red,
            fontSize: fontPixel(24),
            fontFamily: fonts.bold,
            textAlign: 'center',
            marginTop: heightPixel(60),
          }}>
          {formatTime(seconds)}
        </Text>

        <Pressable
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: heightPixel(10),
          }}
          disabled={seconds > 0}
          onPress={handleResendOTP}>
          <Text
            style={{
              color: seconds != 0 ? colors?.gray400 : colors?.black,
              fontFamily: fonts.semibold,
              fontSize: fontPixel(16),
            }}>
            Send Again
          </Text>
        </Pressable>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title="confirm"
            onPress={handleVerifyOTP}
            disabled={otp?.length < 6}
          />
        </View>
      </View>

      <Loader visible={false} />
    </Wrapper>
  );
};

export default VerifyOTP;
