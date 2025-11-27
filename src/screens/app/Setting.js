import {
  View,
  Text,
  StyleSheet,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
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

export default function Setting({ navigation }) {
  return (
    <View style={styles.mainContainer}>
      <View style={{ marginVertical: verticalScale(6) }} />
      <Header title="Settings" navigation={navigation} />
      <View style={{ marginVertical: verticalScale(6) }} />

      <TouchableOpacity
        style={styles.container}
        onPress={() => navigation.navigate('ProfileScreen')}
      >
        <SvgXml xml={Xmls.profileIcon} />
        <Text style={styles.btnTxt}>Edit Profile</Text>
      </TouchableOpacity>

      <View style={styles.separator} />
      <TouchableOpacity
        style={styles.container}
        onPress={() => navigation.navigate('AccountSetting')}
      >
        <SvgXml xml={Xmls.SettingIcon} width={20} height={20} />
        <Text style={styles.btnTxt}>Account Settings</Text>
      </TouchableOpacity>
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
    gap: horizontalScale(8),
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
