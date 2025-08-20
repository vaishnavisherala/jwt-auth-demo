import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeToken = async (access: string, refresh: string) => {
  await AsyncStorage.setItem('access', access);
  await AsyncStorage.setItem('refresh', refresh);
};

export const getAccessToken = async () => {
  return await AsyncStorage.getItem('access');
};

export const getRefreshToken = async () => {
  return await AsyncStorage.getItem('refresh');
};

export const clearTokens = async () => {
  await AsyncStorage.removeItem('access');
  await AsyncStorage.removeItem('refresh');
};
