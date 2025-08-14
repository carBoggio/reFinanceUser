// Polyfills for stellar-wallets-kit compatibility
import { Buffer } from 'buffer';

// Make Buffer available globally
window.Buffer = Buffer;

// Polyfill for global object
if (typeof global === 'undefined') {
  window.global = window;
}

// Polyfill for process object
if (typeof process === 'undefined') {
  window.process = { env: {} };
}

// Polyfill for crypto.getRandomValues if not available
if (typeof crypto !== 'undefined' && !crypto.getRandomValues) {
  crypto.getRandomValues = function(arr) {
    for (let i = 0; i < arr.length; i++) {
      arr[i] = Math.floor(Math.random() * 256);
    }
    return arr;
  };
} 