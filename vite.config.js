import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    Plugin: [react()],
    base: process.env.VITE_BASE_PATH || "/Hotel-Booking-App/",

});