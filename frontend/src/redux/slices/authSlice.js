import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  hasConfigKey: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.hasConfigKey = action.payload.user.has_config_key;
      state.error = null;
      state.loading = false;
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.hasConfigKey = false;
      localStorage.removeItem('token');
    },
    setConfigKey: (state) => {
      state.hasConfigKey = true;
      if (state.user) {
        state.user.has_config_key = true;
      }
    },
  },
});

export const { setLoading, setError, loginSuccess, logout, setConfigKey } = authSlice.actions;
export default authSlice.reducer;