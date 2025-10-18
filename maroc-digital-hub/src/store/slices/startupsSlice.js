import { createSlice } from '@reduxjs/toolkit';
import dbData from '../../db.json';

const startupsSlice = createSlice({
  name: 'startups',
  initialState: {
    allStartups: dbData.startups || [],
    displayedStartups: dbData.startups || [],
    selectedSector: null,
    searchText: ''
  },
  reducers: {
    // Filter by sector
    filterBySector: (state, action) => {
      const sector = action.payload;
      state.selectedSector = sector;
      
      // If no sector or "All sectors", show all
      if (!sector || sector === 'Tous les secteurs') {
        state.displayedStartups = state.allStartups;
      } else {
        // Show only startups from selected sector
        state.displayedStartups = state.allStartups.filter(
          startup => startup.sector === sector
        );
      }
      
      // Apply search if there's search text
      if (state.searchText) {
        startupsSlice.caseReducers.applySearch(state);
      }
    },
    
    // Search startups
    searchStartups: (state, action) => {
      const searchText = action.payload.toLowerCase();
      state.searchText = searchText;
      
      let startups = state.allStartups;
      
      // Apply sector filter first if selected
      if (state.selectedSector && state.selectedSector !== 'Tous les secteurs') {
        startups = startups.filter(startup => startup.sector === state.selectedSector);
      }
      
      // Apply search filter
      if (searchText) {
        startups = startups.filter(startup =>
          startup.name.toLowerCase().includes(searchText) ||
          startup.description.toLowerCase().includes(searchText) ||
          startup.sector.toLowerCase().includes(searchText)
        );
      }
      
      state.displayedStartups = startups;
    },
    
    // Helper function to apply search
    applySearch: (state) => {
      if (state.searchText) {
        const searchText = state.searchText.toLowerCase();
        state.displayedStartups = state.displayedStartups.filter(startup =>
          startup.name.toLowerCase().includes(searchText) ||
          startup.description.toLowerCase().includes(searchText) ||
          startup.sector.toLowerCase().includes(searchText)
        );
      }
    },
    
    // Add new startup
    addStartup: (state, action) => {
      const newStartup = {
        id: Date.now().toString(), // Simple ID
        ...action.payload
      };
      state.allStartups.unshift(newStartup); // Add to beginning
      
      // Refresh displayed startups
      startupsSlice.caseReducers.filterBySector(state, { payload: state.selectedSector });
    },
    
    // Clear all filters
    clearFilters: (state) => {
      state.selectedSector = null;
      state.searchText = '';
      state.displayedStartups = state.allStartups;
    }
  }
});

export const { 
  filterBySector, 
  searchStartups, 
  addStartup, 
  clearFilters 
} = startupsSlice.actions;

export default startupsSlice.reducer;