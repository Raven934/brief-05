import { createSlice } from '@reduxjs/toolkit';
import dbData from '../../db.json';

// Simple events slice - easy to understand
const eventsSlice = createSlice({
  name: 'events',
  initialState: {
    allEvents: dbData.events || [],
    myEvents: [], // Events user registered for
    registrations: JSON.parse(localStorage.getItem('userEventRegistrations') || '[]')
  },
  reducers: {
    // Register for an event
    registerForEvent: (state, action) => {
      const { eventId, userEmail } = action.payload;
      
      // Check if already registered
      const alreadyRegistered = state.registrations.some(
        reg => reg.eventId === eventId && reg.userEmail === userEmail
      );
      
      if (!alreadyRegistered) {
        // Add registration
        const newRegistration = {
          eventId,
          userEmail,
          registrationDate: new Date().toISOString()
        };
        
        state.registrations.push(newRegistration);
        
        // Save to browser storage
        localStorage.setItem('userEventRegistrations', JSON.stringify(state.registrations));
        
        // Update my events list
        eventsSlice.caseReducers.updateMyEvents(state, { payload: userEmail });
      }
    },
    
    unregisterFromEvent: (state, action) => {
      const { eventId, userEmail } = action.payload;
      
      state.registrations = state.registrations.filter(
        reg => !(reg.eventId === eventId && reg.userEmail === userEmail)
      );
      
      localStorage.setItem('userEventRegistrations', JSON.stringify(state.registrations));
      

      eventsSlice.caseReducers.updateMyEvents(state, { payload: userEmail });
    },
    
    updateMyEvents: (state, action) => {
      const userEmail = action.payload;
      
      const userRegistrations = state.registrations.filter(
        reg => reg.userEmail === userEmail
      );
      
      state.myEvents = state.allEvents.filter(event =>
        userRegistrations.some(reg => reg.eventId === event.id)
      );
    },
    
    addEvent: (state, action) => {
      const newEvent = {
        id: Date.now(), 
        ...action.payload
      };
      state.allEvents.unshift(newEvent); 
    },
    
    loadUserEvents: (state, action) => {
      const userEmail = action.payload;
      eventsSlice.caseReducers.updateMyEvents(state, { payload: userEmail });
    },
    
    clearUserData: (state) => {
      state.myEvents = [];
      state.registrations = [];
      localStorage.removeItem('userEventRegistrations');
    }
  }
});

export const { 
  registerForEvent, 
  unregisterFromEvent, 
  addEvent, 
  loadUserEvents, 
  clearUserData 
} = eventsSlice.actions;

export default eventsSlice.reducer;