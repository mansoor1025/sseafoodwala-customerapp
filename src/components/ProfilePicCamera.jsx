import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, spacing } from '../theme';
import { initialsOf } from '../utils/format';

// Avatar with the user's initials. (The old version showed the same
// hardcoded photo to every user; photo upload has no endpoint yet.)
const ProfilePicCamera = ({ name }) => {
  const initials = initialsOf(name);
  return (
    <View style={styles.wrap}>
      <View style={styles.avatar}>
        {initials ? (
          <AppText variant="title" color="primary">
            {initials}
          </AppText>
        ) : (
          <Ionicons name="person" size={36} color={colors.primary} />
        )}
      </View>
    </View>
  );
};

export default ProfilePicCamera;

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginVertical: spacing.xl },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
});
