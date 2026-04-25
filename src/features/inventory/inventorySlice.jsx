import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Initial static data for simulation
const popcornProducts = [
  { id: '1', name: 'Delicia de Caramelo', description: 'Palomitas cubiertas de rico caramelo y mantequilla para los golosos.', price: 5.99, imageEmoji: '🍯🍿' },
  { id: '2', name: 'Clásicas de Cine', description: 'Extra de mantequilla, extra de sal. La experiencia clásica del cine.', price: 4.50, imageEmoji: '🧈🍿' },
  { id: '3', name: 'Cheddar y Jalapeño Picante', description: 'Auténtico queso cheddar con un toque picante de jalapeño.', price: 6.50, imageEmoji: '🌶️🧀' },
  { id: '4', name: 'Trufa y Parmesano', description: 'Palomitas gourmet con aceite de trufa y parmesano.', price: 8.99, imageEmoji: '🍄🧀' },
  { id: '5', name: 'Chocolate Negro y Sal Marina', description: 'Bañadas en chocolate negro con una pizca de sal marina.', price: 7.50, imageEmoji: '🍫🧂' },
  { id: '6', name: 'Mezcla Dulce y Salada', description: 'El equilibrio perfecto entre lo dulce y lo salado.', price: 5.00, imageEmoji: '🎪🍿' },
];

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    // Action to simulate starting a fetch
    fetchInventoryStart(state) {
      state.status = 'loading';
    },
    // Action to simulate successful fetch
    fetchInventorySuccess(state, action) {
      state.status = 'succeeded';
      state.items = action.payload;
    },
    // Action to simulate failed fetch
    fetchInventoryFailure(state, action) {
      state.status = 'failed';
      state.error = action.payload;
    }
  },
});

export const { fetchInventoryStart, fetchInventorySuccess, fetchInventoryFailure } = inventorySlice.actions;

// Thunk-like function (simulated async fetch) to be dispatched in useEffect
export const fetchInventory = () => (dispatch) => {
  dispatch(fetchInventoryStart());
  setTimeout(() => {
    // Simulate successful API response
    dispatch(fetchInventorySuccess(popcornProducts));
  }, 1000);
};

export default inventorySlice.reducer;
