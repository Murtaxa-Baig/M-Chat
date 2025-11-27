import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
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
import axios from 'axios';
import { BASE_URL } from '../../../config';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from '../../utils/hooks/MmkvHook';

export default function AddUser({ navigation }) {
  const [userData, setUserData] = useMMKVStorage('userData', storage);
  const [freindRequest, setFriendRequest] = useMMKVStorage(
    'freindRequest',
    storage,
  );
  const [searchUser, setSearchUser] = useState('');
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [selectedTab, setSelectedTab] = useState('Send');
  const [loading, setLoading] = useState(false);

  const tabs = ['Send', 'Received'];

  useEffect(() => {
    if (searchUser.length > 0) {
      setLoading(true);
    }
    const handler = setTimeout(() => {
      if (searchUser.trim() !== '') {
        handleSearch();
      } else {
        setSearchedUsers([]);
      }
    }, 1500);

    return () => clearTimeout(handler);
  }, [searchUser]);

  const handleSearch = async () => {
    try {
      const resonse = await axios.get(
        `${BASE_URL}/users/search?username=${searchUser}`,
      );
      if (resonse.data.success) {
        setSearchedUsers(resonse.data.users);
      }
    } catch (error) {
      console.log('Error searching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async receiverId => {
    try {
      console.log('try working');

      const response = await axios.post(`${BASE_URL}/request/send-request`, {
        senderId: userData?.id,
        receiverId: receiverId,
      });
      if (response.data.success) {
        console.log('request responce is here', response?.data?.success);

        Toast.show({
          type: 'success',
          text1: `${response.data.message}`,
        });
      }
    } catch (error) {
      console.log('Error sending friend request:', error);
      Toast.show({
        type: 'error',
        text1: `${error.message}`,
      });
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={{ marginVertical: verticalScale(6) }} />
      <Header title="Add User" navigation={navigation} />

      <View style={styles.buttonGroup}>
        {tabs.map((itm, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectedTab(itm)}
            style={[
              styles.button,
              selectedTab === itm && styles.selectedButton,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                selectedTab === itm && styles.selectedText,
              ]}
            >
              {itm}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {selectedTab === 'Send' ? (
        <>
          <TextInput
            value={searchUser}
            onChangeText={setSearchUser}
            placeholder="Search by username"
            placeholderTextColor={theme.lightColor.primary}
            returnKeyType="done"
            style={styles.textInput}
          />
          {loading ? (
            <ActivityIndicator size="large" color={theme.lightColor.primary} />
          ) : searchedUsers.length > 0 ? (
            <FlatList
              data={searchedUsers}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <View style={styles.container}>
                  <View>
                    <Text style={styles.name}>Name: {item?.fullName}</Text>
                    <Text style={styles.userName}>
                      UserName: {item?.username}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      // handleSendRequest(item._id);
                      console.log('id is here', item._id);
                    }}
                    style={styles.requestBtn}
                  >
                    <SvgXml width={28} height={28} xml={Xmls.requestIcon} />
                  </TouchableOpacity>
                </View>
              )}
            />
          ) : (
            searchUser.length > 0 && (
              <Text style={{ color: theme.lightColor.primary }}>
                No users found
              </Text>
            )
          )}
          <View
            style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}
          >
            {searchUser.length === 0 && (
              <Text style={styles.title}>
                Search user by username and send request
              </Text>
            )}
          </View>
        </>
      ) : (
        <>
          {freindRequest.length > 0 ? (
            <>
              <FlatList
                data={freindRequest}
                keyExtractor={item => item._id}
                renderItem={({ item }) => (
                  <View
                    // onPress={() => navigation.navigate('ChatScreen')}
                    // onPress={() => }
                    style={styles.container}
                  >
                    <View>
                      <Text style={styles.name}>Name: {item?.fullName}</Text>
                      <Text style={styles.userName}>
                        UserName: {item?.username}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        console.log('sending request to user');
                      }}
                      style={styles.requestBtn}
                    >
                      <SvgXml width={28} height={28} xml={Xmls.requestIcon} />
                    </TouchableOpacity>
                  </View>
                )}
              />
            </>
          ) : (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}
            >
              <Text style={styles.title}>No friend requests received</Text>
            </View>
          )}
        </>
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
  title: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    width: '100%',
    textAlign: 'center',
    color: theme.lightColor.textBlack,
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
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(12),
    width: '100%',
    borderWidth: moderateScale(1),
    borderColor: theme.lightColor.primary,
    borderRadius: moderateScale(8),
    marginVertical: verticalScale(6),
    backgroundColor: theme.lightColor.bgPrimaryRga,
  },
  name: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: theme.lightColor.textBlack,
  },
  userName: {
    fontSize: moderateScale(14),
    color: theme.lightColor.textBlack,
    marginTop: verticalScale(4),
  },
  requestBtn: {
    padding: moderateScale(6),
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: theme.lightColor.primary,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: verticalScale(12),
  },
  button: {
    paddingVertical: verticalScale(12),
    width: '49%',
    alignItems: 'center',
  },
  selectedButton: {
    borderBottomWidth: moderateScale(2),
    borderBottomColor: theme.lightColor.primary,
  },
  buttonText: {
    color: theme.lightColor.textBlack,
    fontSize: 16,
    fontWeight: '600',
  },
  selectedText: {
    color: theme.lightColor.primary,
  },
});
