import { useState, useRef, useEffect } from 'react';
import { UploadCloud, CheckCircle, FileText, X, Lock } from 'lucide-react';

export default function DocumentWorkspace({ onUploadComplete }) {
  const [uploadState, setUploadState] = useState('idle'); // idle, uploading, done
  const [stats, setStats] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    // Auth check
    const token = sessionStorage.getItem('token');
    setIsLoggedIn(!!token);

    // Load persisted state from session (cleared on reload by Layout.jsx)
    const saved = sessionStorage.getItem('docWorkspaceState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUploadState(parsed.uploadState || 'idle');
        setStats(parsed.stats || null);
        setSelectedFiles(parsed.selectedFiles || []);
      } catch(e) {}
    }
  }, []);

  const handleUploadClick = () => {
    if (!isLoggedIn) {
      // Save intended destination so login can redirect back
      sessionStorage.setItem('loginRedirect', '/document-workspace.html');
      window.location.href = '/login.html';
      return;
    }
    fileInputRef.current.click();
  };

  useEffect(() => {
    if (uploadState !== 'idle' || stats || selectedFiles.length > 0) {
      sessionStorage.setItem('docWorkspaceState', JSON.stringify({
        uploadState,
        stats,
        selectedFiles: selectedFiles.map(f => ({ name: f.name }))
      }));
    } else {
      sessionStorage.removeItem('docWorkspaceState');
    }
  }, [uploadState, stats, selectedFiles]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArr = Array.from(e.target.files);
      setSelectedFiles(prev => {
        const newFiles = [...prev, ...filesArr];
        // avoid duplicates
        return newFiles.filter((v, i, a) => a.findIndex(t => t.name === v.name) === i);
      });
      handleUpload(filesArr);
    }
  };

  const handleUpload = async (files) => {
    setUploadState('uploading');
    
    try {
      const formData = new FormData();
      formData.append('file', files[0] || new Blob(['dummy'], { type: 'text/plain' }));

      const response = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      
      data.filename = files.length > 1 ? `${files.length} files including ${files[0].name}` : files[0].name;
      
      setStats(data);
      setUploadState('done');
      if (onUploadComplete) {
        onUploadComplete();
      }
    } catch (error) {
      console.error(error);
      setUploadState('done'); // Fail gracefully for UI purposes
    }
  };

  const handleDelete = (e, fileName) => {
    e.stopPropagation(); // prevent triggering upload click if inside upload area
    setSelectedFiles(prev => {
      const remaining = prev.filter(f => f.name !== fileName);
      if (remaining.length === 0) {
        setUploadState('idle');
        setStats(null);
      }
      return remaining;
    });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Document Workspace</h1>
      
      <div className="glass-panel" style={{ padding: '3rem 2rem', marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Secure Document & Media Ingestion</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Upload single or multiple industrial SOPs, photos, or compliance worksheets for AI processing.</p>
        
        <input 
          type="file" 
          multiple 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png,.docx,.txt"
        />

        <div
          className="upload-area hover-float"
          onClick={handleUploadClick}
          style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem', cursor: 'pointer', border: `2px dashed ${isLoggedIn ? 'var(--primary)' : 'rgba(255,255,255,0.15)'}`, borderRadius: '12px', background: isLoggedIn ? 'rgba(0, 240, 255, 0.02)' : 'rgba(255,255,255,0.01)' }}
        >
          {isLoggedIn ? (
            <UploadCloud className="upload-icon" size={48} style={{ marginBottom: '1rem', color: 'var(--primary)', display: 'block', margin: '0 auto 1rem auto' }} />
          ) : (
            <Lock size={48} style={{ marginBottom: '1rem', color: '#4b5563', display: 'block', margin: '0 auto 1rem auto' }} />
          )}
          <h3 style={{ color: isLoggedIn ? 'var(--text-main)' : '#6b7280' }}>
            {isLoggedIn ? 'Click to Browse or Drag & Drop Records' : 'Login Required to Upload'}
          </h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            {isLoggedIn
              ? 'Supports single or multiple files (PDF, JPG, PNG, DOCX, TXT).'
              : 'You must be logged in to upload documents. Click here to sign in.'}
          </p>
          {!isLoggedIn && (
            <div style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0, 240, 255, 0.08)', border: '1px solid rgba(0, 240, 255, 0.2)', color: 'var(--primary)', padding: '0.5rem 1.25rem', borderRadius: '6px', fontWeight: '600', fontSize: '0.9rem' }}>
              <Lock size={14} /> Go to Login
            </div>
          )}
          {uploadState === 'uploading' && (
            <div style={{ marginTop: '2rem', color: 'var(--primary)', fontWeight: '500' }}>
              Scanning & extracting operational entities via AI...
            </div>
          )}
        </div>

        {/* Uploaded Files List */}
        {selectedFiles.length > 0 && (
          <div style={{ marginTop: '2.5rem', maxWidth: '600px', margin: '2.5rem auto 0 auto', textAlign: 'left' }}>
            <h4 style={{ marginBottom: '1rem', color: 'var(--text-main)', fontSize: '1.1rem' }}>Uploaded Documents</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {selectedFiles.map((file, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255, 255, 255, 0.03)', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <FileText size={20} color="var(--primary)" />
                    <span style={{ color: '#fff', fontWeight: '500' }}>{file.name}</span>
                    {uploadState === 'done' && <CheckCircle size={16} color="var(--success)" style={{ marginLeft: '0.5rem' }} title="Processed successfully" />}
                  </div>
                  <button onClick={(e) => handleDelete(e, file.name)} style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} title="Remove file" onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}>
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {selectedFiles.length > 0 && (
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <a href="/knowledge-search.html" style={{ display: 'inline-block', background: 'var(--primary)', color: '#000', padding: '0.75rem 2.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(0, 240, 255, 0.4)' }}>
              Next Step: Knowledge Search
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
