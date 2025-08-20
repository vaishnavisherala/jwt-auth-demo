import axios from 'axios';
import { API_BASE_URL } from '@env';
import { getRefreshToken, storeToken } from '../utils/storage';

const API = axios.create({
   baseURL: API_BASE_URL, // Your Django server IP
});


export const loginUser = async (email: string, password: string) => {
  const res = await API.post('/jwt/create/', { email, password });
  const { access, refresh } = res.data;
  await storeToken(access, refresh);
  return res.data;
};

export const refreshAccessToken = async () => {
  const refresh = await getRefreshToken();
  if (!refresh) throw new Error('No refresh token');

  const res = await API.post('/jwt/refresh/', { refresh });
  const { access, refresh: newRefresh } = res.data;

  await storeToken(access, newRefresh); // store new tokens
  return access;
};


export const registerUser = async (
  email: string,
  phone:String,
  username: string,
  password1: string,
  password2: string,
  
  
) => {
  try {
    const response = await API.post('/dj-rest-auth/registration/', {
      email,
      phone,
      username,
      password1,
      password2,
    });

    return response.data;
  } catch (error: any) {
    console.error('REGISTER API ERROR:', error?.response?.data || error.message);
    throw error;
  }
};

export const resetPassword = async (email: string) => {
  try {
    const response = await API.post('/api/password_reset/', { email });
    return response.data;
  } catch (error: any) {
    console.error('RESET PASSWORD API ERROR:', error?.response?.data || error.message);
    throw error;
  }
}

export const confirmPasswordReset = async (email: string, token: string, password: string) => {
  try {
    const response = await API.post('/api/password_reset/confirm/', { email, token, password });
    return response.data;
  } catch (error: any) {
    console.error('CONFIRM PASSWORD RESET API ERROR:', error?.response?.data || error.message);
    throw error;
  }
};

