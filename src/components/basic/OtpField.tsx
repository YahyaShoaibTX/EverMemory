import React from 'react';
import {StyleSheet, View} from 'react-native';
import {CodeField, Cursor} from 'react-native-confirmation-code-field';
//@ts-ignore
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {widthPixel} from '@/services/responsive';
import Text from './Text';

interface OtpFieldProps {
  otp: string;
  setOtp: (otp: string) => void;
}

const OtpField = (props: OtpFieldProps) => {
  const {otp, setOtp} = props;
  const colors = useThemeColor();
  const styles = createStyles(colors);
  return (
    <CodeField
      rootStyle={styles.codeFieldRoot}
      keyboardType="number-pad"
      renderCell={({index, symbol, isFocused}) => (
        <View
          key={index}
          style={[styles.cellContainer, isFocused && styles.focusedCell]}>
          <Text size={20} medium style={styles.cell}>
            {symbol || (isFocused ? <Cursor /> : '-')}
          </Text>
        </View>
      )}
      cellCount={6}
      value={otp}
      onChangeText={setOtp}
    />
  );
};

export default OtpField;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    codeFieldRoot: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '90%',
      alignSelf: 'center',
    },
    cellContainer: {
      width: widthPixel(48),
      height: widthPixel(48),
      backgroundColor: '#F3F3F3',
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: colors.primary,
      borderWidth: 1,
    },
    focusedCell: {
      backgroundColor: '#E0E0E0',
    },
    cell: {
      textAlign: 'center',
    },
  });
