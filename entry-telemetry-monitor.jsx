import React from 'react';
import ReactDOM from 'react-dom/client';
import TelemetryMonitor from './TelemetryMonitor';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="telemetry-monitor">
      <TelemetryMonitor />
    </Layout>
  </React.StrictMode>,
);
