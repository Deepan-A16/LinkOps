import React from 'react';
import ReactDOM from 'react-dom/client';
import KnowledgeSearch from './KnowledgeSearch';
import Layout from './Layout';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Layout activePage="knowledge-search">
      <KnowledgeSearch />
    </Layout>
  </React.StrictMode>,
);
