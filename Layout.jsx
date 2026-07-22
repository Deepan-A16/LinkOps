import React, { useState, useEffect } from 'react';
import { Shield, Search, Settings, LayoutDashboard, FileText, Bot, Activity, User, LogOut, Zap, X, Compass } from 'lucide-react';
import './index.css';

const Layout = ({ children, activePage }) => {
  const [user, setUser] = useState(null);
  const [floatOpen, setFloatOpen] = useState(false);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Auth guard — redirect to login if no session token
    const token = sessionStorage.getItem('token');
    if (!token) {
      window.location.replace('/login.html');
      return;
    }
  }, []);

  const handleLogout = () => {
    // Clear all auth and file data
    sessionStorage.clear();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Use replace() so back button doesn't return to protected pages
    window.location.replace('/login.html');
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <a href="/mission-control.html" className="sidebar-logo" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logo.png" alt="LinkOps Logo" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
            <span style={{ fontWeight: '700', letterSpacing: '0.5px', color: '#f1f5f9' }}>LinkOps</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--success)', letterSpacing: '1px', marginTop: '4px', textTransform: 'uppercase' }}>
            Industrial Intelligence OS
          </div>
        </a>

        <nav className="nav-links">
          <a href="/mission-control.html" className={activePage === 'mission-control' ? "nav-link active" : "nav-link"}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </a>
          <a href="/document-workspace.html" className={activePage === 'document-workspace' ? "nav-link active" : "nav-link"}>
            <FileText size={18} />
            <span>Document Workspace</span>
          </a>
          <a href="/knowledge-search.html" className={activePage === 'knowledge-search' ? "nav-link active" : "nav-link"}>
            <Search size={18} />
            <span>Knowledge Search</span>
          </a>

          <a href="/telemetry-monitor.html" className={activePage === 'telemetry-monitor' ? "nav-link active" : "nav-link"}>
            <Activity size={18} />
            <span>Document Intelligence</span>
          </a>
        </nav>
        
        {/* ── FUTURE MODULES ── Uncomment below to re-enable in the sidebar when ready for development
        <div style={{ marginTop: '2rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', letterSpacing: '1px', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
            Future Modules
          </div>
          <div className="nav-links" style={{ gap: '0.25rem' }}>
            <div className="nav-link" style={{ opacity: 0.5, cursor: 'not-allowed', justifyContent: 'space-between' }}>
              <span>Asset Workspace</span>
              <span style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }}>SOON</span>
            </div>
            <div className="nav-link" style={{ opacity: 0.5, cursor: 'not-allowed', justifyContent: 'space-between' }}>
              <span>Live Monitoring</span>
              <span style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }}>SOON</span>
            </div>
            <div className="nav-link" style={{ opacity: 0.5, cursor: 'not-allowed', justifyContent: 'space-between' }}>
              <span>Digital Twin</span>
              <span style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }}>SOON</span>
            </div>
            <div className="nav-link" style={{ opacity: 0.5, cursor: 'not-allowed', justifyContent: 'space-between' }}>
              <span>Maintenance Intelligence</span>
              <span style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }}>SOON</span>
            </div>
          </div>
        </div>
        ── END FUTURE MODULES ── */}

        <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <a href="/future-target.html" className={activePage === 'future-target' ? "nav-link active" : "nav-link"}>
            <Compass size={18} />
            <span>Future Target</span>
          </a>
          <a href="/settings.html" className={activePage === 'settings' ? "nav-link active" : "nav-link"}>
            <Settings size={18} />
            <span>Settings</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div className="search-bar" style={{ display: 'flex', alignItems: 'center', background: 'rgba(15, 23, 42, 0.6)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', width: '300px' }}>
            <Search size={16} color="var(--text-muted)" style={{ marginRight: '8px' }} />
            <input type="text" placeholder="Quick search records..." style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', outline: 'none', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {user ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--bg-color)', fontSize: '0.9rem' }}>
                    {user.full_name ? user.full_name.charAt(0).toUpperCase() : <User size={16} />}
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{user.full_name}</span>
                </div>
                <button onClick={handleLogout} className="btn" style={{ padding: '0.4rem', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Logout">
                  <LogOut size={18} color="var(--text-muted)" />
                </button>
              </>
            ) : (
              <>
                <a href="/login.html" className="btn" style={{ padding: '0.4rem 1rem', textDecoration: 'none', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}>Login</a>
                <a href="/signup.html" className="btn btn-primary" style={{ padding: '0.4rem 1rem', textDecoration: 'none' }}>Sign Up</a>
              </>
            )}
          </div>
        </header>

        {/* Page Content */}
        {children}

        {/* ── Floating Quick-Nav ── */}
        <div className="float-nav">
          {floatOpen && (
            <div className="float-nav-menu">
              {[
                { href: '/mission-control.html', label: 'Dashboard', color: '#00f0ff', active: activePage === 'mission-control' },
                { href: '/document-workspace.html', label: 'Document Workspace', color: '#7000ff', active: activePage === 'document-workspace' },
                { href: '/knowledge-search.html', label: 'Knowledge Search', color: '#00ff88', active: activePage === 'knowledge-search' },
                { href: '/telemetry-monitor.html', label: 'Document Intelligence', color: '#ffb800', active: activePage === 'telemetry-monitor' },
                { href: '/future-target.html', label: 'Future Target', color: '#b870ff', active: activePage === 'future-target' },
              ].map((item, i) => (
                <a key={i} href={item.href} className="float-nav-item" onClick={() => setFloatOpen(false)}>
                  <div className="float-nav-dot" style={{ background: item.color, boxShadow: item.active ? `0 0 8px ${item.color}` : 'none' }} />
                  {item.label}
                </a>
              ))}
            </div>
          )}
          <button className="float-nav-toggle glow-border" onClick={() => setFloatOpen(o => !o)} title="Quick Navigation">
            {floatOpen ? <X size={20} /> : <Zap size={20} />}
          </button>
        </div>
      </main>
    </div>
  );
};

export default Layout;
