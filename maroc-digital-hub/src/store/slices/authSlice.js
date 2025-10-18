import { createSlice } from '@reduxjs/toolkit';

// Simple auth slice - easy to understand
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: false,
    user: null,
    userRole: 'visitor' // visitor, startup, investor, admin
  },
  reducers: {
    // User logs in
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload.user;
      state.userRole = action.payload.role;
      
      // Save to browser storage
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', action.payload.user.email);
      localStorage.setItem('userRole', action.payload.role);
    },
    
    // User logs out
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.userRole = 'visitor';
      
      // Clear browser storage
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userRole');
    },
    
    // Load user from storage when app starts
    loadUserFromStorage: (state) => {
      const isAuth = localStorage.getItem('isAuthenticated') === 'true';
      const email = localStorage.getItem('userEmail');
      const role = localStorage.getItem('userRole') || 'visitor';
      
      if (isAuth && email) {
        state.isLoggedIn = true;
        state.user = { email };
        state.userRole = role;
      }
    }
  }
});

export const { login, logout, loadUserFromStorage } = authSlice.actions;
export default authSlice.reducer;