import React from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontAwesome6} from '@expo/vector-icons';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface AuthWrapperProps {
  children: React.ReactNode;
  canGoBack?: boolean;
  scrollable?: boolean;
  bottomComponent?: React.ReactNode;
  heading?: string;
  subHeading?: string;
  tag?: string;
  onBackPress?: () => void | null;
}

const AuthWrapper = (props: AuthWrapperProps) => {
  const {
    children,
    scrollable = true,
    heading,
    subHeading,
    tag,
    onBackPress,
  } = props;
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const {bottom} = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: bottom + wp(5),
      }}>
      <View
        style={{
          paddingTop: wp(16),
          backgroundColor: colors.primary,
          paddingHorizontal: wp(4),
          paddingBottom: wp(5),
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          {onBackPress && (
            <TouchableOpacity
              hitSlop={15}
              activeOpacity={0.8}
              onPress={onBackPress}
              style={{zIndex: 999}}>
              <FontAwesome6
                style={{marginBottom: 0, marginLeft: 5}}
                name="chevron-left"
                size={20}
                color={colors.text}
              />
            </TouchableOpacity>
          )}
          <Image
            source={appIcons.logoWhite}
            style={{width: wp(37), height: wp(6)}}
          />
          <View />
        </View>
        <Text size={24} style={styles.heading}>
          {heading}
        </Text>
        <Text size={16} style={styles.subHeading}>
          {subHeading}
        </Text>
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            justifyContent: 'center',
            alignItems: 'flex-end',
            opacity: 0.1,
            paddingRight: widthPixel(10),
          }}>
          <Text size={80} bold style={styles.tag}>
            {tag}
          </Text>
        </View>
      </View>
      <StatusBar translucent={true} barStyle="dark-content" />
      <KeyboardAwareScrollView
        style={{flex: 1}}
        scrollEnabled={scrollable}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={50}
        contentContainerStyle={{
          paddingHorizontal: wp(3.5),
          flexGrow: 1,
          paddingTop: wp(7),
        }}>
        {children}
      </KeyboardAwareScrollView>
    </View>
  );
};

export default AuthWrapper;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    heading: {
      textTransform: 'uppercase',
      color: colors.background,
      marginTop: wp(7),
    },
    subHeading: {
      color: colors.background,
      marginTop: wp(2),
      width: wp(70),
      lineHeight: fontPixel(20),
    },
    tag: {
      color: colors.background,
      textTransform: 'uppercase',
    },
  });
