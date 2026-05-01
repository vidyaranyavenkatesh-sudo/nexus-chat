import React, { useState } from 'react';

const SERVER_TEMPLATES = [
  { name: 'Gaming', icon: '🎮', color: '#5b6ef5' },
  { name: 'Study Group', icon: '📚', color: '#3ba55d' },
  { name: 'Music', icon: '🎵', color: '#e91e8c' },
  { name: 'Tech', icon: '💻', color: '#00bcd4' },
  { name: 'Art', icon: '🎨', color: '#ff5722' },
  { name: 'Sports', icon: '⚽', color: '#faa81a' },
  { name: 'Custom', icon: '✨', color: '#9b59b6' },
];

export default function CreateServerModal({ onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const handleCreate = () => {
    if (!name.trim()) return;
    const tmpl = selected || SERVER_TEMPLATES[6];
    onCreate({
      name: name.trim(),
      icon: tmpl.icon,
      iconColor: tmpl.color,
      description: desc.trim() || `Welcome to ${name.trim()}!`,
      channels: [
        { id: `ch-${Date.now()}-1`, name: 'general', type: 'text', description: 'General chat', unread: 0 },
        { id: `ch-${Date.now()}-2`, name: 'announcements', type: 'text', description: 'Announcements', unread: 0 },
        { id: `ch-${Date.now()}-3`, name: 'General Voice', type: 'voice', description: '', unread: 0 },
      ],
      categories: [
        { id: `cat-${Date.now()}-1`, name: 'Text Channels', channels: [`ch-${Date.now()}-1`, `ch-${Date.now()}-2`] },
        { id: `cat-${Date.now()}-2`, name: 'Voice Channels', channels: [`ch-${Date.now()}-3`] },
      ],
      roles: ['Admin', 'Member'],
      members: ['me'],
      memberCount: 1,
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, animation: 'fadeIn 0.15s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 440, background: '#18191c', borderRadius: 14,
          overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          animation: 'popIn 0.2s ease',
        }}
      >
        {/* Header */}
        <div style={{ padding: '24px 24px 0', textAlign: 'center' }}>
          <button onClick={onClose} style={{ position: 'absolute', right: 16, top: 16, fontSize: 20, color: 'var(--text-muted)' }}>✕</button>
          <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
            {step === 1 ? 'Create Your Server' : 'Customize Your Server'}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
            {step === 1 ? 'Choose a template to get started' : 'Give your server a name and description'}
          </div>
        </div>

        <div style={{ padding: '0 24px 24px' }}>
          {step === 1 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
                {SERVER_TEMPLATES.map((t, i) => (
                  <div
                    key={i}
                    onClick={() => { setSelected(t); setStep(2); }}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                      padding: '16px 8px', borderRadius: 10, cursor: 'pointer',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-light)', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.border = `1px solid ${t.color}`; e.currentTarget.style.background = 'var(--bg-hover)'; }}
                    onMouseLeave={e => { e.currentTarget.style.border = '1px solid var(--border)'; e.currentTarget.style.background = 'var(--bg-light)'; }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 12,
                      background: t.color, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 24,
                    }}>{t.icon}</div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>{t.name}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {selected && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--bg-light)', borderRadius: 10, marginBottom: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: selected.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{selected.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{selected.name} Template</div>
                    <button onClick={() => setStep(1)} style={{ fontSize: 12, color: 'var(--accent)' }}>Change template</button>
                  </div>
                </div>
              )}

              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: 6 }}>
                  Server Name *
                </label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="My Awesome Server"
                  autoFocus
                  style={{
                    width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
                    border: '1px solid var(--border)', borderRadius: 8, padding: '10px 12px', fontSize: 14,
                  }}
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: 6 }}>
                  Description
                </label>
                <textarea
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="What's this server about?"
                  style={{
                    width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
                    border: '1px solid var(--border)', borderRadius: 8, padding: '10px 12px', fontSize: 14,
                    resize: 'none', minHeight: 80, lineHeight: 1.5,
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setStep(1)} style={{
                  flex: 1, padding: '10px', background: 'var(--bg-light)', color: 'var(--text-secondary)',
                  borderRadius: 8, fontSize: 14, fontWeight: 600, border: '1px solid var(--border)',
                }}>Back</button>
                <button onClick={handleCreate} disabled={!name.trim()} style={{
                  flex: 2, padding: '10px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  background: name.trim() ? 'var(--accent)' : 'var(--bg-light)',
                  color: name.trim() ? '#fff' : 'var(--text-muted)',
                  transition: 'all 0.15s',
                }}>Create Server 🚀</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
