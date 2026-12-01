import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FacebookIcon from '../assets/icons/Facebook.svg';
import GoogleIcon from '../assets/icons/GoogleIcon.svg';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import { signInWithGoogle } from '../services/googleSignIn';
import { colors, radius, spacing } from '../theme';

const SocialButton = ({ icon: Icon, label, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.social, pressed && styles.socialPressed]}>
    <Icon width={22} height={22} />
    <AppText variant="button" color="ink">
      {label}
    </AppText>
  </Pressable>
);

const LoginScreen = ({ route }) => {
  const navigation = useNavigation();
  const { loginBackScreen } = route.params || {};

  // Unchanged: starts Google Sign-In. The result is not yet exchanged with the
  // backend for a SeafoodWala session.
  const googleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      console.log('Logged in user:', user);
    } catch (err) {
      console.log('Google sign-in error', err);
    }
  };

  return (
    <Screen background={colors.white}>
      <AppHeader title="" transparent />
      <View style={styles.content}>
        <View style={styles.brand}>
          <Image source={require('../assets/images/logo.png')} style={styles.logo} />
          <AppText variant="display" align="center" style={styles.title}>
            Log in to SeafoodWala
          </AppText>
          <AppText variant="body" color="inkMuted" align="center" style={styles.subtitle}>
            Save your cart, check out faster and track every order.
          </AppText>
        </View>

        <Button
          title="Continue with phone number"
          icon="call-outline"
          onPress={() => navigation.navigate('EnterPhoneNumber', { loginBackScreen })}
        />

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <AppText variant="caption" color="inkMuted">
            or
          </AppText>
          <View style={styles.orLine} />
        </View>

        <SocialButton icon={GoogleIcon} label="Continue with Google" onPress={googleLogin} />
        <SocialButton icon={FacebookIcon} label="Continue with Facebook" />
      </View>
    </Screen>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: spacing.xl, justifyContent: 'center', paddingBottom: spacing.huge },
  brand: { alignItems: 'center', marginBottom: spacing.xxxl },
  logo: { width: 96, height: 96, borderRadius: 48 },
  title: { marginTop: spacing.xl },
  subtitle: { marginTop: spacing.sm, maxWidth: 300 },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginVertical: spacing.xl },
  orLine: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  social: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    marginBottom: spacing.md,
  },
  socialPressed: { backgroundColor: colors.surface },
});
