import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalCount: 0,
  totalPrice: 0,
  isLoaded: false,
  guestItems: []
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart(state, action) {
      state.items = action.payload.items;
      state.totalCount = action.payload.totalCount;
      state.totalPrice = action.payload.totalPrice;
      state.isLoaded = true;
      state.guestItems = action.payload.guestItems;
    },
    clearCart(state) {
      return initialState;
    }
  }
});

export const { setCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
