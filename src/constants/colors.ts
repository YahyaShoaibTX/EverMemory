export const colors = {
  light: {
    // Theme Colors
    primary: '#976042',
    secondary: '#002B5B',
    background: '#F9F3E7',
    card: '#E6DBC9',
    text: '#676360',
    border: '#E6DBC9',
    red: '#CA0000',
    // UI States
    success: '#43B97F',
    warning: '#FF9F43',
    danger: '#EA5455',
    info: '#00CFE8',
    // Grays
    gray100: '#8E8E93',
    gray200: '#F1F1F1',
    gray300: '#E0E0E0',
    gray400: '#BDBDBD',
    gray500: '#9E9E9E',
    gray600: '#757575',
    gray700: '#616161',
    gray800: '#424242',
    gray900: '#212121',

    white: '#FFFFFF',
    black: '#000000',
  },

  dark: {
    // Theme Colors
    primary: '#43B97F',
    secondary: '#00CFE8',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    border: '#272727',
    red: '#CA0000',

    // UI States
    success: '#43B97F',
    warning: '#FF9F43',
    danger: '#EA5455',
    info: '#00CFE8',

    // Grays (inverted)
    gray100: '#212121',
    gray200: '#2C2C2C',
    gray300: '#383838',
    gray400: '#4E4E4E',
    gray500: '#757575',
    gray600: '#9E9E9E',
    gray700: '#BDBDBD',
    gray800: '#E0E0E0',
    gray900: '#F5F5F5',

    white: '#FFFFFF',
    black: '#000000',
  },
};

export type ThemeColors = typeof colors.light;
