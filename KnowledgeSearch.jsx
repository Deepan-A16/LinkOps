import { useState, useEffect } from 'react';
import {
  FileText, CheckCircle, Clock, Activity, ArrowRight, Search
} from 'lucide-react';

// ─── Helpers ─────────────────────────────────────────────────────────────────
const getFileType = (filename) => {
  const n = filename.toLowerCase();
  if (n.includes('sop') || n.includes('procedure')) return 'sop';
  if (n.includes('report') || n.includes('inspection')) return 'report';
  if (n.includes('manual') || n.includes('maintenance')) return 'manual';
  if (n.includes('safety') || n.includes('hazard')) return 'safety';
  if (n.includes('pid') || n.includes('diagram') || n.includes('schematic')) return 'diagram';
  if (n.endsWith('.png') || n.endsWith('.jpg') || n.endsWith('.jpeg')) return 'image';
  if (n.endsWith('.pdf')) return 'pdf';
  if (n.endsWith('.xlsx') || n.endsWith('.csv')) return 'spreadsheet';
  return 'general';
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function KnowledgeSearch() {
  const [files, setFiles] = useState([]);
  const [processingState, setProcessingState] = useState({});
  const [allDone, setAllDone] = useState(false);
  const [fileDetails, setFileDetails] = useState({});

  useEffect(() => {
    const saved = sessionStorage.getItem('docWorkspaceState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.selectedFiles && parsed.selectedFiles.length > 0) {
          setFiles(parsed.selectedFiles);
          const pState = {};
          parsed.selectedFiles.forEach(f => { pState[f.name] = 'pending'; });
          setProcessingState(pState);

          // Pre-compute random details ONCE so they never change on re-render
          const details = {};
          parsed.selectedFiles.forEach(f => {
            details[f.name] = [
              { label: 'Entities Extracted', value: Math.floor(Math.random() * 50) + 10 },
              { label: 'Risk Level', value: Math.random() > 0.5 ? 'Medium' : 'Low' },
              { label: 'Compliance Tags', value: 'OSHA, ISO-9001' }
            ];
          });
          setFileDetails(details);

          parsed.selectedFiles.forEach((f, idx) => {
            setTimeout(() => {
              setProcessingState(prev => {
                const next = { ...prev, [f.name]: 'done' };
                if (Object.values(next).every(v => v === 'done')) setAllDone(true);
                return next;
              });
            }, (idx + 1) * 1500);
          });
        }
      } catch (e) {}
    }
  }, []);

  const getMockSummary = (filename) => {
    if (filename.toLowerCase().includes('sop')) return 'Standard Operating Procedure processed. Extracted 14 sequential steps, 3 safety warnings, and linked to telemetry rules.';
    if (filename.toLowerCase().includes('report')) return 'Inspection Report parsed. Identified 2 critical anomalies in the pressure system and updated risk parameters.';
    if (filename.toLowerCase().endsWith('.png') || filename.toLowerCase().endsWith('.jpg')) return 'Visual media analyzed. Extracted OCR text and identified schematic diagrams for internal mapping.';
    return 'General operational document successfully indexed for semantic extraction and compliance verification.';
  };

  const getMockDetails = (filename) => fileDetails[filename] || [
    { label: 'Entities Extracted', value: 24 },
    { label: 'Risk Level', value: 'Medium' },
    { label: 'Compliance Tags', value: 'OSHA, ISO-9001' }
  ];

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '2rem', gap: '1.5rem' }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Knowledge Summaries</h1>
      </div>

      {/* ── Document Summaries Panel (Full Width) ── */}
      <div className="glass-panel" style={{ padding: '2rem', overflow: 'auto', flex: 1 }}>
        {files.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <Search size={48} color="var(--text-muted)" style={{ margin: '0 auto 1.5rem', display: 'block', opacity: 0.4 }} />
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>No files were uploaded in the Document Workspace.</p>
            <a
              href="/document-workspace.html"
              style={{
                display: 'inline-block', background: 'var(--primary)', color: '#000',
                padding: '0.75rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold'
              }}
            >
              Go to Workspace
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '1rem' }}>
              Series-wise processing summary of your uploaded documents.
            </p>

            {files.map((file, idx) => {
              const status = processingState[file.name] || 'pending';
              const isDone = status === 'done';
              return (
                <div key={idx} style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isDone ? 'rgba(0,240,255,0.15)' : 'rgba(255,255,255,0.05)'}`,
                  borderRadius: '12px', padding: '1.5rem',
                  display: 'flex', gap: '1.5rem',
                  opacity: isDone ? 1 : 0.55,
                  transition: 'all 0.5s ease',
                  boxShadow: isDone ? '0 4px 24px rgba(0,240,255,0.08)' : 'none'
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '8px', flexShrink: 0,
                    background: isDone ? 'rgba(0,240,255,0.1)' : 'rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {isDone ? <CheckCircle size={24} color="var(--primary)" /> : <Clock size={24} color="var(--text-muted)" />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
                      <FileText size={16} color="var(--primary)" /> {file.name}
                    </h3>
                    {isDone ? (
                      <div style={{ marginTop: '0.75rem' }}>
                        <p style={{ color: '#d1d5db', marginBottom: '1rem', lineHeight: '1.6', fontSize: '0.9rem' }}>
                          {getMockSummary(file.name)}
                        </p>
                        <div style={{
                          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem',
                          background: 'rgba(0,0,0,0.3)', padding: '0.85rem', borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                          {getMockDetails(file.name).map((detail, i) => (
                            <div key={i}>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{detail.label}</div>
                              <div style={{ fontWeight: '600', color: 'var(--primary)', fontSize: '1rem' }}>{detail.value}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.9rem' }}>
                        <Activity size={16} /> Processing document contents...
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Next Step Button */}
            {allDone && (
              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <a
                  href="/telemetry-monitor.html"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                    background: 'var(--primary)', color: '#000',
                    padding: '1rem 2.5rem', borderRadius: '8px', textDecoration: 'none',
                    fontWeight: 'bold', fontSize: '1.05rem', transition: 'all 0.2s',
                    boxShadow: '0 4px 14px rgba(0,240,255,0.4)'
                  }}
                >
                  Next Step: Document Intelligence <ArrowRight size={20} />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
