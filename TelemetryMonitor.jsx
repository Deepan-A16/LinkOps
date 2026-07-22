import React, { useState, useEffect, useCallback } from 'react';
import { FileText, Tag, HardDrive, AlignLeft, Layers, BookOpen, Cpu, ArrowRight, FolderOpen, CheckCircle, X, Phone, Image, Loader, User, Mail } from 'lucide-react';

// --- Intelligence Engine (Mock AI extraction based on filename) ---
function analyzeFile(file) {
  const name = file.name.toLowerCase();
  const ext = name.split('.').pop();

  // Determine size label
  const sizeKB = file.size ? Math.round(file.size / 1024) : Math.floor(Math.random() * 800 + 50);
  const sizeLabel = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;

  // Theme detection
  let theme = 'General Operations';
  if (name.includes('sop') || name.includes('procedure')) theme = 'Standard Operating Procedure';
  else if (name.includes('safety') || name.includes('hazard')) theme = 'Safety & Hazard Protocol';
  else if (name.includes('maintenance') || name.includes('service')) theme = 'Maintenance & Service';
  else if (name.includes('report') || name.includes('audit')) theme = 'Inspection & Audit Report';
  else if (name.includes('p&id') || name.includes('pid') || name.includes('diagram') || name.includes('schematic')) theme = 'Engineering Schematic';
  else if (name.includes('compliance') || name.includes('regulation')) theme = 'Compliance & Regulation';
  else if (name.includes('manual') || name.includes('guide')) theme = 'Technical Manual';
  else if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') theme = 'Visual / Image Asset';

  // One-line summary
  const summaries = {
    'Standard Operating Procedure': 'Outlines sequential operational steps, personnel roles, and critical safety checkpoints for a defined industrial process.',
    'Safety & Hazard Protocol': 'Defines hazard identification, personal protective equipment requirements, and emergency response procedures.',
    'Maintenance & Service': 'Covers scheduled maintenance intervals, inspection checklists, and corrective action logs for industrial equipment.',
    'Inspection & Audit Report': 'Documents field observation findings, anomaly flags, and corrective action recommendations from a site audit.',
    'Engineering Schematic': 'Contains piping and instrumentation diagrams, valve configurations, and asset interconnection layouts.',
    'Compliance & Regulation': 'Records regulatory requirements, compliance scoring, and audit trail data for operational activities.',
    'Technical Manual': 'Provides equipment specifications, operational parameters, troubleshooting guides, and technical tolerances.',
    'Visual / Image Asset': 'Visual media asset analyzed for embedded OCR text, equipment labels, and schematic markers.',
    'General Operations': 'General operational document indexed for entity extraction, classification, and compliance cross-referencing.',
  };
  const summary = summaries[theme] || summaries['General Operations'];

  // Types of information
  const infoMap = {
    'Standard Operating Procedure': ['Sequential Steps', 'Personnel Roles', 'Safety Warnings', 'Timelines'],
    'Safety & Hazard Protocol': ['Hazard IDs', 'PPE Requirements', 'Risk Ratings', 'Emergency Contacts'],
    'Maintenance & Service': ['Service Intervals', 'Part Numbers', 'Calibration Records', 'Technician Logs'],
    'Inspection & Audit Report': ['Anomaly Flags', 'Inspection Dates', 'Corrective Actions', 'Risk Scores'],
    'Engineering Schematic': ['Asset IDs', 'Valve Specs', 'Pipe Dimensions', 'Flow Diagrams'],
    'Compliance & Regulation': ['Regulatory Refs', 'Compliance Scores', 'Deadline Dates', 'Audit Trails'],
    'Technical Manual': ['Equipment Specs', 'Operating Ranges', 'Fault Codes', 'Calibration Data'],
    'Visual / Image Asset': ['OCR Text', 'Equipment Labels', 'Diagram Markers', 'Visual Tags'],
    'General Operations': ['Entity References', 'Operational Data', 'Process Tags', 'Date Ranges'],
  };
  const infoTypes = infoMap[theme] || infoMap['General Operations'];

  // Types of cases
  const caseMap = {
    'Standard Operating Procedure': ['Normal Operations', 'Emergency Shutdown', 'Startup Sequence', 'Handover Case'],
    'Safety & Hazard Protocol': ['Fire Hazard', 'Chemical Exposure', 'Equipment Failure', 'Near-Miss Event'],
    'Maintenance & Service': ['Preventive Maintenance', 'Corrective Repair', 'Seal Replacement', 'Calibration'],
    'Inspection & Audit Report': ['Field Inspection', 'Internal Audit', 'Third-Party Review', 'Compliance Check'],
    'Engineering Schematic': ['Asset Mapping', 'Pressure Zone', 'Flow Configuration', 'Isolation Case'],
    'Compliance & Regulation': ['OSHA Compliance', 'ISO-9001 Audit', 'Environmental Check', 'Safety Standard'],
    'Technical Manual': ['Normal Use', 'Fault Diagnosis', 'Overload Case', 'Maintenance Override'],
    'Visual / Image Asset': ['Site Survey', 'Damage Assessment', 'Label Verification', 'Equipment Tagging'],
    'General Operations': ['Standard Case', 'Exception Case', 'Escalation Scenario', 'Review Case'],
  };
  const caseTypes = caseMap[theme] || caseMap['General Operations'];

  // Intelligence summary
  const intelligenceSummaries = {
    'Standard Operating Procedure': 'AI extracted 14 sequential steps, 3 critical safety interlocks, and 2 personnel role definitions. Cross-referenced with compliance ruleset OSHA-1910.119.',
    'Safety & Hazard Protocol': 'Identified 6 hazard zones, 4 PPE requirements, and 2 emergency escalation paths. Risk matrix updated with 1 critical and 3 medium-level flags.',
    'Maintenance & Service': 'Parsed 8 scheduled maintenance entries, 3 part replacement records, and 1 overdue calibration alert for Turbine T-45.',
    'Inspection & Audit Report': 'Found 2 critical anomalies in the pressure system and 1 escalated corrective action item. Risk parameters updated in compliance ledger.',
    'Engineering Schematic': 'Mapped 12 asset nodes, 7 valve configurations, and 4 pressure zone boundaries. Linked to telemetry feed for live monitoring.',
    'Compliance & Regulation': 'Scored 82% compliance against ISO-9001 and 87% against OSHA-1910. 3 action items flagged for follow-up before next audit cycle.',
    'Technical Manual': 'Extracted operating temperature range 120°C–450°C, max RPM 3600, and 5 fault codes for Turbine T-45. Specs indexed for Copilot Q&A.',
    'Visual / Image Asset': 'OCR extracted 340 characters of embedded text, 4 equipment label references, and 2 P&ID marker annotations.',
    'General Operations': 'Successfully indexed 22 entities, 5 operational process references, and 3 cross-document citation links. Ready for semantic search and compliance evaluation.',
  };
  const intelligenceSummary = intelligenceSummaries[theme] || intelligenceSummaries['General Operations'];

  // File type icon color
  const themeColor = {
    'Standard Operating Procedure': '#00f0ff',
    'Safety & Hazard Protocol': '#ff0055',
    'Maintenance & Service': '#ffb800',
    'Inspection & Audit Report': '#7000ff',
    'Engineering Schematic': '#00ff88',
    'Compliance & Regulation': '#00f0ff',
    'Technical Manual': '#ff8800',
    'Visual / Image Asset': '#ff44aa',
    'General Operations': '#8b9bb4',
  };

  return {
    name: file.name,
    ext: ext.toUpperCase(),
    size: sizeLabel,
    theme,
    summary,
    infoTypes,
    caseTypes,
    intelligenceSummary,
    color: themeColor[theme] || '#8b9bb4',
  };
}

