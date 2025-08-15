//@ts-ignore
import {StyleSheet} from 'react-native';
import {colors} from '@/constants/colors';
//@ts-ignore
import {fonts} from '@/constants/fonts';
//@ts-ignore
import {fontPixel, heightPixel, widthPixel} from '@/services/responsive';

export const globalStyles = StyleSheet.create({
  headerTitle: {
    marginTop: heightPixel(20),
    color: colors?.themePrimary,
    fontSize: fontPixel(32),
    fontFamily: fonts?.appFont_800,
  },
  description: {
    marginVertical: heightPixel(20),
    color: colors?.Gray3,
    fontSize: fontPixel(16),
    fontFamily: fonts?.appFont_400,
    paddingHorizontal: widthPixel(15),
  },
  fabButton: {
    position: 'absolute',
    bottom: 20,
    shadowColor: colors?.black,
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowOpacity: 0.5,
    shadowRadius: 3.84,
    elevation: 5,
    right: 20,
    backgroundColor: colors?.themePrimary,
    borderRadius: heightPixel(10),
    padding: heightPixel(10),
  },
  termsQuestion: {
    fontSize: fontPixel(16),
    fontFamily: fonts?.appFont_800,
    color: colors?.Gray5,
    lineHeight: heightPixel(24),
  },
  privacyPolicyText: {
    fontSize: fontPixel(16),
    fontFamily: fonts?.appFont_400,
    color: colors?.Gray5,
    lineHeight: heightPixel(24),
  },
  inputContainer: {
    height: heightPixel(50),
    width: '100%',
    marginTop: heightPixel(15),
    paddingHorizontal: widthPixel(10),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F3F3', // Light gray background
    borderRadius: heightPixel(10), // Rounded corners
    paddingVertical: heightPixel(10),
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
});
