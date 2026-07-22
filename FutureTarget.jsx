import React, { useState } from 'react';
import {
  KeyRound,
  Send,
  Cpu,
  Zap,
  CreditCard,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Sliders,
  Plus,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Lock,
  Mail,
  Copy,
  Terminal,
  Check,
  Layers,
  Compass,
  TrendingUp,
  SlidersHorizontal,
  Bell,
  ExternalLink,
  ShieldAlert,
  SlidersVertical
} from 'lucide-react';

const FutureTarget = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Password / Security State
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState(null);

  // Email Forwarding State
  const [forwardEmail, setForwardEmail] = useState('ops-alerts@linkops.industrial.io');
  const [forwardEnabled, setForwardEnabled] = useState(true);
  const [forwardEvents, setForwardEvents] = useState({
    telemetryAlerts: true,
    documentUploads: true,
    securityLogs: true,
    aiWeeklyDigest: false
  });
  const [forwardSaved, setForwardSaved] = useState(false);

  // AI Modulation State
  const [temperature, setTemperature] = useState(0.4);
  const [topP, setTopP] = useState(0.85);
  const [selectedPersona, setSelectedPersona] = useState('maintenance');
  const [maxTokens, setMaxTokens] = useState(2048);
  const [creditBalance, setCreditBalance] = useState(3450);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState(1000);

  // Subscription State
  const [billingCycle, setBillingCycle] = useState('annual'); // 'monthly' or 'annual'
  const [currentPlan, setCurrentPlan] = useState('pro');

  // API Key State
  const [apiKeys, setApiKeys] = useState([
    { id: 1, name: 'Production IoT Gateway', key: 'lk_live_9f8a37b12c4d...e9', created: '2026-05-12', lastUsed: '2 mins ago' },
    { id: 2, name: 'Telemetry Sync Service', key: 'lk_live_1a2b3c4d5e6f...8a', created: '2026-06-01', lastUsed: '1 hour ago' }
  ]);
  const [newKeyName, setNewKeyName] = useState('');
  const [copiedKeyId, setCopiedKeyId] = useState(null);

  // Calculate Password Strength
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'None', color: 'var(--text-muted)' };
    let score = 0;
    if (pwd.length >= 8) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[0-9]/.test(pwd)) score += 25;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 25;

    if (score <= 25) return { score, label: 'Weak', color: '#ff4d4d' };
    if (score <= 50) return { score, label: 'Fair', color: '#ffb800' };
    if (score <= 75) return { score, label: 'Good', color: '#00f0ff' };
    return { score, label: 'Strong & Secure', color: '#00ff88' };
  };

  const strength = getPasswordStrength(newPassword);

  // Handlers
  const handleRequestReset = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setResetSent(true);
    setTimeout(() => setResetSent(false), 6000);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }
    if (strength.score < 50) {
      setPasswordStatus({ type: 'error', message: 'Please use a stronger password (mix uppercase, numbers, symbols).' });
      return;
    }
    setPasswordStatus({ type: 'success', message: 'Password updated successfully! Next login will require your new password.' });
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordStatus(null), 5000);
  };

  const handleSaveForwarding = () => {
    setForwardSaved(true);
    setTimeout(() => setForwardSaved(false), 3000);
  };

  const handleCreateApiKey = () => {
    if (!newKeyName.trim()) return;
    const randomHex = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
    const newEntry = {
      id: Date.now(),
      name: newKeyName,
      key: `lk_live_${randomHex}...9x`,
      created: 'Just now',
      lastUsed: 'Never'
    };
    setApiKeys([...apiKeys, newEntry]);
    setNewKeyName('');
  };

  const handleCopyKey = (id, key) => {
    navigator.clipboard.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleTopupCredits = () => {
    setCreditBalance(prev => prev + Number(topupAmount));
    setShowTopupModal(false);
  };

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1400px', margin: '0 auto', color: 'var(--text-main)' }}>
      {/* Header Banner */}
      <div
        className="glass-panel glow-border"
        style={{
          padding: '2rem',
          borderRadius: '16px',
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.8) 50%, rgba(15, 23, 42, 0.95) 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '220px', height: '220px', background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(30px)' }} />
        <div style={{ position: 'absolute', bottom: '-40px', left: '30%', width: '300px', height: '150px', background: 'radial-gradient(circle, rgba(112, 0, 255, 0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
              <div style={{ padding: '8px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 240, 255, 0.3)', display: 'flex', alignItems: 'center' }}>
                <Compass size={24} color="var(--success)" />
              </div>
              <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
                Future Target & Roadmap Hub
              </h1>
              <span className="badge" style={{ background: 'rgba(0, 255, 136, 0.15)', color: '#00ff88', border: '1px solid rgba(0, 255, 136, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600' }}>
                v2.4 NEXT-GEN
              </span>
            </div>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '750px' }}>
              Configure your advanced password security, automated email forwarding rules, AI model modulation parameters with live credits, and manage enterprise subscription tiers.
            </p>
          </div>

          {/* Quick Credit Stats Widget */}
          <div
            className="glass-panel"
            style={{
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              border: '1px solid rgba(0, 240, 255, 0.25)',
              background: 'rgba(15, 23, 42, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem'
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>
                AI Credit Balance
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={20} color="#00f0ff" />
                {creditBalance.toLocaleString()} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ 5,000</span>
              </div>
            </div>
            <button
              onClick={() => setShowTopupModal(true)}
              className="btn btn-primary"
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              <Plus size={16} /> Top-Up Credits
            </button>
          </div>
        </div>

        {/* Tab Selection Navigation */}
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginTop: '2rem',
            borderTop: '1px solid var(--glass-border)',
            paddingTop: '1rem',
            overflowX: 'auto'
          }}
        >
          {[
            { id: 'all', label: 'Overview & Target Hub', icon: Layers },
            { id: 'security', label: 'Password Security & Reset', icon: KeyRound },
            { id: 'email', label: 'Forwarding Email Info', icon: Send },
            { id: 'ai', label: 'AI Modulation & Credits', icon: Cpu },
            { id: 'subscription', label: 'Subscription Plans', icon: CreditCard },
            { id: 'apikeys', label: 'API Keys & Gateway', icon: Terminal }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.6rem 1.1rem',
                  borderRadius: '8px',
                  border: active ? '1px solid var(--success)' : '1px solid transparent',
                  background: active ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  color: active ? '#00f0ff' : 'var(--text-muted)',
                  fontSize: '0.88rem',
                  fontWeight: active ? '600' : '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={16} color={active ? '#00f0ff' : 'var(--text-muted)'} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SECTIONS BREAKDOWN ── */}

      {/* TAB 1: OVERVIEW / ALL FEATURES TARGET */}
      {(activeTab === 'all') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Grid Cards of Features */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            
            {/* Card 1: Password & Reset Security */}
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '10px', background: 'rgba(255, 184, 0, 0.1)', borderRadius: '10px', border: '1px solid rgba(255, 184, 0, 0.3)' }}>
                  <KeyRound size={22} color="#ffb800" />
                </div>
                <span style={{ fontSize: '0.75rem', background: 'rgba(255, 255, 255, 0.08)', padding: '2px 8px', borderRadius: '12px', color: 'var(--text-muted)' }}>
                  Security
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>Password Reset & Recovery</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                Request magic links, manage 2FA backup codes, and enforce strong password policies for your engineering team.
              </p>
              <button onClick={() => setActiveTab('security')} className="btn" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Open Security Target <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 2: Forwarding Email */}
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 240, 255, 0.3)' }}>
                  <Send size={22} color="#00f0ff" />
                </div>
                <span style={{ fontSize: '0.75rem', background: 'rgba(0, 255, 136, 0.1)', padding: '2px 8px', borderRadius: '12px', color: '#00ff88' }}>
                  Active Rules
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>Email Forwarding & Alerts</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                Automate document ingestion via email and forward industrial telemetry alerts directly to external mailboxes.
              </p>
              <button onClick={() => setActiveTab('email')} className="btn" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Configure Forwarding <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 3: AI Modulation & Credits */}
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '10px', background: 'rgba(112, 0, 255, 0.15)', borderRadius: '10px', border: '1px solid rgba(112, 0, 255, 0.3)' }}>
                  <Cpu size={22} color="#b870ff" />
                </div>
                <span style={{ fontSize: '0.75rem', background: 'rgba(112, 0, 255, 0.2)', padding: '2px 8px', borderRadius: '12px', color: '#d8b4ff' }}>
                  {creditBalance} Credits
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>AI Modulation & Hyper-Tuning</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                Tune LLM temperature, top-p thresholds, select system personas, and monitor credit consumption per query.
              </p>
              <button onClick={() => setActiveTab('ai')} className="btn" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Manage AI Modulation <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 4: Subscriptions */}
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '10px', background: 'rgba(0, 255, 136, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 255, 136, 0.3)' }}>
                  <CreditCard size={22} color="#00ff88" />
                </div>
                <span style={{ fontSize: '0.75rem', background: 'rgba(0, 255, 136, 0.15)', padding: '2px 8px', borderRadius: '12px', color: '#00ff88', textTransform: 'uppercase' }}>
                  {currentPlan} Tier
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>Subscription & Billing</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                Explore plans built for industrial IoT scale, view payment history, and upgrade to unlock unlimited telemetry streams.
              </p>
              <button onClick={() => setActiveTab('subscription')} className="btn" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                View Plans & Billing <ArrowRight size={14} />
              </button>
            </div>

          </div>

          {/* Platform Roadmap Milestone Tracker */}
          <div className="glass-panel" style={{ padding: '1.75rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={20} color="var(--success)" /> Industrial Intelligence Roadmap (Target 2026-2027)
                </h3>
                <p style={{ margin: '4px 0 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  Track upcoming target releases and feature rollouts across LinkOps platform modules.
                </p>
              </div>
              <span className="badge" style={{ background: 'rgba(0, 240, 255, 0.1)', color: '#00f0ff', padding: '4px 12px', borderRadius: '12px', border: '1px solid rgba(0, 240, 255, 0.2)' }}>
                Q3 2026 ACTIVE
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {[
                { title: 'AI Modulation Engine', status: 'COMPLETED', date: 'Q2 2026', color: '#00ff88', desc: 'Custom LLM temperature tuning, persona presets & credit wallet' },
                { title: 'Automated Email Forwarding', status: 'COMPLETED', date: 'Q3 2026', color: '#00ff88', desc: 'Direct ingestion of industrial technical PDFs via email forwarders' },
                { title: 'Enterprise Password Reset & 2FA', status: 'IN PROGRESS', date: 'Q3 2026', color: '#00f0ff', desc: 'FIDO2 WebAuthn support and instant magic-link recovery' },
                { title: 'Multi-Tenant Credit Pooling', status: 'PLANNED', date: 'Q4 2026', color: '#ffb800', desc: 'Share AI credit quotas across engineering divisions' },
                { title: 'IoT Edge Telemetry Gateways', status: 'IN REVIEW', date: 'Q1 2027', color: '#b870ff', desc: 'Sub-millisecond sensor telemetry streams directly into LinkOps' }
              ].map((item, idx) => (
                <div key={idx} style={{ padding: '1.2rem', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: item.color }}>{item.status}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
                  </div>
                  <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '0.98rem' }}>{item.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PASSWORD SECURITY & RESET */}
      {(activeTab === 'security') && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
          
          {/* Card: Forgot Password / Request Link */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 184, 0, 0.1)', borderRadius: '10px', border: '1px solid rgba(255, 184, 0, 0.3)' }}>
                <Mail size={22} color="#ffb800" />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Forgot Password Request</h3>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Send a password reset token link to your verified email address.
                </p>
              </div>
            </div>

            {resetSent && (
              <div style={{ padding: '0.85rem', borderRadius: '8px', background: 'rgba(0, 255, 136, 0.15)', border: '1px solid rgba(0, 255, 136, 0.3)', color: '#00ff88', marginBottom: '1.25rem', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={18} /> Password reset magic link has been sent to <strong>{forgotEmail}</strong>.
              </div>
            )}

            <form onSubmit={handleRequestReset} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  Account Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="engineer@company.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(15, 23, 42, 0.6)',
                    color: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}
              >
                <Send size={18} /> Send Reset Link
              </button>
            </form>
          </div>

          {/* Card: Reset Password Directly */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
              <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 240, 255, 0.3)' }}>
                <Lock size={22} color="#00f0ff" />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Reset Password</h3>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Update your credentials directly for your current active session.
                </p>
              </div>
            </div>

            {passwordStatus && (
              <div
                style={{
                  padding: '0.85rem',
                  borderRadius: '8px',
                  background: passwordStatus.type === 'error' ? 'rgba(255, 77, 77, 0.15)' : 'rgba(0, 255, 136, 0.15)',
                  border: passwordStatus.type === 'error' ? '1px solid rgba(255, 77, 77, 0.3)' : '1px solid rgba(0, 255, 136, 0.3)',
                  color: passwordStatus.type === 'error' ? '#ff4d4d' : '#00ff88',
                  marginBottom: '1.25rem',
                  fontSize: '0.88rem'
                }}
              >
                {passwordStatus.message}
              </div>
            )}

            <form onSubmit={handleResetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  New Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(15, 23, 42, 0.6)',
                    color: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />

                {/* Password Strength Indicator */}
                {newPassword && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Strength:</span>
                      <span style={{ fontWeight: 'bold', color: strength.color }}>{strength.label}</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${strength.score}%`, height: '100%', background: strength.color, transition: 'all 0.3s ease' }} />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(15, 23, 42, 0.6)',
                    color: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}
              >
                <ShieldCheck size={18} /> Update Password
              </button>
            </form>
          </div>

        </div>
      )}

      {/* TAB 3: EMAIL FORWARDING INFO */}
      {(activeTab === 'email') && (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 240, 255, 0.3)' }}>
                  <Send size={22} color="#00f0ff" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Forwarding Email Settings</h3>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Forward critical industrial documents and telemetry notifications to external email addresses.
                  </p>
                </div>
              </div>

              {/* Global Enable Toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.85rem', color: forwardEnabled ? '#00ff88' : 'var(--text-muted)' }}>
                  {forwardEnabled ? 'Forwarding Active' : 'Forwarding Paused'}
                </span>
                <button
                  onClick={() => setForwardEnabled(!forwardEnabled)}
                  style={{
                    width: '46px',
                    height: '24px',
                    borderRadius: '12px',
                    background: forwardEnabled ? 'var(--success)' : 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#fff',
                      position: 'absolute',
                      top: '3px',
                      left: forwardEnabled ? '25px' : '3px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </button>
              </div>
            </div>

            {forwardSaved && (
              <div style={{ padding: '0.85rem', borderRadius: '8px', background: 'rgba(0, 255, 136, 0.15)', border: '1px solid rgba(0, 255, 136, 0.3)', color: '#00ff88', marginBottom: '1.5rem', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={18} /> Forwarding settings saved successfully!
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: '500' }}>
                  Target Forwarding Email Address
                </label>
                <input
                  type="email"
                  value={forwardEmail}
                  onChange={(e) => setForwardEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(15, 23, 42, 0.6)',
                    color: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem'
                  }}
                />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  Emails generated by telemetry spikes or document analysis will be routed here.
                </span>
              </div>

              {/* Checkboxes for Event Types */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: '500' }}>
                  Events to Forward
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                  {[
                    { key: 'telemetryAlerts', label: 'Industrial Telemetry Threshold Spikes', sub: 'Instant notification on sensor anomalies' },
                    { key: 'documentUploads', label: 'New Document Workspace Uploads', sub: 'PDF, CSV & manual spec additions' },
                    { key: 'securityLogs', label: 'Security & Failed Login Alerts', sub: 'Unauthorized access attempts' },
                    { key: 'aiWeeklyDigest', label: 'Weekly AI Optimization Digest', sub: 'Summary of maintenance trends' }
                  ].map(evt => (
                    <label
                      key={evt.key}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '0.85rem',
                        borderRadius: '8px',
                        background: 'rgba(15, 23, 42, 0.4)',
                        border: '1px solid var(--glass-border)',
                        cursor: 'pointer'
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={forwardEvents[evt.key]}
                        onChange={(e) => setForwardEvents({ ...forwardEvents, [evt.key]: e.target.checked })}
                        style={{ marginTop: '3px', accentColor: '#00f0ff' }}
                      />
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: '500' }}>{evt.label}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{evt.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button
                  onClick={handleSaveForwarding}
                  className="btn btn-primary"
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Check size={18} /> Save Forwarding Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AI MODULATION & CREDITS */}
      {(activeTab === 'ai') && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
          
          {/* Card 1: AI Hyper-Tuning Controls */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
              <div style={{ padding: '10px', background: 'rgba(112, 0, 255, 0.15)', borderRadius: '10px', border: '1px solid rgba(112, 0, 255, 0.3)' }}>
                <SlidersVertical size={22} color="#b870ff" />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>AI Model Modulation Controls</h3>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Tune inference parameters to match your analytical requirements.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Persona Selection */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: '500' }}>
                  System Persona Mode
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {[
                    { id: 'maintenance', label: 'Industrial Ops', icon: Zap },
                    { id: 'analyst', label: 'Doc Analyst', icon: Layers },
                    { id: 'auditor', label: 'Safety Auditor', icon: ShieldCheck }
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPersona(p.id)}
                      style={{
                        padding: '0.6rem 0.4rem',
                        borderRadius: '8px',
                        border: selectedPersona === p.id ? '1px solid #b870ff' : '1px solid var(--glass-border)',
                        background: selectedPersona === p.id ? 'rgba(112, 0, 255, 0.2)' : 'rgba(15, 23, 42, 0.5)',
                        color: selectedPersona === p.id ? '#fff' : 'var(--text-muted)',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Temperature Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Temperature (Creativity):</span>
                  <span style={{ fontWeight: 'bold', color: '#00f0ff' }}>{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: '#00f0ff', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  <span>Deterministic (0.0)</span>
                  <span>Balanced (0.5)</span>
                  <span>Creative (1.0)</span>
                </div>
              </div>

              {/* Top-P Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Top-P (Nucleus Sampling):</span>
                  <span style={{ fontWeight: 'bold', color: '#00ff88' }}>{topP}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={topP}
                  onChange={(e) => setTopP(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: '#00ff88', cursor: 'pointer' }}
                />
              </div>

              {/* Max Tokens Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Max Context Tokens:</span>
                  <span style={{ fontWeight: 'bold', color: '#ffb800' }}>{maxTokens} Tokens</span>
                </div>
                <input
                  type="range"
                  min="512"
                  max="8192"
                  step="512"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: '#ffb800', cursor: 'pointer' }}
                />
              </div>

            </div>
          </div>

          {/* Card 2: AI Credit Calculator & Usage */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <div style={{ padding: '10px', background: 'rgba(0, 250, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 250, 255, 0.3)' }}>
                  <Zap size={22} color="#00f0ff" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Credit Consumption & Metering</h3>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Track credit cost estimations based on current modulation settings.
                  </p>
                </div>
              </div>

              {/* Live Cost Estimation Box */}
              <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--glass-border)', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Estimated Rate Per Query
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#00ff88', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {Math.ceil((maxTokens / 512) * (temperature > 0.7 ? 1.5 : 1))} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>Credits / Query</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  At your current pace, your <strong>{creditBalance} credits</strong> will cover approx. <strong>{Math.floor(creditBalance / Math.ceil((maxTokens / 512) * (temperature > 0.7 ? 1.5 : 1)))} additional deep queries</strong>.
                </div>
              </div>

              {/* Usage breakdown */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Document QA Search:</span>
                  <span>1,200 Credits used</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Telemetry Anomaly Detection:</span>
                  <span>850 Credits used</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Knowledge Base Vector Embeddings:</span>
                  <span>500 Credits used</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowTopupModal(true)}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.85rem',
                borderRadius: '8px',
                marginTop: '1.5rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Zap size={18} /> Buy Additional Credits
            </button>
          </div>

        </div>
      )}

      {/* TAB 5: SUBSCRIPTION PLANS */}
      {(activeTab === 'subscription') && (
        <div>
          {/* Billing Cycle Toggle */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div style={{ padding: '4px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--glass-border)', borderRadius: '30px', display: 'flex', alignItems: 'center' }}>
              <button
                onClick={() => setBillingCycle('monthly')}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '20px',
                  border: 'none',
                  background: billingCycle === 'monthly' ? 'var(--success)' : 'transparent',
                  color: billingCycle === 'monthly' ? '#0f172a' : 'var(--text-muted)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.88rem'
                }}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '20px',
                  border: 'none',
                  background: billingCycle === 'annual' ? 'var(--success)' : 'transparent',
                  color: billingCycle === 'annual' ? '#0f172a' : 'var(--text-muted)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Annual Billing <span style={{ fontSize: '0.7rem', background: '#00ff88', color: '#0f172a', padding: '2px 6px', borderRadius: '10px', fontWeight: 'bold' }}>20% OFF</span>
              </button>
            </div>
          </div>

          {/* Pricing Tier Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            
            {/* Starter Tier */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem' }}>Starter Ops</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Ideal for individual plant engineers and small technical teams.</p>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '1.5rem' }}>
                  {billingCycle === 'annual' ? '$49' : '$59'} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ month</span>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Up to 1,000 AI Credits / mo</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Standard Document Workspace</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> 5 Telemetry Monitors</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Email Support</li>
                </ul>
              </div>

              <button
                onClick={() => setCurrentPlan('starter')}
                className="btn"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginTop: '2rem',
                  border: '1px solid var(--glass-border)',
                  background: currentPlan === 'starter' ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.05)',
                  color: currentPlan === 'starter' ? '#00ff88' : '#fff',
                  fontWeight: '600'
                }}
              >
                {currentPlan === 'starter' ? 'Current Plan' : 'Switch to Starter'}
              </button>
            </div>

            {/* Pro Tier (Featured) */}
            <div
              className="glass-panel glow-border"
              style={{
                padding: '2rem',
                borderRadius: '16px',
                border: '1px solid rgba(0, 240, 255, 0.4)',
                background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.85) 100%)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ position: 'absolute', top: '-12px', right: '20px', background: 'var(--success)', color: '#0f172a', fontSize: '0.75rem', fontWeight: 'bold', padding: '3px 12px', borderRadius: '10px' }}>
                MOST POPULAR
              </div>

              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', color: '#00f0ff' }}>Industrial Pro</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Designed for plant operations & maintenance divisions.</p>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '1.5rem', color: '#00f0ff' }}>
                  {billingCycle === 'annual' ? '$149' : '$179'} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ month</span>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="#00f0ff" /> 5,000 AI Credits / mo</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="#00f0ff" /> Advanced Knowledge Graph RAG</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="#00f0ff" /> Unlimited Telemetry Monitors</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="#00f0ff" /> Automated Email Forwarding Rules</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="#00f0ff" /> 24/7 Priority Support</li>
                </ul>
              </div>

              <button
                onClick={() => setCurrentPlan('pro')}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginTop: '2rem',
                  fontWeight: '600'
                }}
              >
                {currentPlan === 'pro' ? 'Current Plan' : 'Upgrade to Pro'}
              </button>
            </div>

            {/* Enterprise Ultra */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem' }}>Enterprise Ultra</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Custom IoT edge deployments for multi-site industrial facilities.</p>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '1.5rem' }}>
                  $499 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ month</span>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Unlimited AI Credits</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Dedicated Local On-Prem LLM</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> Custom API Keys & Webhooks</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--success)" /> SLA Guarantee (99.99%)</li>
                </ul>
              </div>

              <button
                onClick={() => setCurrentPlan('enterprise')}
                className="btn"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginTop: '2rem',
                  border: '1px solid var(--glass-border)',
                  background: currentPlan === 'enterprise' ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.05)',
                  color: currentPlan === 'enterprise' ? '#00ff88' : '#fff',
                  fontWeight: '600'
                }}
              >
                {currentPlan === 'enterprise' ? 'Current Plan' : 'Contact Enterprise Sales'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* TAB 6: API KEYS & GATEWAY */}
      {(activeTab === 'apikeys') && (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '10px', border: '1px solid rgba(0, 240, 255, 0.3)' }}>
                  <Terminal size={22} color="#00f0ff" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>API Tokens & Industrial Gateway</h3>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Generate API keys to programmatically sync industrial documents & query telemetry.
                  </p>
                </div>
              </div>
            </div>

            {/* Create API Key Input */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <input
                type="text"
                placeholder="Enter API Key Description (e.g. SCADA Integration)"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--glass-border)',
                  background: 'rgba(15, 23, 42, 0.6)',
                  color: '#fff',
                  outline: 'none'
                }}
              />
              <button
                onClick={handleCreateApiKey}
                className="btn btn-primary"
                style={{ padding: '0.75rem 1.25rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
              >
                <Plus size={16} /> Generate New Key
              </button>
            </div>

            {/* Table of Keys */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', textTransform: 'uppercase', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem 0.5rem' }}>Key Name</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 0.5rem' }}>Token Preview</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 0.5rem' }}>Created</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 0.5rem' }}>Last Used</th>
                    <th style={{ textAlign: 'right', padding: '0.75rem 0.5rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map(k => (
                    <tr key={k.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '0.85rem 0.5rem', fontWeight: '500' }}>{k.name}</td>
                      <td style={{ padding: '0.85rem 0.5rem', fontFamily: 'monospace', color: '#00f0ff' }}>{k.key}</td>
                      <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>{k.created}</td>
                      <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>{k.lastUsed}</td>
                      <td style={{ padding: '0.85rem 0.5rem', textAlign: 'right' }}>
                        <button
                          onClick={() => handleCopyKey(k.id, k.key)}
                          className="btn"
                          style={{
                            padding: '0.4rem 0.75rem',
                            borderRadius: '6px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(255,255,255,0.05)',
                            color: copiedKeyId === k.id ? '#00ff88' : '#fff',
                            fontSize: '0.8rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          {copiedKeyId === k.id ? <Check size={14} /> : <Copy size={14} />}
                          {copiedKeyId === k.id ? 'Copied' : 'Copy'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TOPUP CREDITS */}
      {showTopupModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, backdropFilter: 'blur(5px)' }}>
          <div className="glass-panel glow-border" style={{ padding: '2rem', borderRadius: '16px', maxWidth: '450px', width: '100%', background: '#0f172a', border: '1px solid rgba(0,240,255,0.3)' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={22} color="#00f0ff" /> Recharge AI Credits
            </h3>
            <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Select credit amount to instant top-up your industrial intelligence wallet.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { amount: 1000, price: '$15' },
                { amount: 5000, price: '$65' },
                { amount: 10000, price: '$120' }
              ].map(opt => (
                <button
                  key={opt.amount}
                  onClick={() => setTopupAmount(opt.amount)}
                  style={{
                    padding: '0.85rem 0.5rem',
                    borderRadius: '10px',
                    border: topupAmount === opt.amount ? '1px solid #00f0ff' : '1px solid var(--glass-border)',
                    background: topupAmount === opt.amount ? 'rgba(0,240,255,0.15)' : 'rgba(255,255,255,0.03)',
                    color: '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#00f0ff' }}>+{opt.amount}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{opt.price}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={() => setShowTopupModal(false)}
                className="btn"
                style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'transparent', color: 'var(--text-muted)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleTopupCredits}
                className="btn btn-primary"
                style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', fontWeight: '600' }}
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default FutureTarget;
