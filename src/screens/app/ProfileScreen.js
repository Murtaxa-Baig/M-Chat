import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../../components/Theme';
import { SvgXml } from 'react-native-svg';
import Xmls from '../../utils/Xmls';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from '../../utils/hooks/MmkvHook';
import { launchImageLibrary } from 'react-native-image-picker';
import Header from '../../components/Ui/Header';
import CommanModal from '../../components/modal/CommanModal';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import { BASE_URL } from '../../../config';

export default function ProfileScreen({ navigation }) {
  const [userData, setUserData] = useMMKVStorage('userData', storage);
  const [name, setName] = useState(userData?.fullName || '');
  const [profileImage, setProfileImage] = useState(null);
  const [isSaveModal, setIsSaveModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const pickImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.7,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const asset = response.assets[0];
        console.log(asset, 'asset');
        setProfileImage(asset);
      }
    });
  };

  const formatDateToReadable = isoString => {
    const date = new Date(isoString);

    const day = String(date.getDate()).padStart(2, '0');

    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  };

  const handleSave = async () => {
    if (userData?.fullName === name) {
      setIsSaveModal(false);
      Toast.show({
        type: 'info',
        text1: 'No Changes Detected',
      });
      return;
    }

    try {
      setLoading(true);
      const requestBoday = {
        id: userData?.id,
        fullName: name,
      };
      const response = await axios.patch(
        `${BASE_URL}/profile/update-profile`,
        requestBoday,
      );

      if (response.data.sucess) {
        setUserData({ ...userData, fullName: name });
        Toast.show({
          type: 'success',
          text1: `${response.data.message}`,
        });
      }
    } catch (error) {
      console.log('Error updating profile:', error?.message);
      Toast.show({
        type: 'error',
        text1: 'Update Failed',
        text2: error?.message,
      });
    } finally {
      setIsSaveModal(false);
      setLoading(false);
    }
  };

  console.log('userData?.profileImage', userData);

  return (
    <View style={styles.mainContainer}>
      <Header title="Profile" navigation={navigation} profileIcon={true} />
      <View style={styles.profileContainer}>
        <Image
          style={styles.profileImage}
          source={
            profileImage
              ? { uri: profileImage.uri }
              : userData?.profileImage
              ? { uri: userData?.profileImage }
              : require('../../assets/images/profile.jpg')
          }
        />
        {/* <TouchableOpacity
          style={{ position: 'absolute', bottom: 0, right: 0, zIndex: 1 }}
        >
          <SvgXml xml={Xmls.editProfileIcon} onPress={pickImage} />
        </TouchableOpacity> */}
      </View>
      <Text style={styles.label}>Name:</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholderTextColor={theme.lightColor.textGray}
        returnKeyType="done"
        style={styles.textInput}
      />

      <Text style={styles.label}>UserName:</Text>
      <View style={styles.textInput}>
        <Text style={{ marginVertical: verticalScale(16) }}>
          {userData?.username}
        </Text>
      </View>
      <Text style={styles.label}>Email:</Text>
      <View style={styles.textInput}>
        <Text style={{ marginVertical: verticalScale(16) }}>
          {userData?.email}
        </Text>
      </View>
      <Text style={styles.memberTxt}>
        Mebmer Since: {formatDateToReadable(userData?.createdAt)}
      </Text>
      <View style={{ flex: 1 }} />
      <TouchableOpacity
        onPress={() => setIsSaveModal(true)}
        style={styles.loginButton}
      >
        <Text style={styles.loginTxt}>Save Changes</Text>
      </TouchableOpacity>
      {isSaveModal && (
        <CommanModal
          visible={isSaveModal}
          onClose={() => {
            setIsSaveModal(false);
          }}
          title="Save Changes"
          onConfirm={() => handleSave()}
          description="Are you sure you want to save the changes?"
          cancelTitle="Cancel"
          btnText="Save"
          loading={loading}
        />
      )}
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
  profileContainer: {
    marginTop: verticalScale(12),
    alignSelf: 'center',
    marginBottom: verticalScale(12),
    height: moderateScale(120),
    width: moderateScale(120),
    borderRadius: moderateScale(100),

    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: moderateScale(2),
    borderColor: theme.lightColor.primary,
    padding: moderateScale(2),
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(100),
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: '500',
    color: theme.lightColor.textBlack,
    marginVertical: verticalScale(8),
  },
  textInput: {
    borderRadius: moderateScale(10),
    paddingHorizontal: horizontalScale(12),
    height: verticalScale(56),
    color: theme.lightColor.textBlack,
    fontFamily: theme.fontFamily.OpenSansRegular,
    borderWidth: 1,
    borderColor: theme.lightColor.textGray,
  },
  memberTxt: {
    fontSize: moderateScale(14),
    color: theme.lightColor.textBlack,
    marginVertical: verticalScale(12),
    fontWeight: '500',
  },
  loginButton: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(16),
    height: verticalScale(56),
    borderRadius: moderateScale(12),
    backgroundColor: theme.lightColor.primary,
    marginBottom: verticalScale(16),
  },
  loginTxt: {
    color: theme.lightColor.textWhite,
    fontSize: moderateScale(16),
    textAlign: 'center',
    fontWeight: '600',
  },
});
