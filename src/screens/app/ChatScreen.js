import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import { getStatusBarHeight } from 'rn-statusbar-height';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../../components/Theme';
import { SvgXml } from 'react-native-svg';
import Xmls from '../../utils/Xmls';

export default function ChatScreen({ navigation }) {
  const [message, setMessage] = useState('');
  // ------------ Dummy Messages Array ------------
  const messages = [
    {
      id: 1,
      text: 'Hey! How are you?',
      sender: 'receiver',
    },
    {
      id: 2,
      text: 'I’m good! What about you?',
      sender: 'me',
    },
    {
      id: 3,
      text: "I'm doing great, working on the app.",
      sender: 'receiver',
    },
    {
      id: 4,
      text: 'Nice! Let me know if you need help.',
      sender: 'me',
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <SvgXml xml={Xmls.backArrow} />
        </TouchableOpacity>
        <View>
          <Text style={styles.name}>Name</Text>
        </View>
      </View>

      <ScrollView
        showVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContiner}
      >
        {messages.map(item => (
          <View
            key={item.id}
            style={[
              styles.messageContainer,
              item.sender === 'me' ? styles.myMessage : styles.otherMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.sender === 'me'
                  ? { color: theme.lightColor.textWhite }
                  : { color: theme.lightColor.textBlack },
              ]}
            >
              {item.text}
            </Text>
          </View>
        ))}
        <View style={{ flex: 1 }} />
      </ScrollView>
      <View style={styles.messageInputContainer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message"
          placeholderTextColor={theme.lightColor.primary}
          returnKeyType="done"
          style={styles.textInput}
        />
        <TouchableOpacity
          onPress={() => setMessage('')}
          style={styles.sendButton}
        >
          <SvgXml xml={Xmls.sendIcon} />
        </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: verticalScale(16),
  },
  name: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: theme.lightColor.textBlack,
  },
  scrollViewContiner: {
    flex: 1,
  },

  messageContainer: {
    maxWidth: '80%',
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(8),
    borderRadius: 12,
    marginVertical: 6,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: theme.lightColor.primary,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: theme.lightColor.textGray,
    borderRadius: moderateScale(12),
  },
  messageText: {
    fontSize: moderateScale(14),
  },
  textInput: {
    width: '85%',
    height: verticalScale(48),
    borderWidth: moderateScale(1),
    borderColor: theme.lightColor.primary,
    borderRadius: moderateScale(8),
    paddingHorizontal: horizontalScale(12),
    color: theme.lightColor.textPrimary,
    fontSize: 16,
    marginVertical: verticalScale(8),
  },
  messageInputContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(24),
    backgroundColor: theme.lightColor.primary,
  },
});
