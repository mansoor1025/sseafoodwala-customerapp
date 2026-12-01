import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import { customerApiService } from '../api/client';

const getTokenKey = async () => `token_${await DeviceInfo.getUniqueId()}`;

// The backend may send isGuest as 1/0 or true/false
const toIsGuest = user => Number(user?.isGuest) === 1;

// Shared in-flight request: if several screens ask for a guest session at
// the same moment, only one /users/guest call is made.
let guestRequest = null;

export const useAuthStore = create((set, get) => {
    // Single place that writes the session to state and storage
    const saveSession = async ({ user, token, refreshToken = null }) => {
        const tokenKey = await getTokenKey();
        await AsyncStorage.setItem(tokenKey, JSON.stringify({ user, token, refreshToken }));
        set({ user, token, refreshToken, isGuest: toIsGuest(user) });
        return { user, token, refreshToken };
    };

    return {
        user: null,
        token: null,
        refreshToken: null,
        isGuest: false,
        isRehydrated: false,
        loginBackScreen: null,

        // On app launch: restore the saved session, or start a guest session
        loadSession: async () => {
            try {
                const stored = JSON.parse(await AsyncStorage.getItem(await getTokenKey()));
                console.log("stored********",stored);
                
                if (stored?.token) {
                    set({
                        user: stored.user,
                        token: stored.token,
                        refreshToken: stored.refreshToken ?? null,
                        isGuest: toIsGuest(stored.user),
                    });
                    return stored;
                }
                return await get().startGuestSession();
            } catch (error) {
                console.log('loadSession error', error);
                return null;
            } finally {
                set({ isRehydrated: true });
            }
        },

        // Create a guest session, or get this device's existing guest back
        startGuestSession: () => {
            if (!guestRequest) {
                guestRequest = (async () => {
                    // Loaded inside the function to avoid a circular import, since the
                    // API service probably imports this store for its token interceptor.
                    // Adjust the path to match your project.

                    const [deviceId, deviceName] = await Promise.all([
                        DeviceInfo.getUniqueId(),
                        DeviceInfo.getDeviceName(),
                    ]);

                    const response = await customerApiService.post('/users/guest/login', null, {
                        headers: { deviceId, deviceName },
                    });
                    console.log("guest login response*******", response);

                    const data = response?.data?.data;
                    return saveSession({ user: data?.userObj, token: data?.accessToken });
                })().finally(() => {
                    guestRequest = null;
                });
            }
            return guestRequest;
        },

        // Call before any request that needs a token (e.g. add to cart)
        ensureSession: async () => {
            const { token, user, refreshToken } = get();
            if (token) return { user, token, refreshToken };
            return get().startGuestSession();
        },

        // After OTP login. The signature is unchanged, so your verifyOtp screen needs no change here.
        login: async (token, user, refreshToken) => {
            await saveSession({ user, token, refreshToken });
        },

        // Logout: clear the account, then go straight back to a fresh guest session
        logout: async () => {
            await AsyncStorage.removeItem(await getTokenKey());
            set({ token: null, user: null, refreshToken: null, isGuest: false });
            try {
                await get().startGuestSession();
            } catch (error) {
                console.log('guest session after logout failed', error);
            }
        },

        // Used by the refresh-token flow
        setAccessToken: async (accessToken, user, refreshToken) => {
            await saveSession({ user, token: accessToken, refreshToken });
        },
    };
});