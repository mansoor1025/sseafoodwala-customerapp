import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { customerApiService } from '../api/customerApiService';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import TextField from '../components/ui/TextField';
import { colors, spacing } from '../theme';

const formatCountdown = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// Request/validation/countdown logic is unchanged; only the presentation is new.
const EnterPhoneNumberScreen = ({ route }) => {
  const navigation = useNavigation();
  const { loginBackScreen } = route.params || {};
  const [phonenumber, setPhonenumber] = useState('');
  const [phonenumberError, setPhonenumberError] = useState(null);
  const [countdown, setCountdown] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);
  const [sending, setSending] = useState(false);
  const intervalRef = useRef(null);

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
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const sentOtp = async () => {
    setPhonenumberError(null);
    let formattedNumber = phonenumber.replace(/\s/g, '');
    formattedNumber = formattedNumber.startsWith('0') ? formattedNumber.slice(1) : formattedNumber;

    if (formattedNumber.length !== 10) {
      setPhonenumberError('Enter a 10-digit mobile number, e.g. 3001234567.');
      return;
    }
    formattedNumber = '92' + formattedNumber;

    setSending(true);
    try {
      await customerApiService.post('/users/sentOtp', { phonenumber: formattedNumber });
      navigation.navigate('OtpVerification', { formattedNumber, loginBackScreen });
    } catch (error) {
      let message = 'Something went wrong. Please try again.';
      if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (Array.isArray(error.response?.data?.errors) && error.response.data.errors.length) {
        message = error.response.data.errors[0].msg;
      }
      setPhonenumberError(message);
      startCountdown();
      setIsDisabled(true);
    } finally {
      setSending(false);
    }
  };

  const errorText = phonenumberError
    ? countdown > 0
      ? `${phonenumberError} Try again in ${formatCountdown(countdown)}.`
      : phonenumberError
    : undefined;

  return (
    <Screen background={colors.white}>
      <AppHeader title="" transparent />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.art}>
            <Image
              source={require('../assets/images/PhoneNumberillustration.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <AppText variant="title">What's your mobile number?</AppText>
          <AppText variant="body" color="inkMuted" style={styles.subtitle}>
            We'll text you a 4-digit code to confirm it's you.
          </AppText>

          <TextField
            label="Mobile number"
            prefix="+92"
            value={phonenumber}
            onChangeText={text => {
              setPhonenumber(text);
              if (phonenumberError && !isDisabled) setPhonenumberError(null);
            }}
            placeholder="3XX XXXXXXX"
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            autoComplete="tel"
            maxLength={11}
            autoFocus
            error={errorText}
            style={styles.field}
          />

          <Button
            title={isDisabled ? `Try again in ${formatCountdown(countdown)}` : 'Send code'}
            onPress={sentOtp}
            loading={sending}
            disabled={isDisabled}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default EnterPhoneNumberScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.xl, paddingTop: 0 },
  art: { alignItems: 'center', marginBottom: spacing.xxl },
  image: { width: 240, height: 170 },
  subtitle: { marginTop: spacing.sm },
  field: { marginTop: spacing.xxl },
});
