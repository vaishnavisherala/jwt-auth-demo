import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { loginUser } from '../api/auth';
import { CommonStyles } from '../theme/theme';

const LoginScreen = ({ navigation }:any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const { access, refresh } = await loginUser(email, password);
      navigation.navigate('Home');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      Alert.alert('Login Failed', errorMessage);
    }
  };

  return (
    <View style={CommonStyles.container}>
      <Text variant="headlineMedium" style={CommonStyles.header}>
        Login
      </Text>

      <TextInput
      placeholder='Email'       
      mode="outlined"
      value={email}
      onChangeText={setEmail}
      style={CommonStyles.textInput}
      keyboardType="email-address"
      autoCapitalize="none"
      />

      <TextInput
        placeholder='Password'
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        style={CommonStyles.textInput}
        secureTextEntry
      />

      <Button
        mode="contained"
        onPress={handleLogin}
        style={CommonStyles.button}
      >
        Login
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate('Register')}
        style={CommonStyles.button}
      >
        Go to Register
      </Button>

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={CommonStyles.linkText}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
};



export default LoginScreen;
