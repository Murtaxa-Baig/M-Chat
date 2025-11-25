import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { moderateScale } from '../../utils/Matrix';
import { theme } from '../Theme';

export default function ChatCard({
  navigation,
  userName,
  lastMessage,
  lastMessageTime,
  porfileImage,
}) {
  const limitText = (text, limit = 20) => {
    if (!text) return '';
    return text.length > limit ? text.substring(0, limit) + '...' : text;
  };

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ChatScreen')}
      style={styles.container}
    >
      <View>
        <Image
          style={styles.img}
          source={
            porfileImage
              ? { uri: porfileImage }
              : require('../../assets/images/profile.jpg')
          }
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '85%',
        }}
      >
        <View style={{ paddingLeft: moderateScale(8) }}>
          <Text style={styles.name}>{userName}</Text>
          <Text style={{ color: theme.lightColor.textBlack }}>
            {limitText(lastMessage, 32)}
          </Text>
        </View>
        <Text>{lastMessageTime}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(12),
  },
  img: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    resizeMode: 'contain',
  },
  name: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: theme.lightColor.textBlack,
  },
});
