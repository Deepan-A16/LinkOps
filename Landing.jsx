import React, { useEffect } from 'react';
import { Shield, FileText, Search, Bot, Activity, CheckCircle, ArrowRight } from 'lucide-react';
import './index.css';

export default function Landing() {

  useEffect(() => {
    // Always wipe session on landing — forces fresh login every site open
    sessionStorage.clear();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'system-ui, -apple-system, sans-serif', paddingBottom: '4rem' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit' }}>
          <img src="/logo.png" alt="LinkOps" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
          <span style={{ fontWeight: '700', fontSize: '1.2rem', letterSpacing: '0.5px' }}>LinkOps</span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <a href="/login.html" style={{ color: '#d1d5db', textDecoration: 'none', fontWeight: '600', fontSize: '0.95rem', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = '#d1d5db'}>
            Login
          </a>
          <a href="/signup.html" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: '#000', border: '1px solid var(--primary)', padding: '0.5rem 1.2rem', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', fontSize: '0.95rem', transition: 'all 0.2s', boxShadow: '0 0 10px rgba(0, 240, 255, 0.2)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-1px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            Sign Up <ArrowRight size={16} />
          </a>
        </div>
      </div>
      {/* Hero Section */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '6rem 2rem 4rem 2rem', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <img src="/logo.png" alt="LinkOps Logo" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 40px rgba(0, 240, 255, 0.25)', border: '2px solid rgba(0, 240, 255, 0.15)' }} />
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-1px', marginBottom: '1.5rem', lineHeight: '1.2' }}>
          Operational Intelligence for <br/> Modern Industries
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#9ca3af', maxWidth: '800px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}>
          LinkOps is an AI-powered Industrial Knowledge Intelligence Platform that transforms standard operating procedures (SOPs), maintenance manuals, inspection reports, and telemetry into actionable insights. It enables engineering teams to quickly access critical information, monitor operational health, and ensure compliance through intelligent search and AI-assisted decision-making.
        </p>
      </div>

      {/* About Section */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', textAlign: 'center' }}>About LinkOps</h2>
        <div style={{ background: 'rgba(20, 20, 20, 0.6)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '1rem' }}>What is LinkOps?</h3>
          <p style={{ color: '#d1d5db', lineHeight: '1.7', fontSize: '1.05rem', margin: 0 }}>
            LinkOps centralizes industrial knowledge into a single intelligent platform. Instead of manually searching through lengthy documents or disconnected systems, engineers can upload technical documents, perform semantic searches, interact with an AI Copilot, monitor equipment telemetry, and automatically validate operational data against safety and compliance rules.
          </p>
        </div>
      </div>

      {/* Capabilities Section */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', textAlign: 'center' }}>Key Capabilities</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2rem' }}>
            <FileText size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Intelligent Document Management</h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '0.95rem' }}>Securely upload SOPs, manuals, inspection reports, and operational documents. LinkOps automatically processes and indexes content for instant retrieval.</p>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2rem' }}>
            <Search size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>AI Knowledge Search</h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '0.95rem' }}>Perform semantic searches that understand the meaning of queries instead of relying only on exact keywords, helping teams locate critical information faster.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2rem' }}>
            <Bot size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>AI Copilot</h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '0.95rem' }}>Ask technical questions in natural language and receive context-aware answers generated exclusively from approved industrial documentation.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2rem' }}>
            <Activity size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Telemetry Monitoring</h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '0.95rem' }}>Track live equipment parameters such as temperature, pressure, and vibration to maintain operational awareness and detect abnormal conditions.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2rem', gridColumn: '1 / -1' }}>
            <CheckCircle size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Automated Compliance</h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '0.95rem' }}>Continuously compare telemetry readings with predefined SOP and safety rules to identify violations, generate compliance reports, and support proactive decision-making.</p>
          </div>
        </div>
      </div>

      {/* Why LinkOps */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', textAlign: 'center' }}>Why LinkOps?</h2>
        <div style={{ background: 'rgba(0, 240, 255, 0.05)', border: '1px solid rgba(0, 240, 255, 0.2)', borderRadius: '12px', padding: '2.5rem' }}>
          <p style={{ color: '#d1d5db', lineHeight: '1.7', fontSize: '1.05rem', margin: 0, textAlign: 'center' }}>
            Modern industrial environments generate large volumes of operational documents and sensor data. Finding the right information during maintenance or emergency situations is often slow and error-prone. LinkOps combines Artificial Intelligence, semantic search, telemetry analytics, and compliance automation into a unified platform that improves operational efficiency, enhances safety, and reduces downtime.
          </p>
        </div>
      </div>

      {/* Judge Demo Flow */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', textAlign: 'center' }}>Judge Demo Flow</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { num: 1, title: 'Upload SOP', desc: 'Import the Turbine A-101 Safety SOP into the platform.' },
            { num: 2, title: 'AI Processing', desc: 'LinkOps extracts knowledge, generates embeddings, and builds a searchable knowledge base.' },
            { num: 3, title: 'Semantic Search', desc: 'Search for operational procedures or safety limits using natural language.' },
            { num: 4, title: 'AI Copilot', desc: 'Ask questions such as "What is the maximum safe pressure for Turbine A-101?" and receive answers grounded in the uploaded SOP.' },
            { num: 5, title: 'Telemetry Monitoring', desc: 'View real-time asset readings for temperature, pressure, and vibration.' },
            { num: 6, title: 'Compliance Check', desc: 'Submit telemetry data and automatically verify whether operations comply with established safety rules.' }
          ].map((step) => (
            <div key={step.num} style={{ display: 'flex', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ flexShrink: 0, width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                {step.num}
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fff' }}>{step.title}</h3>
                <p style={{ color: '#9ca3af', margin: 0, lineHeight: '1.5' }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Vision */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1.5rem' }}>Platform Vision</h2>
        <p style={{ color: '#d1d5db', lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Empowering industrial teams with AI-driven knowledge management, intelligent search, real-time monitoring, and automated compliance to enable safer, faster, and more informed operational decisions.
        </p>
        
        <a href="/login.html" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'var(--primary)', color: '#000', padding: '1rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(0, 240, 255, 0.4)' }}>
          Get Started <ArrowRight size={20} />
        </a>
      </div>

    </div>
  );
}
