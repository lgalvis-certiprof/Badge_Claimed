import { updateLastActive, isSessionExpired, logout } from './auth';

let inactivityTimer: NodeJS.Timeout | null = null;
let onExpired: (() => void) | null = null;

const INACTIVITY_TIMEOUT = 5 * 60 * 1000; // 5 minutes

const resetTimer = () => {
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
  }
  
  updateLastActive();
  
  inactivityTimer = setTimeout(() => {
    if (isSessionExpired() && onExpired) {
      logout();
      onExpired();
    }
  }, INACTIVITY_TIMEOUT);
};

const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];

export const startInactivityTimer = (onExpiredCallback: () => void) => {
  onExpired = onExpiredCallback;
  
  events.forEach(event => {
    document.addEventListener(event, resetTimer, true);
  });
  
  resetTimer();
};

export const stopInactivityTimer = () => {
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
    inactivityTimer = null;
  }
  
  events.forEach(event => {
    document.removeEventListener(event, resetTimer, true);
  });
  
  onExpired = null;
};