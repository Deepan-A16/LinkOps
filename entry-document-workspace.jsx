import React from 'react';
import ReactDOM from 'react-dom/client';
import DocumentWorkspace from './DocumentWorkspace';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="document-workspace">
      <DocumentWorkspace />
    </Layout>
  </React.StrictMode>,
);
