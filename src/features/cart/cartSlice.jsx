import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of { product, quantity }
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
      
      state.totalQuantity += 1;
      state.totalPrice += product.price;
    },
    removeFromCart(state, action) {
      const productId = action.payload;
      const existingItemIndex = state.items.findIndex(item => item.product.id === productId);
      
      if (existingItemIndex !== -1) {
        const existingItem = state.items[existingItemIndex];
        state.totalQuantity -= existingItem.quantity;
        state.totalPrice -= (existingItem.product.price * existingItem.quantity);
        state.items.splice(existingItemIndex, 1);
      }
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find(item => item.product.id === id);
      
      if (existingItem) {
        const quantityDiff = quantity - existingItem.quantity;
        existingItem.quantity = quantity;
        state.totalQuantity += quantityDiff;
        state.totalPrice += (existingItem.product.price * quantityDiff);
        
        if (existingItem.quantity <= 0) {
          // If quantity becomes 0, remove item
          state.items = state.items.filter(item => item.product.id !== id);
        }
      }
    },
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
