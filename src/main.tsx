import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Polices hébergées avec le site (aucune requête vers Google) : Gloock pour les grands titres, Outfit pour le reste
import '@fontsource/gloock/latin-400.css';
import '@fontsource/outfit/latin-300.css';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
