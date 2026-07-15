import { createSlice } from '@reduxjs/toolkit';

const loadInitialState = () => {
  try {
    const serialized = localStorage.getItem('media_collection');
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    console.error('failed to load initial state', err);
    return [];
  }
};

export const collectionSlice = createSlice({
  name: 'collection',
  initialState: { items: loadInitialState() },
  reducers: {
    addToCollection: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) state.items.unshift(action.payload);
    },
    removeFromCollection: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
    clearCollection: (state) => {
      state.items = [];
    },
  },
});

export const { addToCollection, removeFromCollection, clearCollection } =
  collectionSlice.actions;

export default collectionSlice.reducer;
