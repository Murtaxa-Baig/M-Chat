import { View, Text } from 'react-native';
import React from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';

import Toast from 'react-native-toast-message';
export default function Auth() {
  GoogleSignin.configure({
    webClientId:
      '193585680353-snnlb82sf6rkto6iel2j06hgse92dm1k.apps.googleusercontent.com',
  });

  const loginWithGoogle = async () => {
    try {
      console.log('loginWithGoogle');

      // Check if your device supports Google Play services
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      // Optional: Sign out any existing session before sign-in
      await GoogleSignin.signOut();

      // Sign in user
      const signInResult = await GoogleSignin.signIn();
      console.log('........................', signInResult);

      // Try getting ID token (compatible with v13+ and older versions)
      let idToken = signInResult.data?.idToken;
      if (!idToken) {
        // if you are using older versions of google-signin, try old style result
        idToken = signInResult.idToken;
      }
      if (!idToken) {
        throw new Error('No ID token found');
      }

      // Create a Google credential with the token
      const googleCredential = GoogleAuthProvider.credential(idToken);

      // Sign-in the user with Firebase credential
      const firebaseUser = await signInWithCredential(
        getAuth(),
        googleCredential,
      );

      // Optionally fetch tokens from GoogleSignin
      const tokens = await GoogleSignin.getTokens();

      const user = {
        user: firebaseUser.user,
        accessToken: tokens.accessToken,
      };

      console.log('Google login success:', user);
      return user;
    } catch (error) {
      console.log('Google login error:', error);
      Toast.show({
        type: 'error',
        text1: 'Google Login Failed',
        text2: error.message,
      });
    }
  };

  return { loginWithGoogle };
}
