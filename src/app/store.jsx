import { configureStore } from '@reduxjs/toolkit';
import inventoryReducer from '../features/inventory/inventorySlice';
import cartReducer from '../features/cart/cartSlice';

// Custom Middleware: Logs every dispatched action and the resulting state
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`Action: ${action.type}`);
  console.log('Dispatching action:', action);
  
  // Pass the action to the next middleware or reducer
  const result = next(action);
  
  console.log('Next state:', store.getState());
  console.groupEnd();
  
  return result;
};

export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(loggerMiddleware),
});
