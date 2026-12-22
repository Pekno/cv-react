import React, { JSX, useMemo } from 'react';
import '@mantine/core/styles.css';
import './variables.css'; // Import our CSS variables
import { MantineProvider, createTheme } from '@mantine/core';
import { ThemeProvider } from '../contexts/ThemeContext';
import { useTheme } from '../hooks/useTheme';
import { generateBrandPalette } from '../utils/themeUtils';
import { useProfileData } from '../hooks/useProfileData';

/**
 * Mantine theme. Colors for both schemes live in CSS tokens (variables.css),
 * so the theme only needs the generated brand palette and typography.
 */
const createAppTheme = (brandColor: string): ReturnType<typeof createTheme> =>
  createTheme({
    colors: { brand: generateBrandPalette(brandColor) },
    primaryColor: 'brand',
    primaryShade: { light: 6, dark: 5 },
    fontFamily: 'var(--font-body)',
    fontFamilyMonospace: 'var(--font-mono)',
    headings: { fontFamily: 'var(--font-display)', fontWeight: '700' },
    defaultRadius: 'md',
    radius: { xs: '4px', sm: '8px', md: '14px', lg: '22px', xl: '32px' },
    components: {
      AppShell: {
        styles: { main: { backgroundColor: 'var(--bg-page)' } },
      },
    },
  });

interface MantineThemeProviderProps {
  children: React.ReactNode;
}

/**
 * Inner provider component that uses the theme context
 */
function MantineThemeConsumer({ children }: MantineThemeProviderProps): JSX.Element {
  // Get color scheme from our theme context
  const { colorScheme } = useTheme();
  
  // Get profile data to access theme configuration
  const { data } = useProfileData();
  
  // Get the configured brand color or use default
  const brandColor = data?.theme?.primaryColor || '#2b689c';
  
  // Create a theme that includes our color scheme
  const theme = useMemo(() => createAppTheme(brandColor), [brandColor]);
  
  return (
    <MantineProvider theme={theme} forceColorScheme={colorScheme === 'dark' ? 'dark' : 'light'}>
      {children}
    </MantineProvider>
  );
}

/**
 * Main theme provider that combines our custom ThemeProvider with MantineProvider
 */
export function MantineThemeProvider({ children }: MantineThemeProviderProps): JSX.Element {
  return (
    <ThemeProvider>
      <MantineThemeConsumer>
        {children}
      </MantineThemeConsumer>
    </ThemeProvider>
  );
}