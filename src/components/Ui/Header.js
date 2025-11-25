import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { moderateScale, verticalScale } from '../../utils/Matrix';
import { theme } from '../Theme';
import { SvgXml } from 'react-native-svg';
import Xmls from '../../utils/Xmls';

export default function Header({ title, navigation, profileIcon }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <SvgXml xml={Xmls.backArrow} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
      {/* {profileIcon && (
        <TouchableOpacity>
          <SvgXml xml={Xmls.editProfileIcon} />
        </TouchableOpacity>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header: {
    backgroundColor: theme.lightColor.bgPrimary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: verticalScale(12),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: theme.lightColor.textBlack,
  },
});
