// Simple helper functions for beginners
export const isUserLoggedIn = () => {
  return localStorage.getItem('userEmail') !== null;
};

export const getUserEmail = () => {
  return localStorage.getItem('userEmail');
};

export const getRegisteredEvents = () => {
  const events = localStorage.getItem('registeredEvents');
  return events ? JSON.parse(events) : [];
};

export const addRegisteredEvent = (eventId) => {
  const registeredEvents = getRegisteredEvents();
  if (!registeredEvents.includes(eventId)) {
    registeredEvents.push(eventId);
    localStorage.setItem('registeredEvents', JSON.stringify(registeredEvents));
  }
};

export const isEventRegistered = (eventId) => {
  const registeredEvents = getRegisteredEvents();
  return registeredEvents.includes(eventId);
};