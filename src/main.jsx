import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import App from './App';
import './styles.css';
import './responsive.css';

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <BlogProvider>
                <App />
            </BlogProvider>
        </BrowserRouter>
    </React.StrictMode>);