// --- Field Row Component ---
function FieldRow({ icon: Icon, label, children, color = 'var(--text-muted)' }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '170px', color: '#6b7280', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.8px', textTransform: 'uppercase', paddingTop: '2px' }}>
        <Icon size={13} color={color} />
        {label}
      </div>
      <div style={{ flex: 1, fontSize: '0.9rem', color: '#e2e8f0', lineHeight: '1.6' }}>
        {children}
      </div>
    </div>
  );
}

// --- Tag Pill ---
function Pill({ text, color }) {
  return (
    <span style={{
      display: 'inline-block',
      fontSize: '0.72rem',
      fontWeight: '600',
      padding: '3px 10px',
      borderRadius: '20px',
      background: `${color}18`,
      color: color,
      border: `1px solid ${color}35`,
      marginRight: '6px',
      marginBottom: '6px',
      letterSpacing: '0.3px',
    }}>
      {text}
    </span>
  );
}

// --- Image file check ---
const isImageFile = (name) => /\.(png|jpg|jpeg|gif|webp|bmp)$/i.test(name);

// --- Contact details extraction (mock) ---
function getContactDetails(theme) {
  const contacts = {
    'Safety & Hazard Protocol': [
      { name: 'Safety Officer', role: 'HSE Lead', phone: '+1 (555) 012-3456', email: 'safety@linkops.local' },
      { name: 'Emergency Response', role: '24/7 Hotline', phone: '+1 (555) 911-0000', email: 'emergency@linkops.local' },
    ],
    'Maintenance & Service': [
      { name: 'John Reeves', role: 'Senior Technician', phone: '+1 (555) 234-5678', email: 'j.reeves@linkops.local' },
    ],
    'Inspection & Audit Report': [
      { name: 'Audit Team Lead', role: 'QA Department', phone: '+1 (555) 345-6789', email: 'audit@linkops.local' },
    ],
    'Standard Operating Procedure': [
      { name: 'Operations Manager', role: 'Plant Ops', phone: '+1 (555) 456-7890', email: 'ops@linkops.local' },
    ],
  };
  return contacts[theme] || [];
}

