import { configureStore } from '@reduxjs/toolkit';
import { collectionSlice } from './features/collectionSlice';
import { searchSlice } from './features/searchSlice';

const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  if (action.type?.startsWith('collection/')) {
    const currentCollection = store.getState().collection.items;
    localStorage.setItem('media_collection', JSON.stringify(currentCollection));
  }
  return result;
};

export const store = configureStore({
  reducer: {
    search: searchSlice.reducer,
    collection: collectionSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(localStorageMiddleware);
  },
});
