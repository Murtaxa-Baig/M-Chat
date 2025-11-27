import { createTheming } from '@callstack/react-theme-provider';

export const theme = {
  lightColor: {
    primary: '#771f98ff',
    bgPrimary: '#FFFFFF',
    textBlack: '#000000',
    textWhite: '#FFFFFF',
    textGray: '#949494',
    bgGray: '#771F98',
    bgRed: '#af1515ff',
    textRed: '#F81D1E',
    redRgba: 'rgba(248, 29, 30, 0.1)',
    bgPrimaryRga: 'rgba(119, 31, 152, 0.1)',
  },
  darkColor: {},
  fontWeight: {
    normal: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    extraBold: '900',
  },
  fontFamily: {
    // OpenSansRegular: 'OpenSans-Regular',
    // OpenSansSemiBold: 'OpenSans-SemiBold',
    // PoppinsBold: 'Poppins-Bold',
  },
  animation: {
    scale: 1.0,
  },
};

const { ThemeProvider, withTheme, useTheme } = createTheming(theme);

export { ThemeProvider, withTheme, useTheme };
