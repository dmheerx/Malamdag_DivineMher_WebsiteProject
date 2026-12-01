import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/home.css';
import './styles/food-card.css';
import './styles/food-modal.css';
import './styles/footer.css';
import './styles/about.css';
import './styles/contact-form.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);