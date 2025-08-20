import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { confirmPasswordReset } from '../api/auth';

export default function OTPVerifyScreen({ route, navigation }: any) {
  const { email } = route.params;
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      const res = await confirmPasswordReset(email, token, password);
      
      if (res?.ok===false){ throw new Error('Invalid token or password');}
      
      Alert.alert('Success', 'Password changed!');
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Error', 'Failed to reset password');
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.header}>
        Verify OTP
      </Text>

      <TextInput
        label="Enter OTP"
        mode="outlined"
        value={token}
        onChangeText={setToken}
        style={styles.input}
      />

      <TextInput
        label="New Password"
        mode="outlined"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TextInput
        label="Confirm Password"
        mode="outlined"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={handleReset}
        style={styles.button}
      >
        Reset Password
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
