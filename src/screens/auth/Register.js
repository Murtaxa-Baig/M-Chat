import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import { theme } from '../../components/Theme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { getAuth } from '@react-native-firebase/auth';
import { SvgXml } from 'react-native-svg';
import Toast from 'react-native-toast-message';
import { isValidEmail, isValidPassword } from '../../utils/validation';
import { launchImageLibrary } from 'react-native-image-picker';
import { BASE_URL } from '../../../config';
import axios from 'axios';

export default function Register({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev);
  };

  // VALIDATE USERNAME FORMAT
  const isValidUsername = text => /^[a-zA-Z0-9._]{3,20}$/.test(text);

  const handleChoosePhoto = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 0.8,
    };

    launchImageLibrary(options, async response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
        Toast.show({
          type: 'error',
          text1: 'Image Error',
          text2: 'Could not select image.',
        });
      } else {
        const asset = response.assets?.[0];
        if (asset) {
          await uploadImageToCloudinary(asset.uri); // Upload the image
        }
      }
    });
  };

  const uploadImageToCloudinary = async imageUri => {
    setUploadingImage(true);
    try {
      const data = new FormData();
      data.append('file', {
        uri: imageUri,
        type: 'image/jpeg', // or get the actual type from the asset
        name: 'profile.jpg',
      });
      data.append('upload_preset', 'mchat_profile_preset'); // Your unsigned upload preset
      data.append('folder', 'mchat_profiles'); // Optional

      const cloudName = 'duad5syhk'; // Replace with your actual cloud name
      const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

      const response = await fetch(uploadUrl, {
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const result = await response.json();

      if (result.secure_url) {
        setProfileImageUrl(result.secure_url);
        Toast.show({
          type: 'success',
          text1: 'Image Uploaded',
          text2: 'Profile picture is ready.',
        });
      } else {
        throw new Error(result.error?.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Upload Failed',
        text2: error.message || 'Please try another image.',
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSignUp = async () => {
    if (!firstName || firstName.trim().length < 3) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid First Name',
        text2: 'First name must be at least 3 characters.',
      });
    }

    if (!lastName || lastName.trim().length < 2) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Last Name',
        text2: 'Last name must be at least 2 characters.',
      });
    }

    if (!username || !isValidUsername(username)) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Username',
        text2:
          'Username must be 3+ characters and only contain letters, numbers, ".", or "_".',
      });
    }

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
        text2: 'Password must be at least 6 characters.',
      });
    }

    setLoading(true);
    try {
      const bodyRequest = {
        fullName: `${firstName} ${lastName}`,
        username: username.trim(),
        email: email.trim(),
        password: password.trim(),
        profileImage: profileImageUrl || null,
      };
      const response = await axios.post(
        `${BASE_URL}/users/register`,
        bodyRequest,
      );
      if (response.data.sucess) {
        Toast.show({
          type: 'success',
          text1: 'Account Created',
          text2: 'Please login to continue!',
        });
        navigation.goBack();
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Signup Error',
        text2: error?.message,
      });
      console.error('Signup Error:', error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        // keyboardShouldPersistTaps="handled"
      >
        <View style={{ marginVertical: verticalScale(8) }} />
        <Text style={styles.title}>Welcome to M-chat</Text>
        <Text style={styles.discription}>
          Happy to see you 👋 Please enter your details.
        </Text>

        <TouchableOpacity
          style={styles.photoContainer}
          onPress={handleChoosePhoto}
          disabled={uploadingImage}
        >
          {uploadingImage ? (
            <ActivityIndicator size="large" color={theme.lightColor.primary} />
          ) : profileImageUrl ? (
            // CHANGE: Show image from Cloudinary URL
            <Image
              source={{ uri: profileImageUrl }}
              style={styles.profileImage}
              resizeMode="cover"
            />
          ) : (
            <>
              <SvgXml xml={Xmls.plusIcon} />
              <Text style={styles.photoPlaceholder}>Add Profile Photo</Text>
            </>
          )}
        </TouchableOpacity>

        <TextInput
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter First Name"
          placeholderTextColor={theme.lightColor.textGray}
          style={styles.textInput}
        />

        <TextInput
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter Last Name"
          placeholderTextColor={theme.lightColor.textGray}
          style={styles.textInput}
        />

        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Enter Username"
          placeholderTextColor={theme.lightColor.textGray}
          autoCapitalize="none"
          style={styles.textInput}
        />

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter Email"
          placeholderTextColor={theme.lightColor.textGray}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.textInput}
        />

        <View style={styles.passwordWrapper}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter Password"
            placeholderTextColor={theme.lightColor.textGray}
            secureTextEntry={!isPasswordVisible}
            style={styles.passwordInput}
          />

          <TouchableOpacity onPress={togglePasswordVisibility}>
            <Text style={{ color: theme.lightColor.textBlack }}>
              {isPasswordVisible ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }} />

        <TouchableOpacity
          onPress={handleSignUp}
          style={styles.loginButton}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={theme.lightColor.textWhite} />
          ) : (
            <Text style={styles.loginTxt}>Sign Up</Text>
          )}
        </TouchableOpacity>

        <View style={styles.bottomContainer}>
          <Text style={styles.createTxt}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.signUpTxt}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: getStatusBarHeight(),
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
  textInput: {
    marginTop: verticalScale(20),
    borderRadius: moderateScale(10),
    paddingHorizontal: horizontalScale(12),
    height: verticalScale(56),
    color: theme.lightColor.textBlack,
    borderWidth: 1,
    borderColor: theme.lightColor.textGray,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(56),
    marginTop: verticalScale(20),
    paddingHorizontal: horizontalScale(12),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: theme.lightColor.textGray,
  },
  passwordInput: {
    flex: 1,
    color: theme.lightColor.textBlack,
  },
  loginButton: {
    marginTop: verticalScale(20),
    backgroundColor: theme.lightColor.primary,
    height: verticalScale(56),
    paddingVertical: verticalScale(16),
    borderRadius: moderateScale(12),
    alignItems: 'center',
  },
  loginTxt: {
    color: theme.lightColor.textWhite,
    fontSize: moderateScale(16),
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
  photoContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    height: moderateScale(100),
    width: moderateScale(100),
    // backgroundColor: theme.lightColor.textGray,
    marginTop: verticalScale(20),
    borderWidth: 1,
    borderColor: theme.lightColor.primary,
    borderStyle: 'dashed',
    borderRadius: moderateScale(50),
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(50),
  },

  photoPlaceholder: {
    color: theme.lightColor.textGray,
    fontFamily: theme.fontFamily.OpenSansRegular,
    textAlign: 'center',
  },
});
