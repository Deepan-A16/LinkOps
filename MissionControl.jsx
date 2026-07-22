import React, { useEffect, useRef, useState } from 'react';
import { Shield, FileText, Search, Bot, Activity, ArrowRight, CheckCircle, Zap, Database, Lock, ChevronRight } from 'lucide-react';

// ── Scroll-reveal hook ─────────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ── Animated counter ───────────────────────────────────────────────────────────
function Counter({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  const [ref, visible] = useScrollReveal();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(to / 40);
    const t = setInterval(() => {
      start += step;
      if (start >= to) { setVal(to); clearInterval(t); } else setVal(start);
    }, 30);
    return () => clearInterval(t);
  }, [visible, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

// ── Reveal wrapper ─────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, style = {} }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      ...style
    }}>
      {children}
    </div>
  );
}

// ── Module card ────────────────────────────────────────────────────────────────
function ModuleCard({ icon: Icon, title, desc, href, color, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delay={delay}>
      <a href={href} style={{ textDecoration: 'none' }}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div style={{
          background: hovered ? `${color}0d` : 'rgba(255,255,255,0.02)',
          border: `1px solid ${hovered ? color + '40' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: '14px', padding: '1.5rem',
          transition: 'all 0.3s ease',
          transform: hovered ? 'translateY(-4px)' : 'none',
          boxShadow: hovered ? `0 12px 40px ${color}18` : 'none',
          cursor: 'pointer', height: '100%',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: '10px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Icon size={22} color={color} />
          </div>
          <div style={{ fontWeight: '700', fontSize: '1rem', color: '#f1f5f9', marginBottom: '0.4rem' }}>{title}</div>
          <div style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.6', marginBottom: '1rem' }}>{desc}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color, fontWeight: '600' }}>
            Open <ChevronRight size={14} />
          </div>
        </div>
      </a>
    </Reveal>
  );
}

// ── Step card ──────────────────────────────────────────────────────────────────
function StepCard({ num, title, desc, color, delay }) {
  return (
    <Reveal delay={delay}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.25rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}>
        <div style={{ minWidth: 36, height: 36, borderRadius: '50%', background: color, color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1rem', flexShrink: 0 }}>{num}</div>
        <div>
          <div style={{ fontWeight: '600', color: '#f1f5f9', marginBottom: '0.3rem' }}>{title}</div>
          <div style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.5' }}>{desc}</div>
        </div>
      </div>
    </Reveal>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function MissionControl() {
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  const stats = [
    { label: 'Documents Indexed', value: null, color: 'var(--primary)' },
    { label: 'Entities Extracted', value: null, color: 'var(--success)' },
    { label: 'AI Queries Resolved', value: null, color: '#ffb800' },
    { label: 'Compliance Score', value: 82, suffix: '%', color: '#7000ff' },
  ];

  const modules = [
    { icon: FileText, title: 'Document Workspace', desc: 'Upload and ingest SOPs, manuals, inspection reports, P&IDs and any industrial document.', href: '/document-workspace.html', color: '#00f0ff' },
    { icon: Search, title: 'Knowledge Search', desc: 'Ask questions about your documents in natural language. Get AI-powered, context-aware answers.', href: '/knowledge-search.html', color: '#7000ff' },
    { icon: Activity, title: 'Document Intelligence', desc: 'AI-generated breakdown of every uploaded file — structure, themes, risk flags and extracted entities.', href: '/telemetry-monitor.html', color: '#00ff88' },
  ];

  const steps = [
    { num: 1, title: 'Upload Documents', desc: 'Import SOPs, maintenance manuals, inspection reports, or any industrial file into the secure workspace.', color: 'var(--primary)' },
    { num: 2, title: 'AI Processing', desc: 'LinkOps extracts entities, classifies themes, and builds a searchable knowledge base from your content.', color: '#7000ff' },
    { num: 3, title: 'Semantic Search', desc: 'Search your knowledge base using plain English — find procedures, specs, or risk items instantly.', color: 'var(--success)' },
    { num: 4, title: 'Document Intelligence', desc: 'Click any document to get a full AI-generated deep dive: summary, contacts, risk ratings, and insights.', color: '#ffb800' },
  ];

  return (
    <div className="page-container" style={{ paddingBottom: '4rem' }}>

      {/* ── Hero Greeting ── */}
      <Reveal>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase' }}>System Operational</span>
          </div>
          <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>
            Welcome back{user.full_name ? `, ${user.full_name.split(' ')[0]}` : ''} 👋
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1rem', maxWidth: '620px', lineHeight: '1.6' }}>
            LinkOps Industrial Intelligence OS is live. Upload documents, ask AI questions, and extract insights from your operational knowledge base.
          </p>
        </div>
      </Reveal>

      {/* ── Stats Bar ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 80}>
            <div className="glass-panel" style={{ padding: '1.25rem', borderTop: `2px solid ${s.color}40` }}>
              <div style={{ fontSize: '0.68rem', color: '#6b7280', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{s.label}</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: s.color, lineHeight: 1 }}>
                {s.value === null ? '—' : <Counter to={s.value} suffix={s.suffix || ''} />}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* ── About LinkOps ── */}
      <Reveal>
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '3px solid var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Shield size={22} color="var(--primary)" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#f1f5f9', margin: 0 }}>What is LinkOps?</h2>
          </div>
          <p style={{ color: '#94a3b8', lineHeight: '1.75', fontSize: '0.95rem', margin: 0 }}>
            <strong style={{ color: '#f1f5f9' }}>LinkOps</strong> is an AI-powered Industrial Knowledge Intelligence Platform that transforms standard operating procedures, maintenance manuals, inspection reports, and telemetry data into actionable insights. It enables engineering teams to quickly access critical information, monitor operational health, and ensure compliance — through intelligent search and AI-assisted decision-making.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.25rem' }}>
            {['OSHA 1910.119', 'ISO 9001', 'ISO 14001', 'AI-Powered', 'Real-time', 'Gemini AI'].map((tag, i) => (
              <span key={i} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '20px', background: 'rgba(0,240,255,0.08)', color: 'var(--primary)', border: '1px solid rgba(0,240,255,0.2)', fontWeight: '600' }}>{tag}</span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── Modules Grid ── */}
      <Reveal>
        <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '1rem', letterSpacing: '0.3px' }}>Platform Modules</h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
        {modules.map((m, i) => <ModuleCard key={i} {...m} delay={i * 100} />)}
      </div>

      {/* ── How It Works ── */}
      <Reveal>
        <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '1rem' }}>How It Works</h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '2.5rem' }}>
        {steps.map((s, i) => <StepCard key={i} {...s} delay={i * 90} />)}
      </div>

      {/* ── CTA ── */}
      <Reveal>
        <div style={{ background: 'linear-gradient(135deg, rgba(0,240,255,0.07), rgba(112,0,255,0.07))', border: '1px solid rgba(0,240,255,0.15)', borderRadius: '14px', padding: '2.5rem', textAlign: 'center' }}>
          <Zap size={32} color="var(--primary)" style={{ marginBottom: '1rem', display: 'block', margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '0.5rem' }}>Ready to start?</h3>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.92rem' }}>Upload your first industrial document and let the AI do the rest.</p>
          <a href="/document-workspace.html" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: '#000', padding: '0.85rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', boxShadow: '0 4px 20px rgba(0,240,255,0.35)', transition: 'all 0.2s' }}>
            Go to Document Workspace <ArrowRight size={18} />
          </a>
        </div>
      </Reveal>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
}
