import { configureStore } from '@reduxjs/toolkit';

// Import all our slices
import authSlice from './slices/authSlice';
import startupsSlice from './slices/startupsSlice';
import eventsSlice from './slices/eventsSlice';
import forumSlice from './slices/forumSlice';

// Create the store - this is where all our app data lives
const store = configureStore({
  reducer: {
    auth: authSlice,        // User login/logout
    startups: startupsSlice, // Startup data and filters
    events: eventsSlice,     // Events and registrations
    forum: forumSlice        // Forum messages
  }
});

export default store;