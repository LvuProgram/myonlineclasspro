import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './utils/zohoChat.js';

// Ensure Turnstile script is loaded
const loadTurnstileScript = () => {
  if (window.turnstile) {
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
  script.async = true;
  script.defer = true;
  script.onload = () => {
    // Script loaded successfully
  };
  script.onerror = () => {
    // Script load failed
  };
  document.head.appendChild(script);
};

// Load Turnstile immediately
loadTurnstileScript();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
