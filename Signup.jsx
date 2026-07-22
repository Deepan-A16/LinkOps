import React, { useState } from 'react';
import { Shield, Mail, Lock, User, AlertCircle } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Signup failed');
      }

      window.location.href = '/login.html';
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '420px', padding: '2rem', textAlign: 'center' }}>
        
        {/* Logo and Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', margin: '0 auto 1.5rem auto', boxShadow: '0 0 15px rgba(0, 240, 255, 0.5)' }}></div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '600', margin: '0 0 0.5rem 0', letterSpacing: '-0.5px' }}>Create an Account</h2>
          <p style={{ color: '#9ca3af', margin: 0, fontSize: '0.9rem', letterSpacing: '0.5px' }}>Join the Industrial Knowledge Intelligence OS</p>
        </div>
        
        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', padding: '0.75rem', borderRadius: '6px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Signup Form */}
        <div style={{ background: 'rgba(20, 20, 20, 0.6)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }} onSubmit={handleSubmit}>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#9ca3af', marginBottom: '0.5rem', letterSpacing: '1px' }}>FULL NAME</label>
              <div style={{ position: 'relative' }}>
                <User size={18} color="#6b7280" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="chat-input" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#9ca3af', marginBottom: '0.5rem', letterSpacing: '1px' }}>EMAIL ADDRESS</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#6b7280" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="chat-input" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff' }} />
              </div>
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#9ca3af', marginBottom: '0.5rem', letterSpacing: '1px' }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#6b7280" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input type="password" name="password" value={formData.password} onChange={handleChange} required className="chat-input" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff' }} />
              </div>
            </div>
            
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '0.8rem', background: 'var(--primary)', color: '#000', border: 'none', borderRadius: '6px', fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer', opacity: loading ? 0.7 : 1, marginTop: '0.5rem', transition: 'all 0.2s' }}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
        </div>
        
        <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#9ca3af' }}>
          Already have an account? <a href="/login.html" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500', marginLeft: '4px' }}>Sign in with email and password</a>
        </div>
      </div>
    </div>
  );
}
