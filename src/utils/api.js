cat > src/utils/api.js <<EOF
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY;

// Public API instance
export const publicApi = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Admin API instance (Auto-attaches key)
export const adminApi = axios.create({
  baseURL: API_URL,
  headers: { 
    'Content-Type': 'application/json',
    'x-admin-key': ADMIN_KEY 
  }
});
EOF