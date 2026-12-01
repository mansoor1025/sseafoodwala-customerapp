import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import TextField from '../components/ui/TextField';
import { StickyFooter } from '../components/ui/Layout';
import SelectCityModal from '../components/SelectCityModal';
import { Steps } from './CheckoutScreens';
import { adminApi } from '../services/adminApiService';
import { useAuthStore } from '../store/useAuthStore';
import { colors, radius, spacing } from '../theme';
import { parseUser } from '../utils/format';

const localPhone = phone => {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.startsWith('92') ? digits.slice(2) : digits;
};

const BillingAddressScreen = () => {
  const navigation = useNavigation();
  const user = parseUser(useAuthStore(s => s.user));

  const [form, setForm] = useState({
    fullName: user?.name || user?.fullName || '',
    address: '',
    city: '',
    postalCode: '',
    phone: localPhone(user?.phonenumber),
  });
  const [errors, setErrors] = useState({});
  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [cityModal, setCityModal] = useState(false);

  useEffect(() => {
    adminApi
      .get('/cities/getCities')
      .then(res =>
        setCities(
          (res?.data?.data || []).map(c => ({ label: c.name, value: c.name, cod: !!c.cod })),
        ),
      )
      .catch(e => console.log('Error fetching cities', e?.message))
      .finally(() => setCitiesLoading(false));
  }, []);

  const set = key => value => {
    setForm(f => ({ ...f, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Enter the name for this delivery.';
    if (form.address.trim().length < 8) next.address = 'Enter house number, street and area.';
    if (!form.city) next.city = 'Choose a delivery city.';
    const phone = form.phone.replace(/\D/g, '').replace(/^0/, '');
    if (phone.length !== 10) next.phone = 'Enter a 10-digit mobile number, e.g. 3001234567.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    const selected = cities.find(c => c.value === form.city);
    navigation.navigate('PaymentMethod', {
      billing: { ...form, cityCod: selected?.cod ?? null },
    });
  };

  return (
    <Screen>
      <AppHeader title="Delivery details" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Steps current={1} />
          <AppText variant="body" color="inkMuted" style={styles.intro}>
            Where should we deliver your order?
          </AppText>

          <TextField
            label="Full name"
            required
            value={form.fullName}
            onChangeText={set('fullName')}
            placeholder="Name of the person receiving"
            autoComplete="name"
            textContentType="name"
            error={errors.fullName}
          />
          <TextField
            label="Address"
            required
            value={form.address}
            onChangeText={set('address')}
            placeholder="House, street, area"
            autoComplete="street-address"
            textContentType="fullStreetAddress"
            multiline
            error={errors.address}
          />

          <AppText variant="label" style={styles.label}>
            City <AppText variant="label" color="danger">*</AppText>
          </AppText>
          <Pressable
            onPress={() => setCityModal(true)}
            accessibilityRole="button"
            accessibilityLabel={form.city ? `City, ${form.city}. Change` : 'Choose city'}
            style={[styles.select, errors.city && styles.selectError]}>
            <AppText variant="body" color={form.city ? 'ink' : 'inkSubtle'} style={styles.flex}>
              {form.city || 'Choose city'}
            </AppText>
            <Ionicons name="chevron-down" size={18} color={colors.inkMuted} />
          </Pressable>
          {errors.city ? (
            <AppText variant="small" color="danger" style={styles.selectMessage}>
              {errors.city}
            </AppText>
          ) : (
            <View style={styles.selectMessage} />
          )}

          <TextField
            label="Postal code"
            value={form.postalCode}
            onChangeText={set('postalCode')}
            placeholder="Optional"
            keyboardType="number-pad"
            maxLength={5}
          />
          <TextField
            label="Mobile number"
            required
            prefix="+92"
            value={form.phone}
            onChangeText={set('phone')}
            placeholder="3XX XXXXXXX"
            keyboardType="phone-pad"
            maxLength={11}
            textContentType="telephoneNumber"
            helper="Used to contact you about this delivery."
            error={errors.phone}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      <StickyFooter>
        <Button title="Continue to payment" onPress={submit} />
      </StickyFooter>

      <SelectCityModal
        isModalVisible={cityModal}
        setModalVisible={setCityModal}
        setSelectedCity={set('city')}
        selectedCity={form.city}
        cities={cities}
        loading={citiesLoading}
      />
    </Screen>
  );
};

export default BillingAddressScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  intro: { marginTop: spacing.xl, marginBottom: spacing.lg },
  label: { marginBottom: spacing.sm },
  select: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
  },
  selectError: { borderColor: colors.danger },
  selectMessage: { marginTop: spacing.xs, marginBottom: spacing.lg, minHeight: 0 },
});
