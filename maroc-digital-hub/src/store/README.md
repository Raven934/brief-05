# How to Use Redux in This Project 🚀

## What is Redux?
Redux is like a big box where we store all our app's data. Instead of passing data between components, we put it in this box and any component can access it.

## Files Explanation

### 📁 `store/slices/`
These files contain our data and functions to change that data:

- **`authSlice.js`** - User login/logout
- **`startupsSlice.js`** - Startup data and filtering
- **`eventsSlice.js`** - Events and registrations  
- **`forumSlice.js`** - Forum messages

### 📁 `store/`
- **`index.js`** - Combines all slices into one store
- **`hooks.js`** - Easy functions to use Redux in components

## How to Use in Components

### 1. Import what you need
```jsx
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { login, logout } from '../store/slices/authSlice';
```

### 2. Get data from Redux
```jsx
function MyComponent() {
  // Get user info
  const user = useAppSelector(state => state.auth.user);
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);
  
  // Get startups
  const startups = useAppSelector(state => state.startups.filteredStartups);
}
```

### 3. Change data in Redux
```jsx
function MyComponent() {
  const dispatch = useAppDispatch();
  
  // Login user
  const handleLogin = () => {
    dispatch(login({
      email: 'user@email.com',
      name: 'User Name'
    }));
  };
  
  // Filter startups
  const handleFilter = () => {
    dispatch(filterBySector('Technology'));
  };
}
```

## Example: Login Component
```jsx
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { login } from '../store/slices/authSlice';

function LoginComponent() {
  const [email, setEmail] = useState('');
  const dispatch = useAppDispatch();
  
  // Get login status from Redux
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);
  const user = useAppSelector(state => state.auth.user);
  
  const handleLogin = () => {
    // Send login data to Redux
    dispatch(login({
      email: email,
      name: 'User Name'
    }));
  };
  
  if (isLoggedIn) {
    return <div>Welcome {user.name}!</div>;
  }
  
  return (
    <div>
      <input 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
```

## Tips
- Always use `useAppSelector` to GET data
- Always use `useAppDispatch` to CHANGE data
- Look at the slice files to see what actions are available
- Redux automatically saves data and updates all components!