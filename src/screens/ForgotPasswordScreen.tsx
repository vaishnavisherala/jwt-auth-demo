import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { resetPassword } from '../api/auth';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');

  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async () => {
    if (!email) {
      Alert.alert('Error', 'Email is required');
      return;
    }
    if (!isValidEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    try {
      const res = await resetPassword(email);

      // If resetPassword is a fetch call, check res.ok
      if (res?.ok === false) {
        throw new Error('Email not found');
      }
      Alert.alert('Success', 'OTP sent to your email');
      navigation.navigate('VerifyOTP', { email });
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'Could not send OTP. Please try again.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.header}>
        Forgot Password
      </Text>

      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <Button mode="contained" onPress={handleSubmit} style={styles.button}>
        Send OTP
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate('Login')}
      >
        Back to Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 12,
  },
});
