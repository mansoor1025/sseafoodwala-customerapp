import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import PreviousOrderScreen from '../screens/PreviousOrderScreen';
import HomeStack from './HomeStack';
import CartStack from './CartStack';
import NotificationScreen from '../screens/NotificationScreen';
import UserSettingScreen from '../screens/UserSettingScreen';
import AppText from '../components/ui/AppText';
import { colors, fonts } from '../theme';

const Tab = createBottomTabNavigator();

// Route names and order are unchanged (Cart, order, HomeTab, Notification,
// UserSetting) so existing navigate() calls keep working.
const ICONS = {
  Cart: ['cart', 'cart-outline'],
  order: ['receipt', 'receipt-outline'],
  HomeTab: ['home', 'home-outline'],
  Notification: ['notifications', 'notifications-outline'],
  UserSetting: ['person-circle', 'person-circle-outline'],
};

const LABELS = {
  Cart: 'Cart',
  order: 'Orders',
  HomeTab: 'Home',
  Notification: 'Alerts',
  UserSetting: 'Account',
};

const TabIcon = ({ routeName, focused, color, cartCount }) => {
  const [active, inactive] = ICONS[routeName];
  return (
    <View>
      <Ionicons name={focused ? active : inactive} size={24} color={color} />
      {routeName === 'Cart' && cartCount > 0 ? (
        <View style={styles.badge}>
          <AppText variant="small" color="white" style={styles.badgeText}>
            {cartCount > 99 ? '99+' : cartCount}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

const BottomTab = ({ route }) => {
  const cartCount = useSelector(state => state.cart.totalCount);
  const { city } = route.params || {};

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route: tabRoute }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inkSubtle,
        tabBarLabel: LABELS[tabRoute.name],
        tabBarLabelStyle: styles.label,
        tabBarStyle: styles.bar,
        tabBarIcon: ({ focused, color }) => (
          <TabIcon
            routeName={tabRoute.name}
            focused={focused}
            color={color}
            cartCount={cartCount}
          />
        ),
        tabBarAccessibilityLabel:
          tabRoute.name === 'Cart' && cartCount > 0
            ? `Cart, ${cartCount} items`
            : LABELS[tabRoute.name],
      })}>
      <Tab.Screen name="Cart" component={CartStack} />
      <Tab.Screen name="order" component={PreviousOrderScreen} />
      <Tab.Screen name="HomeTab" component={HomeStack} initialParams={{ city }} />
      <Tab.Screen name="Notification" component={NotificationScreen} />
      <Tab.Screen name="UserSetting" component={UserSettingScreen} />
    </Tab.Navigator>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.white,
    borderTopColor: colors.line,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 6,
  },
  label: { fontFamily: fonts.medium, fontSize: 11, marginBottom: 2 },
  badge: {
    position: 'absolute',
    top: -4,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  badgeText: { fontSize: 10, lineHeight: 12 },
});
