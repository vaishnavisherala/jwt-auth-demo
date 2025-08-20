import { StyleSheet } from 'react-native';
import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#6200ee', // button & input outline color
    secondary: '#03dac6',
    background: '#ffffff',
    text: '#000000',
  },
};

export const CommonStyles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: AppTheme.colors.background,
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
    color: AppTheme.colors.primary,
  },
  textInput: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 12,
  },
  linkText: {
    textAlign: 'center',
    color: '#6200ee',
    marginTop: 10,
  },

});
