import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { addToCartThunk } from '../store/cartThunk';
import { useAuthStore } from '../store/useAuthStore';
import Toast from 'react-native-toast-message';
import { formatUnit } from '../utils/format';

// Behaviour unchanged: guests are sent to Login, signed-in users go through
// addToCartThunk exactly as before. Only the toast copy is clearer.
export const useAddToCart = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const user = useAuthStore(state => state.user);

  const handleAddToCart = async (item, count, isLiveCutting, loginBackScreen) => {
    console.log("user*******",user);
    
    if (!user) {
      //  await dispatch(
      //   addToCartThunk({ item, user, count, isLiveCutting }),
      // ).unwrap();
      navigation.navigate('Login', { loginBackScreen });
      return;
    }

    try {
      await dispatch(
        addToCartThunk({ item, user, count, isLiveCutting }),
      ).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Added to cart',
        text2: `${count} ${formatUnit(item?.unit)} ${item?.name ?? ''}`.trim(),
      });
    } catch (err) {
      console.log('addToCart error', err);
      Toast.show({
        type: 'error',
        text1: "Couldn't add to cart",
        text2: typeof err === 'string' && err ? err : 'Please try again.',
      });
    }
  };

  return { handleAddToCart };
};
