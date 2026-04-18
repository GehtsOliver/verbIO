import React, { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors, Colors } from './colors';

export { typography } from './typography';
export { lightColors, darkColors, type Colors } from './colors';

interface ThemeContextType {
  colors: Colors;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextType>({
  colors: lightColors,
  isDark: false,
});

export function useTheme(): ThemeContextType {
  return useContext(ThemeContext);
}

export function useThemeValues(): ThemeContextType {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return {
    colors: isDark ? darkColors : lightColors,
    isDark,
  };
}
