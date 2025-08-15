import {useEffect, useState} from 'react';
import * as Font from 'expo-font';
import {fonts} from '@/constants/fonts';

export const useFonts = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const loadFonts = async () => {
      await Font.loadAsync({
        [fonts.bold]: require('../assets/fonts/Montserrat-Bold.ttf'),
        [fonts.regular]: require('../assets/fonts/Montserrat-Regular.ttf'),
        [fonts.medium]: require('../assets/fonts/Montserrat-Medium.ttf'),
        [fonts.semibold]: require('../assets/fonts/Poppins-SemiBold.ttf'),
      });
      setFontsLoaded(true);
    };

    loadFonts();
  }, []);

  return fontsLoaded;
};
