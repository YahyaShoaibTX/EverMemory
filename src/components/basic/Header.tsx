import React from 'react';
import {
  Image,
  ImageStyle,
  ImageURISource,
  Pressable,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {Entypo} from '@expo/vector-icons';
import {useNavigation} from '@react-navigation/native';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface HeaderProps {
  showLogo?: boolean;

  // Navigation props
  canGoBack?: boolean;
  onBackPress?: () => void;
  backIcon?: ImageURISource;
  hideBackButton?: boolean;

  // Title props
  title?: string;
  titleComponent?: React.ReactNode;
  titleAlign?: 'left' | 'center' | 'right';

  // Action props
  rightComponent?: React.ReactNode;
  leftComponent?: React.ReactNode;
  onRightPress?: () => void;
  rightIcon?: ImageURISource;
  rightText?: string;

  // Styling props
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  backIconStyle?: ImageStyle;
  rightIconStyle?: ImageStyle;
  rightTextStyle?: TextStyle;

  // Layout props
  height?: number;
  showShadow?: boolean;
  borderBottomWidth?: number;
  borderBottomColor?: string;

  // Spacing props
  paddingHorizontal?: number;
  paddingVertical?: number;
  marginTop?: number;
}

const Header = ({
  showLogo = true,

  // Navigation props
  canGoBack = false,
  onBackPress,
  backIcon = appIcons?.apple,
  hideBackButton = false,

  // Title props
  title = '',
  titleComponent,
  titleAlign = 'center',

  // Action props
  rightComponent,
  leftComponent,
  onRightPress,
  rightIcon,
  rightText,

  // Styling props
  containerStyle,
  titleStyle = {},
  backIconStyle,
  rightIconStyle,
  rightTextStyle = {},

  // Layout props
  // height = Platform.OS === "ios" ? heightPixel(50) : heightPixel(50),
  showShadow = false,
  borderBottomWidth,
}: HeaderProps) => {
  const navigation = useNavigation();
  const colors = useThemeColor();
  const styles = styless(colors);

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const handleRightPress = () => {
    if (onRightPress) {
      onRightPress();
    }
  };

  const getTitleAlignment = () => {
    switch (titleAlign) {
      case 'left':
        return 'flex-start';
      case 'right':
        return 'flex-end';
      default:
        return 'center';
    }
  };

  const shadowStyle = showShadow
    ? {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }
    : {};

  const borderStyle = borderBottomWidth
    ? {
        borderBottomWidth,
        borderBottomColor: colors.border || '#E0E0E0',
      }
    : {};

  return (
    <View
      style={[
        styles.headerContainer,
        {
          ...shadowStyle,
          ...borderStyle,
        },
        containerStyle,
      ]}>
      {/* Left Section */}
      <View style={styles.leftSection}>
        {leftComponent ||
          (canGoBack && !hideBackButton && (
            <Pressable
              style={[styles.backButton, styles.actionButton]}
              onPress={handleBack}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Entypo
                name="chevron-small-left"
                size={wp(8)}
                color={colors.text}
              />
            </Pressable>
          )) ||
          (showLogo && (
            <Image
              source={appIcons?.logoGreen}
              style={[styles.logo, backIconStyle]}
            />
          ))}
      </View>

      {/* Center Section */}
      <View
        style={[styles.centerSection, {justifyContent: getTitleAlignment()}]}>
        {titleComponent || (
          <View style={styles.titleContainer}>
            {title ? (
              <Text
                size={18}
                bold
                style={[styles.title, titleStyle]}
                numberOfLines={1}>
                {title}
              </Text>
            ) : null}
          </View>
        )}
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        {rightComponent ||
          ((rightIcon || rightText) && (
            <Pressable
              style={[styles.rightButton, styles.actionButton]}
              onPress={handleRightPress}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              {rightIcon && (
                <Image
                  source={rightIcon}
                  style={[styles.rightIcon, rightIconStyle]}
                />
              )}
              {rightText && (
                <Text style={[styles.rightText, rightTextStyle]}>
                  {rightText}
                </Text>
              )}
            </Pressable>
          )) || (
            <Pressable
              style={[styles.rightButton, styles.actionButton]}
              onPress={handleRightPress}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Entypo name="bell" size={wp(6)} color={colors.text} />
            </Pressable>
          )}
      </View>
    </View>
  );
};

const styless = (colors: ThemeColors) =>
  StyleSheet.create({
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: heightPixel(10),
    },
    leftSection: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    centerSection: {
      flex: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightSection: {
      flex: 1,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    titleContainer: {
      alignItems: 'center',
    },
    actionButton: {
      borderRadius: heightPixel(4),
    },
    backButton: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    logo: {
      height: heightPixel(24),
      width: widthPixel(93),
      resizeMode: 'contain',
    },
    backIcon: {
      height: heightPixel(20),
      width: heightPixel(20),
      resizeMode: 'contain',
      transform: [{rotate: '180deg'}],
    },
    rightButton: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    rightIcon: {
      height: heightPixel(20),
      width: heightPixel(20),
      resizeMode: 'contain',
    },
    rightText: {
      color: colors.primary,
      fontFamily: fonts.appFont_600,
      fontSize: fontPixel(16),
      marginLeft: widthPixel(4),
    },
    title: {
      textAlign: 'center',
    },
    subtitle: {
      color: colors.text,
      fontFamily: fonts.appFont_400,
      fontSize: fontPixel(12),
      textAlign: 'center',
      marginTop: heightPixel(2),
    },
  });

export default Header;
