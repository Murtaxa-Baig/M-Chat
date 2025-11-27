import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../../components/Theme';
import Header from '../../components/Ui/Header';
import { SvgXml } from 'react-native-svg';
import Xmls from '../../utils/Xmls';
import CommanModal from '../../components/modal/CommanModal';
import axios from 'axios';
import { BASE_URL } from '../../../config';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from '../../utils/hooks/MmkvHook';
import Toast from 'react-native-toast-message';

export default function AccountSetting({ navigation }) {
  const [userData, setUserData] = useMMKVStorage('userData', storage);
  const [freindRequest, setFriendRequest] = useMMKVStorage(
    'freindRequest',
    storage,
  );
  const [isDeleteModal, setIsDeleteModal] = useState(false);
  const [isLogout, setIsLogout] = useState(false);
  const [loading, setLoading] = useState(false);

  console.log('user data id is here', userData?.id);

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      setIsLogout(false);
      storage.removeItems(['userData', 'freindRequest']);
      setLoading(false);
    }, 1500);
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `${BASE_URL}/profile/delete-profile/${userData?.id}`,
      );
      if (response.data.success) {
        storage.removeItems(['userData']);
        Toast.show({
          type: 'success',
          text1: 'Account deleted successfully',
        });
      }
    } catch (error) {
      console.error('Error deleting account:', error);
      Toast.show({
        type: 'error',
        text1: 'Failed to delete account',
      });
    } finally {
      setLoading(false);
      setIsDeleteModal(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={{ marginVertical: horizontalScale(6) }} />
      <Header title="Account Setting" navigation={navigation} />
      <TouchableOpacity
        style={styles.container}
        onPress={() => setIsLogout(true)}
      >
        <SvgXml xml={Xmls.logoutIcon} />
        <Text style={styles.btnTxt}>Log Out</Text>
      </TouchableOpacity>

      <View style={styles.separator} />
      <TouchableOpacity
        style={styles.container}
        onPress={() => setIsDeleteModal(true)}
      >
        <SvgXml xml={Xmls.deleteIcon} />
        <Text style={styles.btnTxt}>Delete Account</Text>
      </TouchableOpacity>
      {isDeleteModal && (
        <CommanModal
          visible={isDeleteModal}
          onClose={() => {
            setIsDeleteModal(false);
          }}
          title="Delete Account"
          onConfirm={() => handleDeleteAccount()}
          description="Are you sure you want to delete your account? This action cannot be undone."
          cancelTitle="Cancel"
          btnText="Delete"
          loading={loading}
        />
      )}
      {isLogout && (
        <CommanModal
          visible={isLogout}
          onClose={() => {
            setIsLogout(false);
          }}
          title="Log Out"
          onConfirm={() => handleLogout()}
          description="Are you sure you want to logout"
          cancelTitle="Cancel"
          btnText="Log Out"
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
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(16),
  },
  btnTxt: {
    fontSize: moderateScale(16),
    fontWeight: '500',
    color: theme.lightColor.textBlack,
  },
  separator: {
    height: moderateScale(1),
    backgroundColor: theme.lightColor.textGray,
  },
});
