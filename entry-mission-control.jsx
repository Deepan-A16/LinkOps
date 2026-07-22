import React from 'react';
import ReactDOM from 'react-dom/client';
import MissionControl from './MissionControl';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="mission-control">
      <MissionControl />
    </Layout>
  </React.StrictMode>,
);
