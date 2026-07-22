import { Settings as SettingsIcon, Shield, Database, Bell } from 'lucide-react';

export default function Settings() {
  return (
    <div className="page-container">
      <h1 className="page-title">System Settings</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="glass-panel">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={20} color="var(--primary)" /> Database Configuration
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '4px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Storage Backend</label>
              <select style={{ width: '100%', padding: '0.5rem', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', borderRadius: '4px' }}>
                <option>Local SQLite (records.db)</option>
                <option>PostgreSQL Central Server</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '4px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Auto-Archive Records Older Than</label>
              <select style={{ width: '100%', padding: '0.5rem', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', borderRadius: '4px' }}>
                <option>5 Years</option>
                <option>10 Years</option>
                <option>Never</option>
              </select>
            </div>
          </div>
        </div>

        <div className="glass-panel">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={20} color="var(--secondary)" /> Access Control
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
              <div>
                <div style={{ fontWeight: '500' }}>Two-Factor Authentication</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Require 2FA for all station personnel</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
              <div>
                <div style={{ fontWeight: '500' }}>Strict Terminal Access</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Only allow access from internal station IP addresses</div>
              </div>
              <input type="checkbox" style={{ width: '18px', height: '18px' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
