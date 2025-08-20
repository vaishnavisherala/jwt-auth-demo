import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Alert } from 'react-native';
import { getAccessToken, getRefreshToken } from '../utils/storage';
import { useNavigation, NavigationProp } from '@react-navigation/native';

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
};

const HomeScreen = () => {
  const [access, setAccess] = useState<string | null>(null);
  const [refresh, setRefresh] = useState<string | null>(null);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  useEffect(() => {
    const loadTokens = async () => {
      const accessToken = await getAccessToken();
      const refreshToken = await getRefreshToken();
      setAccess(accessToken);
      setRefresh(refreshToken);
    };

    loadTokens();
  }, []);

  const handleLogout = async () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
    Alert.alert('Logged out successfully');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Stored Tokens</Text>

      <Text style={styles.label}>Access Token:</Text>
      <Text selectable style={styles.token}>{access}</Text>

      <Text style={styles.label}>Refresh Token:</Text>
      <Text selectable style={styles.token}>{refresh}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    marginTop: 15,
  },
  token: {
    marginTop: 5,
    color: '#333',
  },
});
