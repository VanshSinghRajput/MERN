import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import axios from 'axios';
// if token in localStorage, set default Authorization header
const token = localStorage.getItem('mp_token');
if (token) axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
const root = createRoot(document.getElementById('root'));
root.render(<App />);
