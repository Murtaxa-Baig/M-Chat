import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Matrix';
import { theme } from '../Theme';
export default function CommanModal({
  visible,
  onClose,
  title,
  onConfirm,
  description,
  cancelTitle,
  btnText,
  subTitle,
  subTitle2,
  loading,
}) {
  return (
    <Modal
      onDismiss={() => setLoading(false)}
      transparent
      visible={visible}
      animationType="fade"
    >
      {/* <TouchableWithoutFeedback onPress={onClose}> */}
      <View style={styles.overlay}>
        <TouchableWithoutFeedback>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Text style={styles.modalText}>{description}</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <TouchableOpacity
                disabled={loading}
                onPress={onClose}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelTxt}>{cancelTitle}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.logoutBtn}
                disabled={loading}
                onPress={() => {
                  onConfirm();
                }}
              >
                {loading ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.lightColor.textWhite}
                  />
                ) : (
                  <Text style={styles.logoutTxt}>{btnText}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
      {/* </TouchableWithoutFeedback> */}
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(16),
  },
  modalContainer: {
    width: '100%',
    padding: moderateScale(16),
    backgroundColor: theme.lightColor.bgGray,
    borderRadius: moderateScale(24),
    alignItems: 'center',
  },
  modalTitle: {
    color: theme.lightColor.textWhite,
    fontFamily: theme.fontFamily.OpenSansSemiBold,
    fontSize: 18,
    fontWeight: '600',
  },
  modalText: {
    color: theme.lightColor.textWhite,
    fontFamily: theme.fontFamily.OpenSansRegular,
    marginVertical: verticalScale(18),
    fontSize: 16,
    textAlign: 'center',
  },

  cancelBtn: {
    marginTop: verticalScale(16),
    backgroundColor: theme.lightColor.textGray,
    borderRadius: moderateScale(16),
    height: verticalScale(56),
    width: '48%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelTxt: {
    color: theme.lightColor.textWhite,
    fontSize: moderateScale(16),
    fontFamily: theme.fontFamily.OpenSansSemiBold,
    fontWeight: '600',
  },

  logoutBtn: {
    marginTop: verticalScale(16),
    backgroundColor: theme.lightColor.bgRed,
    borderRadius: moderateScale(16),
    height: verticalScale(56),
    width: '48%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutTxt: {
    color: theme.lightColor.textWhite,
    fontSize: moderateScale(16),
    fontFamily: theme.fontFamily.OpenSansSemiBold,
    fontWeight: '600',
  },
});
