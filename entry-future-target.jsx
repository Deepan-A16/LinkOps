import React from 'react';
import ReactDOM from 'react-dom/client';
import FutureTarget from './FutureTarget';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="future-target">
      <FutureTarget />
    </Layout>
  </React.StrictMode>,
);
