import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  item: [],
  tempitem: [],
  totalprice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const existingItem = state.item.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.item.push({ ...action.payload, quantity: 1 });
      }

      state.tempitem = [...state.item];
      state.totalprice = state.item.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    removeFromCart(state, action) {
      state.item = state.item.filter((item) => item.id !== action.payload);
      state.tempitem = [...state.item];
      state.totalprice = state.item.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    // ✅ NEW: update quantity and recalculate total
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const existingItem = state.item.find((item) => item.id === id);

      if (existingItem && quantity > 0) {
        existingItem.quantity = quantity;
      }

      state.tempitem = [...state.item];
      state.totalprice = state.item.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
