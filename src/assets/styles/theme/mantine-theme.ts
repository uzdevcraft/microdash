import { createTheme, type MantineColorsTuple } from '@mantine/core';

const primaryGreen: MantineColorsTuple = [
  '#e6fff4',
  '#ccffe9',
  '#99ffd3',
  '#66ffbd',
  '#33ffa7',
  '#0bc873', // Main shade
  '#0ab368',
  '#099e5c',
  '#078a51',
  '#067546'
];

export const theme = createTheme({
  primaryColor: 'primary',
  colors: {
    primary: primaryGreen
  },
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  headings: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: '600'
  },
  radius: {
    xs: '0.25rem',
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem'
  },
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  components: {
    Button: {
      defaultProps: {
        radius: 'md'
      }
    },
    Card: {
      defaultProps: {
        radius: 'lg',
        shadow: 'sm'
      }
    },
    Paper: {
      defaultProps: {
        radius: 'lg'
      }
    },
    TextInput: {
      defaultProps: {
        radius: 'md'
      }
    },
    PasswordInput: {
      defaultProps: {
        radius: 'md'
      }
    },
    Modal: {
      defaultProps: {
        radius: 'lg'
      }
    }
  }
});
