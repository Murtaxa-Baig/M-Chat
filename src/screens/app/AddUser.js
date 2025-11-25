import { View, Text, StyleSheet, TextInput } from 'react-native';
import React, { useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../../components/Theme';
import Header from '../../components/Ui/Header';

export default function AddUser({ navigation }) {
  const [searchUser, setSearchUser] = useState('');
  return (
    <View style={styles.mainContainer}>
      <Header title="Add User" navigation={navigation} />
      <TextInput
        value={searchUser}
        onChangeText={setSearchUser}
        placeholder="Search by username"
        placeholderTextColor={theme.lightColor.primary}
        returnKeyType="done"
        style={styles.textInput}
      />
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Text style={styles.title}>
          Search user by username and send request
        </Text>
      </View>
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
});
