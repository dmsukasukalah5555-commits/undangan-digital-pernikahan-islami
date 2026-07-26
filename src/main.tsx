// Ensure window.fetch is writable to avoid "TypeError: Cannot set property fetch of #<Window> which has only a getter"
if (typeof window !== 'undefined') {
  try {
    const nativeFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : undefined;
    let _storedFetch = nativeFetch;
    const proto = typeof Window !== 'undefined' && Window.prototype ? Window.prototype : (Object.getPrototypeOf ? Object.getPrototypeOf(window) : null);
    if (proto) {
      try { delete (proto as { fetch?: unknown }).fetch; } catch (e) {}
      try {
        Object.defineProperty(proto, 'fetch', {
          get() { return _storedFetch; },
          set(fn) { _storedFetch = fn; },
          configurable: true,
          enumerable: true
        });
      } catch (e) {}
    }
    try { delete (window as { fetch?: unknown }).fetch; } catch (e) {}
    try {
      Object.defineProperty(window, 'fetch', {
        get() { return _storedFetch; },
        set(fn) { _storedFetch = fn; },
        configurable: true,
        enumerable: true
      });
    } catch (e) {}
  } catch (e) {
    // Ignore error
  }
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

