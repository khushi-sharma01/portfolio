import React from 'react';
import {createRoot} from 'react-dom/client';
import Adventure from './Adventure.jsx';
import './style.css';
import './adventure.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><Adventure/></React.StrictMode>);
