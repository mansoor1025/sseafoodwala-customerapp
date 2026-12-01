import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { customerApiService } from '../api/customerApiService';
import { useAuthStore } from '../store/useAuthStore';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import { colors, fonts, radius, spacing } from '../theme';
import { displayPhone } from '../utils/format';

const LENGTH = 4;
const formatCountdown = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const OtpVerificationScreen = ({ route }) => {
  const navigation = useNavigation();
  const { formattedNumber, loginBackScreen } = route.params || {};
  const login = useAuthStore(s => s.login);
  const inputRefs = useRef([]);
  const intervalRef = useRef(null);

  const [otp, setOtp] = useState(Array(LENGTH).fill(''));
  const [otpException, setotpException] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);
  const [resendError, setResendError] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [resent, setResent] = useState(false);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startCountdown = () => {
    if (intervalRef.current) return;
    setCountdown(300);
    intervalRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsDisabled(false);
          setResendError(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const verifyOtp = async () => {
    setVerifying(true);
    try {
      const finalOtp = otp.join('');
      const response = await customerApiService.post('/users/verifyOtp', {
        phonenumber: formattedNumber,
        otp: parseInt(finalOtp, 10),  
      });   
      await login(
        response?.data?.data?.accessToken,
        response?.data?.data?.userObj,
        response?.data?.data?.refreshToken,
      );
      // Fix: fall back to the tabs when login wasn't opened with a return screen.
      navigation.navigate(loginBackScreen || 'BottomTab');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: "Couldn't verify the code",
        text2: error?.response?.data?.message || 'Please try again.',
      });
      if (error?.response?.data?.message) setotpException(true);
    } finally {
      setVerifying(false);
    }
  };

  // Fix: resend now uses the same endpoint as the first send (/users/sentOtp).
  const resendOtp = async () => {
    try {
      await customerApiService.post('/users/sentOtp', { phonenumber: formattedNumber });
      setResent(true);
      setOtp(Array(LENGTH).fill(''));
      setotpException(false);
      inputRefs.current[0]?.focus();
    } catch (error) {
      startCountdown();
      setResendError(error?.response?.data?.message || 'Too many attempts.');
      setIsDisabled(true);
    }
  };

  const onChangeDigit = (text, index) => {
    const clean = text.replace(/\D/g, '');
    const next = [...otp];
    if (clean.length > 1) {
      // Pasted or auto-filled code: spread it across the boxes.
      clean
        .slice(0, LENGTH)
        .split('')
        .forEach((d, i) => {
          next[i] = d;
        });
      setOtp(next);
      inputRefs.current[Math.min(clean.length, LENGTH) - 1]?.focus();
      return;
    }
    next[index] = clean;
    setOtp(next);
    if (otpException) setotpException(false);
    if (clean && index < LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const onKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const complete = otp.every(Boolean);

  return (
    <Screen background={colors.white}>
      <AppHeader title="" transparent />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.art}>
            <Image
              source={require('../assets/images/verificationIllustration.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <AppText variant="title">Enter the code</AppText>
          <View style={styles.sentRow}>
            <AppText variant="body" color="inkMuted">
              Sent to{' '}
              <AppText variant="bodyStrong" color="ink">
                {displayPhone(formattedNumber)}
              </AppText>
            </AppText>
            <Pressable
              onPress={() => navigation.navigate('EnterPhoneNumber', { loginBackScreen })}
              accessibilityRole="button"
              hitSlop={10}>
              <AppText variant="label" color="secondary">
                Change
              </AppText>
            </Pressable>
          </View>

          <View style={styles.boxes}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={ref => (inputRefs.current[index] = ref)}
                value={digit}
                onChangeText={text => onChangeDigit(text, index)}
                onKeyPress={e => onKeyPress(e, index)}
                keyboardType="number-pad"
                textContentType={index === 0 ? 'oneTimeCode' : 'none'}
                autoComplete={index === 0 ? 'sms-otp' : 'off'}
                maxLength={index === 0 ? LENGTH : 1}
                autoFocus={index === 0}
                selectTextOnFocus
                accessibilityLabel={`Digit ${index + 1} of ${LENGTH}`}
                style={[
                  styles.box,
                  digit && styles.boxFilled,
                  otpException && styles.boxError,
                ]}
              />
            ))}
          </View>

          {otpException ? (
            <AppText variant="caption" color="danger" style={styles.message}>
              That code is incorrect. Check the SMS and try again.
            </AppText>
          ) : null}

          <Button
            title="Verify and continue"
            onPress={verifyOtp}
            loading={verifying}
            disabled={!complete || isDisabled}
            style={styles.verify}
          />

          {resendError ? (
            <AppText variant="caption" color="inkMuted" align="center" style={styles.message}>
              {resendError}
              {countdown > 0 ? ` You can request a new code in ${formatCountdown(countdown)}.` : ''}
            </AppText>
          ) : (
            <Pressable onPress={resendOtp} accessibilityRole="button" style={styles.resend}>
              <AppText variant="label" color="inkMuted" align="center">
                {resent ? 'New code sent. ' : "Didn't get it? "}
                <AppText variant="label" color="secondary">
                  Resend code
                </AppText>
              </AppText>
            </Pressable>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default OtpVerificationScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.xl, paddingTop: 0 },
  art: { alignItems: 'center', marginBottom: spacing.xxl },
  image: { width: 240, height: 160 },
  sentRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm, flexWrap: 'wrap' },
  boxes: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xxl },
  box: {
    width: 60,
    height: 64,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 24,
    color: colors.ink,
  },
  boxFilled: { borderColor: colors.primary, backgroundColor: colors.white },
  boxError: { borderColor: colors.danger },
  message: { marginTop: spacing.md },
  verify: { marginTop: spacing.xxl },
  resend: { paddingVertical: spacing.lg },
});
