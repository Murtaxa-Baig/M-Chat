import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import { theme } from '../../components/Theme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from '../../utils/hooks/MmkvHook';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Auth from '../../utils/hooks/Auth';
import { SvgXml } from 'react-native-svg';
import { getNavigationBarHeight } from 'react-native-android-navbar-height';
import { isValidEmail, isValidPassword } from '../../utils/validation';
import axios from 'axios';
import { BASE_URL } from '../../../config';
import Toast from 'react-native-toast-message';

export default function Login({ navigation }) {
  const [userData, setUserData] = useMMKVStorage('userData', storage);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const { loginWithGoogle } = Auth();

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev);
  };

  const handleLogin = async () => {
    if (!isValidEmail(email)) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Email',
        text2: 'Please enter a valid email address.',
      });
    }
    if (!isValidPassword(password)) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Password',
        text2: 'Password must be at least 8 characters.',
      });
    }

    try {
      setLoading(true);
      const bodyRequest = {
        email: email.trim(),
        password: password.trim(),
      };
      const response = await axios.post(`${BASE_URL}/users/login`, bodyRequest);
      if (response.data.sucess) {
        console.log('response', response?.data);

        setUserData(response.data.user);
        Toast.show({
          type: 'success',
          text1: 'Login Successful',
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: error?.message,
      });
      console.error('Login error:', error?.message);
    } finally {
      setLoading(false);
    }
  };

  console.log('userData is here', userData);

  return (
    <View style={styles.mainContainer}>
      <View style={{ marginVertical: verticalScale(8) }} />
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.discription}>
        Happy to see you again, to use your account please login first.
      </Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter email"
        placeholderTextColor={theme.lightColor.textGray}
        keyboardType="email-address"
        returnKeyType="done"
        autoCapitalize="none"
        style={styles.textInput}
      />
      <View style={styles.passwordWrapper}>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          placeholderTextColor={theme.lightColor.textGray}
          style={styles.passwordInput}
          secureTextEntry={!isPasswordVisible}
          returnKeyType="done"
        />
        <TouchableOpacity onPress={togglePasswordVisibility}>
          <SvgXml
            xml={!isPasswordVisible ? Xmls.ShowEyeIcon : Xmls.hideEyeIcon}
            height={24}
            width={24}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.imageContainer}>
        <Image
          style={styles.img}
          source={require('../../assets/images/landing.png')}
        />
      </View>

      <View style={{ flex: 1 }} />

      <TouchableOpacity
        onPress={() => handleLogin()}
        style={styles.loginButton}
      >
        {loading ? (
          <ActivityIndicator size="small" color={theme.lightColor.textWhite} />
        ) : (
          <Text style={styles.loginTxt}>Login</Text>
        )}
      </TouchableOpacity>
      <View style={styles.bottomContainer}>
        <Text style={styles.createTxt}>Create an account</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.signUpTxt}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: getStatusBarHeight(),
    // paddingBottom: getNavigationBarHeight(),
    paddingHorizontal: horizontalScale(20),
    backgroundColor: theme.lightColor.bgPrimary,
  },
  title: {
    color: theme.lightColor.textBlack,
    fontSize: moderateScale(32),
  },
  discription: {
    color: theme.lightColor.textBlack,
    fontSize: moderateScale(16),
    marginTop: verticalScale(12),
  },
  imageContainer: {
    width: '100%',
    height: verticalScale(350),
    marginTop: verticalScale(32),
    justifyContent: 'center',
    alignItems: 'center',
  },

  img: {
    width: '100%',
    height: '100%',
    marginRight: '15%',
    resizeMode: 'contain',
  },

  loginButton: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    height: verticalScale(56),
    paddingVertical: verticalScale(16),
    borderRadius: moderateScale(12),
    backgroundColor: theme.lightColor.primary,
  },
  loginTxt: {
    color: theme.lightColor.textWhite,
    fontSize: moderateScale(16),
    textAlign: 'center',
  },
  textInput: {
    marginTop: verticalScale(20),
    borderRadius: moderateScale(10),
    paddingHorizontal: horizontalScale(12),
    height: verticalScale(56),
    color: theme.lightColor.textBlack,
    fontFamily: theme.fontFamily.OpenSansRegular,
    borderWidth: 1,
    borderColor: theme.lightColor.textGray,
  },

  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: verticalScale(56),
    marginTop: verticalScale(20),
    paddingHorizontal: horizontalScale(12),
    borderWidth: 1,
    borderColor: theme.lightColor.textGray,
    borderRadius: moderateScale(10),
  },
  passwordInput: {
    width: '90%',
    color: theme.lightColor.textBlack,
    fontFamily: theme.fontFamily.OpenSansRegular,
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginVertical: verticalScale(12),
  },
  createTxt: {
    color: theme.lightColor.textBlack,
  },
  signUpTxt: {
    color: theme.lightColor.primary,
    fontWeight: '700',
  },
});
