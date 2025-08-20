import React, { useState, useEffect } from 'react';
import { View, Alert, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Google from 'expo-auth-session/providers/google';
import { CommonStyles } from '../theme/theme';
import { registerUser } from '../api/auth';
import { storeToken } from '../utils/storage';


const ANDROID_CLIENT_ID = "490734062879-tm6s4808aqc1emhrgq1st1bclabtapp3.apps.googleusercontent.com"; // <-- replace with your actual Android client ID

const GOOGLE_CLIENT_ID = "490734062879-qs8obu289g4bg6cj6cdbg3erdr1obcbl.apps.googleusercontent.com";
const BACKEND_GOOGLE_URL = "http://192.168.0.107:8000/api/dj-rest-auth/google/";

const RegisterScreen = ({ navigation } : any) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');

  // Google auth request hook
  const [request, response, promptGoogleAsync] = Google.useAuthRequest({
    iosClientId: GOOGLE_CLIENT_ID,
    androidClientId: ANDROID_CLIENT_ID,
    webClientId: GOOGLE_CLIENT_ID,
    scopes: ['profile', 'email'],
    
  });

  useEffect(() => {
    if (response?.type === 'success' && response.authentication?.accessToken) {
      const access_token = response.authentication.accessToken;
      console.log('Google Access Token:', access_token);

      // Send token to backend
      fetch(BACKEND_GOOGLE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_token }),
      })
        .then(async res => {
          if (!res.ok) {
            const errData = await res.json();
            throw new Error(JSON.stringify(errData));
          }
          return res.json();
        })
        .then(async data => {
          console.log('Backend Response:', data);
          // Store tokens if present
          if (data.access && data.refresh) {
            await storeToken(data.access, data.refresh);
          }
          Alert.alert('Google signup successful!');
          navigation.navigate('Home');
        })
        .catch(err => {
          console.error('Google Sign Up Failed:', err);
          Alert.alert('Google Sign Up Failed', String(err));
        });
    }
  }, [response]);

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleRegister = async () => {
    if (!email || !phone || !username || !password1 || !password2) {
      Alert.alert('All fields are required');
      return;
    }
    if (!isValidEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (password1 !== password2) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }
    try {
      await registerUser(email, phone, username, password1, password2);
      Alert.alert('Registration Successful', 'You can now log in.');
      navigation.navigate('Login');
    } catch (err: any) {
      if (err.response?.data) {
        const messages = Object.values(err.response.data).flat().join('\n');
        Alert.alert('Register Failed', messages);
      } else {
        Alert.alert('Register Failed', 'An unknown error occurred');
      }
    }
  };

  return (
    <View style={CommonStyles.container}>
      <Text variant="headlineMedium" style={CommonStyles.header}>Register</Text>

      <TextInput label="Email" mode="outlined" value={email} onChangeText={setEmail} style={CommonStyles.textInput} keyboardType="email-address" />
      <TextInput label="Phone No" mode="outlined" value={phone} onChangeText={setPhone} style={CommonStyles.textInput} keyboardType="phone-pad" />
      <TextInput label="Username" mode="outlined" value={username} onChangeText={setUsername} style={CommonStyles.textInput} />
      <TextInput label="Password" mode="outlined" secureTextEntry value={password1} onChangeText={setPassword1} style={CommonStyles.textInput} />
      <TextInput label="Confirm Password" mode="outlined" secureTextEntry value={password2} onChangeText={setPassword2} style={CommonStyles.textInput} />

      <Button mode="contained" onPress={handleRegister} style={CommonStyles.button}>Register</Button>

      {/* Social Signups */}
      <Button
        mode="outlined"
        icon={() => <MaterialCommunityIcons name="google" size={20} color="#DB4437" />}
        onPress={() => promptGoogleAsync()}
        disabled={!request}
        style={CommonStyles.button}
      >
        Sign up with Google
      </Button>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={CommonStyles.linkText}>Already have an account?</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;








// import React, { useEffect, useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// // import { useTheme } from '../ThemeContext';
// import AnimatedPopup from './AnimatedPopup';
// import * as AuthSession from 'expo-auth-session';
// import * as Google from 'expo-auth-session/providers/google';
// import * as WebBrowser from 'expo-web-browser';

// WebBrowser.maybeCompleteAuthSession();

// export default function RegisterScreen({ navigation }: any) {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [popup, setPopup] = useState<{ visible: boolean; message: string; type: 'success' | 'error' }>({ visible: false, message: '', type: 'success' });
//   // const { theme, toggleTheme, isDark } = useTheme();
//   const [googleRequest, googleResponse, promptGoogleAsync] = Google.useAuthRequest({
//     clientId: '490734062879-qs8obu289g4bg6cj6cdbg3erdr1obcbl.apps.googleusercontent.com',
//     redirectUri: typeof window !== 'undefined' ? window.location.origin : undefined,
//   });

//   useEffect(() => {
//     const authenticateWithBackend = async (accessToken: string) => {
//       try {
//         const response = await fetch("http://localhost:8000/api/dj-rest-auth/google/", {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ access_token: accessToken }),
//         });
//         const data = await response.json();
//         if (response.ok && data.key) {
//           setPopup({ visible: true, message: 'Google signup successful!', type: 'success' });
//           setTimeout(() => navigation.navigate('Login', { username: data.user?.username || 'Google User' }), 1200);
//         } else {
//           setPopup({ visible: true, message: data.detail || 'Google signup failed.', type: 'error' });
//         }
//       } catch (error) {
//         setPopup({ visible: true, message: 'Network error during Google signup.', type: 'error' });
//       }
//     };
//     if (googleResponse?.type === 'success' && googleResponse.authentication?.accessToken) {
//       authenticateWithBackend(googleResponse.authentication.accessToken);
//     }
//   }, [googleResponse]);

//   const handleSignup = async () => {
//     if (!username || !email || !password) {
//       setPopup({ visible: true, message: 'All fields are required.', type: 'error' });
//       return;
//     }
//     setLoading(true);
//     try {
//       const response = await fetch("http://localhost:8000/dj-rest-auth/registration/", {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });
//       if (response.ok) {
//         setLoading(false);
//         setPopup({ visible: true, message: 'Account created! Please login.', type: 'success' });
//         setTimeout(() => navigation.navigate('Login'), 1800);
//       } else {
//         const data = await response.json();
//         setLoading(false);
//         setPopup({ visible: true, message: data.detail || 'Signup failed.', type: 'error' });
//       }
//     } catch (error) {
//       setLoading(false);
//       setPopup({ visible: true, message: 'Network error or server not reachable.', type: 'error' });
//     }
//   };

//   return (
//     <View style={[styles.container, ]}> 
//       <View style={styles.headerRow}>
//         <Text style={[styles.appName, ]}>Login & Signup App</Text>
        
//       </View>
//       <View style={[styles.card,]}> 
        
//         <Text style={[styles.title, ]}>Create Account</Text>
//         <View style={[styles.inputContainer,]}> 
//           <Ionicons name="person-outline" size={20} color="#888" style={styles.icon} />
//           <TextInput
//             style={[styles.input, ]}
//             placeholder="Username"
//             value={username}
//             onChangeText={setUsername}
//             autoCapitalize="none"
//             placeholderTextColor="#aaa"
//           />
//         </View>
//         <View style={[styles.inputContainer, ]}> 
//           <Ionicons name="mail-outline" size={20} color="#888" style={styles.icon} />
//           <TextInput
//             style={[styles.input, ]}
//             placeholder="Email"
//             value={email}
//             onChangeText={setEmail}
//             autoCapitalize="none"
//             placeholderTextColor="#aaa"
//             keyboardType="email-address"
//           />
//         </View>
//         <View style={[styles.inputContainer, ]}> 
//           <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.icon} />
//           <TextInput
//             style={[styles.input, ]}
//             placeholder="Password"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//             placeholderTextColor="#aaa"
//           />
//         </View>
//         <TouchableOpacity style={[styles.button, ]} onPress={handleSignup} disabled={loading}>
//           <Text style={[styles.buttonText, ]}>{loading ? 'Signing up...' : 'Signup'}</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.button, ]} onPress={() => promptGoogleAsync()} disabled={!googleRequest}>
//           <Text style={[styles.buttonText, ]}>Signup with Google</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Login')} disabled={loading}>
//           <Text style={[styles.linkText, ]}>Already have an account? Login</Text>
//         </TouchableOpacity>
//       </View>
//       <AnimatedPopup
//         visible={popup.visible}
//         message={popup.message}
//         type={popup.type}
//         onClose={() => setPopup({ ...popup, visible: false })}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: '90%',
//     marginBottom: 16,
//     marginTop: 32,
//   },
//   appName: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     letterSpacing: 1,
//   },
//   themeToggle: {
//     padding: 4,
//     borderRadius: 20,
//   },
//   card: {
//     width: '90%',
//     borderRadius: 16,
//     padding: 24,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 6,
//     alignItems: 'center',
//   },
//   logo: {
//     width: 64,
//     height: 64,
//     marginBottom: 16,
//     resizeMode: 'contain',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 8,
//     marginBottom: 14,
//     paddingHorizontal: 10,
//   },
//   icon: {
//     marginRight: 6,
//   },
//   input: {
//     flex: 1,
//     height: 44,
//     fontSize: 16,
//   },
//   button: {
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 32,
//     marginTop: 10,
//     width: '100%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   link: {
//     marginTop: 16,
//   },
//   linkText: {
//     fontSize: 16,
//   },
// });