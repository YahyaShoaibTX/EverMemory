import React from 'react';
import {StatusBar, ViewStyle} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useThemeColor} from '@/hooks/useThemeColor';
import {wp} from '@/services/responsive';

interface WrapperProps {
  children: React.ReactNode;
  canGoBack?: boolean;
  title?: string;
  scrollable?: boolean;
  bottomComponent?: React.ReactNode;
  containerStyle?: ViewStyle;
}

const Wrapper = (props: WrapperProps) => {
  const {children, scrollable = true, containerStyle = {}} = props;
  const colors = useThemeColor();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: wp(3.5),
        ...containerStyle,
      }}>
      <StatusBar barStyle={'dark-content'} backgroundColor={colors.white} />
      <KeyboardAwareScrollView
        style={{flex: 1}}
        scrollEnabled={scrollable}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={50}
        contentContainerStyle={{
          flexGrow: 1,
        }}>
        {children}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Wrapper;
