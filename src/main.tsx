import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import App from './App';
import './style.css';
const root=document.getElementById('root')!;
const lang=location.pathname.startsWith('/en/')||location.pathname==='/en'?'en':'fa';
const app=<React.StrictMode><App lang={lang}/></React.StrictMode>;
if(root.hasChildNodes())hydrateRoot(root,app);else createRoot(root).render(app);
