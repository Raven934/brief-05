import { createSlice } from '@reduxjs/toolkit';
import dbData from '../../db.json';

// Simple forum slice - easy to understand
const forumSlice = createSlice({
  name: 'forum',
  initialState: {
    messages: [], // All forum messages
    myMessages: [], // Messages I posted
    savedMessages: JSON.parse(localStorage.getItem('forumMessages') || '[]')
  },
  reducers: {
    // Add a new message
    addMessage: (state, action) => {
      const newMessage = {
        id: Date.now(), // Simple ID
        timestamp: new Date().toISOString(),
        ...action.payload
      };
      
      // Add to list
      state.messages.unshift(newMessage); // Add to beginning
      state.savedMessages.unshift(newMessage);
      
      // Save to browser storage
      localStorage.setItem('forumMessages', JSON.stringify(state.savedMessages));
      
      // Update my messages if it's my message
      if (action.payload.userEmail) {
        forumSlice.caseReducers.updateMyMessages(state, { 
          payload: action.payload.userEmail 
        });
      }
    },
    
    // Load all messages
    loadMessages: (state) => {
      // Load from localStorage
      const saved = JSON.parse(localStorage.getItem('forumMessages') || '[]');
      state.messages = saved;
      state.savedMessages = saved;
    },
    
    // Update my messages list
    updateMyMessages: (state, action) => {
      const userEmail = action.payload;
      
      // Find messages I posted
      state.myMessages = state.messages.filter(
        message => message.userEmail === userEmail
      );
    },
    
    // Delete a message (only my own)
    deleteMessage: (state, action) => {
      const { messageId, userEmail } = action.payload;
      
      // Find the message
      const message = state.messages.find(msg => msg.id === messageId);
      
      // Only delete if it's my message
      if (message && message.userEmail === userEmail) {
        // Remove from all lists
        state.messages = state.messages.filter(msg => msg.id !== messageId);
        state.savedMessages = state.savedMessages.filter(msg => msg.id !== messageId);
        state.myMessages = state.myMessages.filter(msg => msg.id !== messageId);
        
        // Save to browser storage
        localStorage.setItem('forumMessages', JSON.stringify(state.savedMessages));
      }
    },
    
    // Load user messages when logging in
    loadUserMessages: (state, action) => {
      const userEmail = action.payload;
      forumSlice.caseReducers.updateMyMessages(state, { payload: userEmail });
    },
    
    // Clear user data when logging out
    clearUserData: (state) => {
      state.myMessages = [];
    },
    
    // Filter messages by search term
    searchMessages: (state, action) => {
      const searchTerm = action.payload.toLowerCase();
      
      if (!searchTerm) {
        // If no search term, show all messages
        state.messages = [...state.savedMessages];
      } else {
        // Filter messages that contain the search term
        state.messages = state.savedMessages.filter(message =>
          message.text?.toLowerCase().includes(searchTerm) ||
          message.userName?.toLowerCase().includes(searchTerm)
        );
      }
    }
  }
});

export const { 
  addMessage, 
  loadMessages, 
  deleteMessage, 
  loadUserMessages, 
  clearUserData,
  searchMessages 
} = forumSlice.actions;

export default forumSlice.reducer;