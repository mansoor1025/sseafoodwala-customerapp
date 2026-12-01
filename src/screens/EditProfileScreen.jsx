import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import TextField from '../components/ui/TextField';
import { StickyFooter } from '../components/ui/Layout';
import ProfilePicCamera from '../components/ProfilePicCamera';
import { useAuthStore } from '../store/useAuthStore';
import { spacing } from '../theme';
import { displayPhone, parseUser } from '../utils/format';

// Prefilled from the logged-in user. There is no profile-update endpoint in
// the app yet, so Save is disabled rather than pretending to save.
const EditProfileScreen = () => {
  const user = parseUser(useAuthStore(s => s.user));
  const [name, setName] = useState(user?.name || user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(user?.address || '');

  return (
    <Screen>
      <AppHeader title="Edit profile" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ProfilePicCamera name={name} />
          <TextField
            label="Full name"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            autoComplete="name"
          />
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <TextField
            label="Mobile number"
            value={displayPhone(user?.phonenumber)}
            editable={false}
            helper="This is the number you log in with."
          />
          <TextField
            label="Delivery address"
            value={address}
            onChangeText={setAddress}
            placeholder="House, street, area, city"
            multiline
          />
        </ScrollView>
      </KeyboardAvoidingView>
      <StickyFooter>
        <AppText variant="small" color="inkMuted" align="center" style={styles.note}>
          Profile changes can't be saved from the app yet.
        </AppText>
        <Button title="Save changes" disabled />
      </StickyFooter>
    </Screen>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  note: { marginBottom: spacing.sm },
});
