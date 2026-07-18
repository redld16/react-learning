import { createSlice } from '@reduxjs/toolkit';

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    activeTab: 'photos',
    results: [],
    loading: false,
    error: '',
    page: 1,
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.query = action.payload;
      state.page = 1;
      state.results = [];
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
      state.page = 1;
      state.results = [];
    },
    incrementPage: (state) => {
      state.page += 1;
    },
    setResults: (state, action) => {
      state.results = action.payload;
      state.loading = false;
    },
    appendResults: (state, action) => {
      state.results = [...state.results, ...action.payload];
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearResults: (state) => {
      state.results = [];
      state.loading = false;
      state.error = null;
      state.page = 1;
    },
  },
});

export const {
  setSearchQuery,
  setActiveTab,
  setResults,
  appendResults,
  incrementPage,
  setLoading,
  setError,
  clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;
