import React from 'react';
    import ReactDOM from 'react-dom/client';
    // Import your main component (App) from its new location
    import App from './smartfarmingapp.jsx';
    import './index.css';

    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );