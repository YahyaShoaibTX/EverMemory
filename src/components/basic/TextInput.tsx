//@ts-ignore
import React from 'react';
import {
  Image,
  ImageStyle,
  Pressable,
  StyleSheet,
  TextInputProps,
  TextInput as TextInputRN,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface InputFieldProps extends TextInputProps {
  inputStyle?: TextStyle;
  noTitle?: boolean;
  title?: string;
  leftIcon?: any;
  rightIcon?: any;
  rightIconPress?: any;
  containerStyle?: ViewStyle;
  inputContainerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  multiline?: boolean;
  leftIconStyle?: ImageStyle;
  rightIconStyle?: ImageStyle;
  onPress?: () => void;
  // Formik props
  error?: string;
  touched?: boolean;
  errorStyle?: any;
  errorContainerStyle?: any;
}

const TextInput = (props: InputFieldProps) => {
  // Check if there's an error to show
  const {
    inputStyle,
    noTitle,
    title,
    leftIcon,
    rightIcon,
    rightIconPress,
    containerStyle,
    inputContainerStyle,
    titleStyle = {},
    multiline,
    leftIconStyle,
    rightIconStyle,
    onPress,
    // Formik props
    error,
    touched,
    errorStyle,
    errorContainerStyle,
    ...rest
  } = props;
  const showError = touched && error;
  const colors = useThemeColor();
  const styles = styless(colors);
  return (
    <View style={[containerStyle]}>
      {!!title && (
        <Text size={16} medium style={[styles.title, titleStyle]}>
          {title}
        </Text>
      )}
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        style={[
          styles.inputContainer,
          inputContainerStyle,
          showError && styles.inputContainerError,
        ]}>
        {leftIcon && (
          <Image source={leftIcon} style={[styles.leftIcon, leftIconStyle]} />
        )}
        <TextInputRN
          style={[styles.input, inputStyle]}
          placeholderTextColor={colors.gray400}
          numberOfLines={multiline ? 6 : 1}
          {...rest}
        />
        {rightIcon && (
          <Pressable onPress={rightIconPress}>
            <Image
              source={rightIcon}
              style={[styles.rightIcon, rightIconStyle]}
            />
          </Pressable>
        )}
      </Pressable>

      {/* Error message */}
      {showError && (
        <View style={[styles.errorContainer, errorContainerStyle]}>
          <Text size={14} style={[styles.errorText, errorStyle]}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default TextInput;

const styless = (colors: ThemeColors) =>
  StyleSheet.create({
    title: {
      marginTop: heightPixel(5),
    },
    inputContainer: {
      height: wp(13),
      width: '100%',
      marginTop: heightPixel(15),
      paddingHorizontal: widthPixel(12),
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: heightPixel(10),
      alignSelf: 'center',
    },
    inputContainerError: {
      borderColor: colors?.danger || '#FF0000',
      borderWidth: 1,
      shadowColor: colors?.danger || '#FF0000',
    },
    input: {
      flex: 1,
      fontSize: fontPixel(14),
      paddingStart: heightPixel(5),
      fontFamily: fonts.appFont_400,
      textAlignVertical: 'center',
      color: colors?.black,
    },
    leftIcon: {
      width: wp(7),
      height: wp(7),
      resizeMode: 'contain',
      marginRight: 4,
    },
    rightIcon: {
      width: widthPixel(24),
      height: heightPixel(24),
      resizeMode: 'contain',
    },
    errorContainer: {
      marginTop: heightPixel(5),
      paddingHorizontal: widthPixel(2),
    },
    errorText: {
      color: colors?.danger || '#FF0000',
    },
  });
