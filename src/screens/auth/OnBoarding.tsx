import React, {useEffect} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Text, Wrapper} from '@/components';
import {appImages} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';
import {Storage} from '@/services/storage';
import {useAuthStore} from '@/store/slices/authSlice';

const OnBoarding = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const {setUserData, logout} = useAuthStore();

  useEffect(() => {
    Storage.setItem('isOnboarding', 'true');
  }, []);

  return (
    <Wrapper containerStyle={{paddingHorizontal: 0, paddingVertical: 0}}>
      <Image source={appImages.onBoarding} style={styles.image} />

      <View style={styles.textContainer}>
        <Text size={35} style={styles.heading}>
          This is where the real players find each other.
        </Text>
        <Text size={16} style={styles.subHeading}>
          Join a global community of athletes and clubs. Find players near you,
          chat, and host tournaments — all in one place.
        </Text>
      </View>
      <View style={{flex: 1}} />
      <Button
        style={{marginVertical: heightPixel(50)}}
        title="Find Your Next Match"
        onPress={() => {
          logout();
          router.replace('/auth/Signup');
        }}
      />
    </Wrapper>
  );
};

export default OnBoarding;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    image: {
      width: wp(140),
      height: wp(120),
      resizeMode: 'contain',
      alignSelf: 'flex-start',
    },
    textContainer: {
      alignItems: 'center',
      paddingHorizontal: wp(8),
    },
    heading: {
      marginVertical: heightPixel(20),
      textAlign: 'left',
    },
    subHeading: {
      textAlign: 'left',
    },
  });
