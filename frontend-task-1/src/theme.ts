import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
}

const appButton = {
  minW: 'authButton',
  boxSizing: 'border-box',
  border: '1px solid transparent',
  borderRadius: 'authControl',
  fontFamily: 'body',
  fontSize: 'sm',
  fontWeight: 'medium',
  lineHeight: 'authLabel',
  px: '4',
  py: '0',
  gap: '2',
}

const theme = extendTheme({
  config,
  fonts: {
    body: '"Inter Variable", system-ui, sans-serif',
    heading: '"Plus Jakarta Sans Variable", system-ui, sans-serif',
  },
  textStyles: {
    authHeading: {
      fontFamily: 'heading',
      fontWeight: 600,
      fontSize: '24px',
      lineHeight: '32px',
      letterSpacing: '0px',
      textAlign: 'center',
      color: 'app.text',
    },
  },
  layerStyles: {
    card: {
      bg: 'app.surface',
      border: '1px solid',
      borderColor: 'app.border',
      borderRadius: 'authCard',
    },
  },
  lineHeights: {
    authBody: '21px',
    authLabel: '20px',
  },
  space: {
    pageGutter: '1rem',
    pageGutterWide: '2rem',
  },
  sizes: {
    authCard: '610px',
    authForm: '544px',
    authControl: '44px',
    authButton: '40px',
    searchField: '320px',
  },
  radii: {
    authCard: '24px',
    authControl: '8px',
  },
  shadows: {
    authCard: '0 0 1px rgba(24, 24, 27, 0.30), 0 4px 8px rgba(24, 24, 27, 0.10)',
  },
  semanticTokens: {
    colors: {
      'app.canvas': { default: '#f9fafb', _dark: 'gray.900' },
      'app.surface': { default: '#ffffff', _dark: 'gray.800' },
      'app.text': { default: '#0d0d0d', _dark: 'gray.50' },
      'app.border': { default: '#f0f0f0', _dark: 'gray.600' },
      'app.accent': { default: 'blue.700', _dark: 'blue.200' },
      'app.focus': { default: '#8fd786', _dark: 'blue.200' },
      'app.muted': { default: '#808080', _dark: 'gray.300' },
      'app.danger': { default: 'red.700', _dark: 'red.300' },
      'app.action': { default: '#c9f8c1', _dark: '#a9dca1' },
      'app.actionHover': { default: '#b3f0a8', _dark: '#c1efb5' },
      'app.actionText': { default: '#0d0d0d' },
      'app.activeNav': { default: '#eaf9e7', _dark: 'green.900' },
      'app.inactiveNav': { default: '#4d4d4d', _dark: 'gray.300' },
      'app.controlBorder': { default: '#e6e6e6', _dark: 'gray.600' },
      'app.rowAction': { default: '#27272a', _dark: 'gray.300' },
      'app.successBg': { default: '#e6f7e6', _dark: 'green.900' },
      'app.success': { default: '#2f9e44', _dark: 'green.200' },
      'app.negotiationBg': { default: '#f0ebfe', _dark: 'purple.900' },
      'app.negotiation': { default: '#7c5ce0', _dark: 'purple.200' },
      'app.lostBg': { default: '#fdecec', _dark: 'red.900' },
      'app.lost': { default: '#e03131', _dark: 'red.200' },
      'chart-purple': { default: '#8b7cf6', _dark: '#a99fff' },
      'chart-muted': { default: '#ddd6fe', _dark: '#6357a5' },
      'chart-green': { default: '#6ccb5f', _dark: '#84d975' },
      'chart-axis': { default: '#718096', _dark: '#b4bdcf' },
    },
  },
  components: {
    Input: {
      variants: {
        auth: {
          field: {
            h: 'authControl',
            minW: 'authButton',
            boxSizing: 'border-box',
            border: '1px solid',
            borderColor: 'app.border',
            borderRadius: 'authControl',
            bg: 'app.surface',
            color: 'app.text',
            fontFamily: 'body',
            fontSize: 'sm',
            lineHeight: '1',
            px: '3',
            py: '0',
            _placeholder: { color: 'app.muted', opacity: 1 },
            _invalid: { borderColor: 'app.danger' },
            _focusVisible: { outline: '2px solid', outlineColor: 'app.focus', outlineOffset: '1px' },
          },
        },
      },
    },
    Button: {
      variants: {
        primary: {
          ...appButton,
          bg: 'app.action',
          color: 'app.actionText',
          _hover: { bg: 'app.actionHover' },
        },
        secondary: {
          ...appButton,
          bg: 'app.surface',
          color: 'app.text',
          borderColor: 'app.controlBorder',
          _hover: { bg: 'app.canvas' },
        },
        dark: {
          ...appButton,
          bg: 'app.text',
          color: 'app.surface',
          _hover: { opacity: 0.8 },
        },
      },
    },
  },
  styles: {
    global: {
      body: {
        bg: 'app.canvas',
        color: 'app.text',
        margin: 0,
      },
    },
  },
})

export default theme
