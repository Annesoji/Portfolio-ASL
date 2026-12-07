import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → chemins relatifs, fonctionne tel quel sur GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react()],
  // Serveur local sur 127.0.0.1 : Safari s'y connecte, alors qu'il échoue quand Vite n'écoute que l'IPv6 (::1).
  // Reste limité à cet ordinateur, rien n'est ouvert sur le réseau.
  server: { host: '127.0.0.1' },
});