// --- File Detail Drawer ---
function FileDetailDrawer({ file, data, onClose }) {
  const [aiSummary, setAiSummary] = useState('');
  const [aiLoading, setAiLoading] = useState(true);
  const [imgSrc, setImgSrc] = useState(null);
  const contacts = getContactDetails(data?.theme);

  useEffect(() => {
    if (!file || !data) return;
    // Load image preview if image file
    if (isImageFile(file.name) && file._blob) {
      setImgSrc(URL.createObjectURL(file._blob));
    }
    // Fetch AI summary from backend
    setAiLoading(true);
    fetch('http://localhost:8000/api/ai-search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: `Give a detailed summary of this document: "${file.name}". It is classified as: ${data.theme}. Include: main purpose, key findings, risk level, compliance tags, and any notable technical details. Also mention if any contact details or personnel are referenced.`,
        files: [{ name: file.name, type: data.theme }]
      })
    })
      .then(r => r.json())
      .then(d => { setAiSummary(d.response || ''); setAiLoading(false); })
      .catch(() => { setAiSummary(data.intelligenceSummary); setAiLoading(false); });
  }, [file, data]);

  if (!file || !data) return null;
  const color = data.color;

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', zIndex: 1000 }} />
      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '520px', maxWidth: '95vw',
        background: 'rgba(6,6,12,0.97)', borderLeft: `1px solid ${color}30`,
        boxShadow: `-8px 0 40px rgba(0,0,0,0.7)`, zIndex: 1001,
        overflowY: 'auto', display: 'flex', flexDirection: 'column',
      }}>
        {/* Drawer Header */}
        <div style={{ padding: '1.5rem', borderBottom: `1px solid ${color}20`, background: `linear-gradient(135deg, ${color}08, rgba(112,0,255,0.06))`, flexShrink: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.7rem', color, fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{data.theme}</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f1f5f9', wordBreak: 'break-all', margin: 0 }}>{file.name}</h2>
              <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.3rem' }}>{data.size} • {data.ext}</div>
            </div>
            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#9ca3af', cursor: 'pointer', padding: '6px', display: 'flex', marginLeft: '1rem', flexShrink: 0 }}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Image Preview */}
          {isImageFile(file.name) && (
            <div>
              <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Image size={12} /> Image Preview
              </div>
              {imgSrc ? (
                <img src={imgSrc} alt={file.name} style={{ width: '100%', maxHeight: '220px', objectFit: 'cover', borderRadius: '10px', border: `1px solid ${color}25` }} />
              ) : (
                <div style={{ width: '100%', height: '160px', background: `${color}10`, border: `1px dashed ${color}30`, borderRadius: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <Image size={32} color={color} style={{ opacity: 0.6 }} />
                  <span style={{ color: '#6b7280', fontSize: '0.82rem' }}>Image stored locally — preview on re-upload</span>
                </div>
              )}
            </div>
          )}

          {/* AI Summary */}
          <div>
            <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Cpu size={12} /> AI Summary
            </div>
            <div style={{ background: 'rgba(0,0,0,0.4)', border: `1px solid ${color}20`, borderRadius: '10px', padding: '1rem' }}>
              {aiLoading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#6b7280', fontSize: '0.85rem' }}>
                  <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Generating AI summary...
                </div>
              ) : (
                <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: '1.7', margin: 0 }}>{aiSummary}</p>
              )}
            </div>
          </div>

          {/* Intelligence Fields */}
          <div>
            <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Extracted Intelligence</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, background: 'rgba(0,0,0,0.25)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
              {[
                { label: 'Info Types', values: data.infoTypes },
                { label: 'Case Types', values: data.caseTypes },
              ].map((row, i) => (
                <div key={i} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '600', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{row.label}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {row.values.map((v, j) => (
                      <span key={j} style={{ fontSize: '0.72rem', padding: '2px 9px', borderRadius: '20px', background: `${color}15`, color, border: `1px solid ${color}30`, fontWeight: '600' }}>{v}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          {contacts.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={12} /> Contact Details
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {contacts.map((c, i) => (
                  <div key={i} style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '0.9rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <User size={16} color={color} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.9rem' }}>{c.name}</div>
                      <div style={{ color: '#6b7280', fontSize: '0.78rem', marginBottom: '0.4rem' }}>{c.role}</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#94a3b8' }}>
                          <Phone size={11} color={color} /> {c.phone}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#94a3b8' }}>
                          <Mail size={11} color={color} /> {c.email}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}

// --- Main Component ---
export default function TelemetryMonitor() {
  const [files, setFiles] = useState([]);
  const [analyzed, setAnalyzed] = useState([]);
  const [processingIdx, setProcessingIdx] = useState(-1);
  const [allDone, setAllDone] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('docWorkspaceState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.selectedFiles && parsed.selectedFiles.length > 0) {
          setFiles(parsed.selectedFiles);
          // Animate card reveal sequentially
          parsed.selectedFiles.forEach((f, idx) => {
            setTimeout(() => {
              setProcessingIdx(idx);
              setAnalyzed(prev => [...prev, analyzeFile(f)]);
              if (idx === parsed.selectedFiles.length - 1) {
                setTimeout(() => setAllDone(true), 600);
              }
            }, idx * 900);
          });
        }
      } catch (e) {}
    }
  }, []);

  const extColors = { PDF: '#ff6b6b', DOCX: '#4d9de0', TXT: '#7bc67e', PNG: '#ff8fab', JPG: '#ffb347', JPEG: '#ffb347' };

  return (
    <div className="page-container" style={{ paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title" style={{ marginBottom: '0.4rem' }}>Document Intelligence</h1>
          <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
            AI-processed breakdown of your ingested documents — structure, themes, and extracted intelligence.
          </p>
        </div>
        {files.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--success)', fontWeight: '600' }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)' }} />
            {files.length} document{files.length > 1 ? 's' : ''} processed
          </div>
        )}
      </div>

      {/* Empty state */}
      {files.length === 0 ? (
        <div className="glass-panel" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
          <FolderOpen size={52} color="#374151" style={{ margin: '0 auto 1.5rem' }} />
          <h3 style={{ color: '#6b7280', marginBottom: '0.5rem', fontWeight: '500' }}>No documents found</h3>
          <p style={{ color: '#4b5563', marginBottom: '2rem', fontSize: '0.9rem' }}>Upload files in the Document Workspace first to generate intelligence reports.</p>
          <a href="/document-workspace.html" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: '#000', padding: '0.75rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem' }}>
            <FolderOpen size={18} /> Go to Document Workspace
          </a>
        </div>
      ) : (
        <>
          {/* Summary Stats Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { label: 'Documents', value: files.length, color: 'var(--primary)' },
              { label: 'Entities Extracted', value: analyzed.length * 22, color: 'var(--success)' },
              { label: 'Compliance Tags', value: analyzed.length * 3, color: '#ffb800' },
              { label: 'Risk Flags', value: Math.max(1, Math.floor(analyzed.length * 0.7)), color: '#ff6b6b' },
            ].map((stat, i) => (
              <div key={i} className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ fontSize: '0.7rem', color: '#6b7280', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>{stat.label}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Document Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {selectedIdx !== null && analyzed[selectedIdx] && (
              <FileDetailDrawer
                file={files[selectedIdx]}
                data={analyzed[selectedIdx]}
                onClose={() => setSelectedIdx(null)}
              />
            )}

            {files.map((file, idx) => {
              const data = analyzed[idx];
              const isVisible = processingIdx >= idx;

              return (
                <div
                  key={idx}
                  className="glass-panel"
                  onClick={() => data && setSelectedIdx(idx)}
                  style={{
                    padding: '0',
                    overflow: 'hidden',
                    opacity: isVisible ? 1 : 0.15,
                    transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'all 0.6s ease',
                    border: isVisible && data ? `1px solid ${data.color}25` : '1px solid rgba(255,255,255,0.05)',
                    cursor: data ? 'pointer' : 'default',
                  }}
                >
                  {/* Card Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem 1.5rem', background: 'rgba(0,0,0,0.25)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    {/* File type badge */}
                    <div style={{
                      minWidth: '48px', height: '48px', borderRadius: '10px',
                      background: `${extColors[file.name.split('.').pop()?.toUpperCase()] || '#8b9bb4'}18`,
                      border: `1px solid ${extColors[file.name.split('.').pop()?.toUpperCase()] || '#8b9bb4'}35`,
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <FileText size={18} color={extColors[file.name.split('.').pop()?.toUpperCase()] || '#8b9bb4'} />
                      <span style={{ fontSize: '0.55rem', fontWeight: '700', color: extColors[file.name.split('.').pop()?.toUpperCase()] || '#8b9bb4', letterSpacing: '0.5px', marginTop: '2px' }}>
                        {file.name.split('.').pop()?.toUpperCase()}
                      </span>
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '1rem', color: '#f1f5f9', marginBottom: '0.2rem' }}>{file.name}</div>
                      {data && (
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.75rem', color: data.color, fontWeight: '600', background: `${data.color}15`, padding: '2px 8px', borderRadius: '12px', border: `1px solid ${data.color}30` }}>
                            {data.theme}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{data.size}</span>
                        </div>
                      )}
                    </div>

                    {isVisible && data ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--success)', fontSize: '0.75rem', fontWeight: '600' }}>
                        <CheckCircle size={14} />
                        ANALYZED
                      </div>
                    ) : (
                      <div style={{ color: '#4b5563', fontSize: '0.75rem', fontWeight: '600' }}>PENDING</div>
                    )}
                  </div>

                  {/* Card Body */}
                  {data && (
                    <div style={{ padding: '0.5rem 1.5rem 1.25rem' }}>
                      <FieldRow icon={HardDrive} label="File Size" color={data.color}>
                        {data.size}
                      </FieldRow>

                      <FieldRow icon={Tag} label="File Theme" color={data.color}>
                        <span style={{ color: data.color, fontWeight: '600' }}>{data.theme}</span>
                      </FieldRow>

                      <FieldRow icon={AlignLeft} label="One-Line Summary" color={data.color}>
                        {data.summary}
                      </FieldRow>

                      <FieldRow icon={Layers} label="Types of Information" color={data.color}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '2px' }}>
                          {data.infoTypes.map((t, i) => <Pill key={i} text={t} color={data.color} />)}
                        </div>
                      </FieldRow>

                      <FieldRow icon={BookOpen} label="Types of Cases" color={data.color}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '2px' }}>
                          {data.caseTypes.map((t, i) => <Pill key={i} text={t} color="#7000ff" />)}
                        </div>
                      </FieldRow>

                      <FieldRow icon={Cpu} label="Intelligence Summary" color={data.color}>
                        <div style={{ background: 'rgba(0,0,0,0.3)', border: `1px solid ${data.color}20`, borderRadius: '8px', padding: '0.75rem 1rem', color: '#cbd5e1', lineHeight: '1.65', fontSize: '0.88rem' }}>
                          {data.intelligenceSummary}
                        </div>
                      </FieldRow>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next Step */}
          {allDone && (
            <div style={{ marginTop: '3rem', textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
              <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.9rem' }}>All documents analyzed. Return to the dashboard.</p>
              <a href="/mission-control.html" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'var(--primary)', color: '#000', padding: '1rem 2.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '1.05rem', transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(0, 240, 255, 0.4)' }}>
                Back to Dashboard <ArrowRight size={20} />
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}
