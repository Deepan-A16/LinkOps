import React from 'react';
import ReactDOM from 'react-dom/client';
import SettingsPage from './Settings';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="settings">
      <SettingsPage />
    </Layout>
  </React.StrictMode>,
);
