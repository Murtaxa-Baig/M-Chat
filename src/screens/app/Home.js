import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../../components/Theme';
import { getStatusBarHeight } from 'rn-statusbar-height';
import Xmls from '../../utils/Xmls';
import { SvgXml } from 'react-native-svg';
import ChatCard from '../../components/Ui/ChatCard';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from '../../utils/hooks/MmkvHook';
import axios from 'axios';
import { BASE_URL } from '../../../config';

export default function Home({ navigation }) {
  const [userData, setUserData] = useMMKVStorage('userData', storage);
  const [freindRequest, setFriendRequest] = useMMKVStorage(
    'freindRequest',
    storage,
  );
  const [searchUser, setSearchUser] = useState('');
  // console.log(userData);

  const getRequest = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/request/get-received-requests`,
        {
          id: userData?.id,
        },
      );
      if (response.data.success) {
        console.log('stsancjakbschjbsachjbdsc', response.data.success);

        setFriendRequest(response.data.requests);
      }
    } catch (error) {
      setFriendRequest([]);
      console.log('Error fetching friend requests:', error);
    }
  };
  useEffect(() => {
    // getRequest();
  }, []);

  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        onPress={() => navigation.navigate('AddUser')}
        style={styles.addUserBtn}
      >
        <SvgXml xml={Xmls.addUserIcon} width={32} height={32} />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Chats</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Setting')}>
          <SvgXml xml={Xmls.SettingIcon} />
        </TouchableOpacity>
      </View>
      <TextInput
        value={searchUser}
        onChangeText={setSearchUser}
        placeholder="Search"
        placeholderTextColor={theme.lightColor.primary}
        returnKeyType="done"
        style={styles.textInput}
      />
      <ScrollView>
        <ChatCard
          userName="Murshad"
          lastMessage="Testing message check last message adding "
          lastMessageTime="12:00"
          porfileImage={null}
          navigation={navigation}
        />
        <View style={styles.separator} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: moderateScale(32),
    fontWeight: '700',
    color: theme.lightColor.primary,
  },
  textInput: {
    height: verticalScale(48),
    borderWidth: moderateScale(1),
    borderColor: theme.lightColor.primary,
    borderRadius: moderateScale(8),
    paddingHorizontal: horizontalScale(12),
    color: theme.lightColor.textPrimary,
    fontSize: 16,
    marginVertical: verticalScale(8),
  },
  separator: {
    height: moderateScale(1),
    backgroundColor: theme.lightColor.primary,
  },
  addUserBtn: {
    position: 'absolute',
    bottom: verticalScale(30),
    right: horizontalScale(30),
    backgroundColor: theme.lightColor.primary,
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});
