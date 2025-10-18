// Simple Redux hooks - easy to use!

import { useSelector, useDispatch } from 'react-redux';

// Hook to get data from Redux store
export const useAppSelector = useSelector;

// Hook to send actions to Redux store
export const useAppDispatch = () => useDispatch();

/* How to use these hooks in your components:

1. Import what you need:
   import { useAppSelector, useAppDispatch } from '../store/hooks';
   import { login, logout } from '../store/slices/authSlice';

2. Get data from store:
   const user = useAppSelector(state => state.auth.user);
   const startups = useAppSelector(state => state.startups.filteredStartups);

3. Send actions to store:
   const dispatch = useAppDispatch();
   dispatch(login({ email: 'user@email.com', name: 'User Name' }));

*/