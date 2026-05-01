import React, { useState } from 'react';
import { DECORATIONS, STATUS_LABELS, STATUSES } from '../data/initialData';
import Avatar from './Avatar';

const STATUS_COLORS = { online: '#3ba55d', idle: '#faa81a', dnd: '#ed4245', invisible: '#5a637a' };

const SETTINGS_TABS = ['My Account', 'Profile', 'Appearance', 'Notifications', 'Privacy', 'Keybinds', 'About'];

export default function SettingsModal({ me, onClose, onUpdateMe, onStatusChange, muted, deafened, onMute, onDeafen }) {
  const [tab, setTab] = useState('My Account');
  const [username, setUsername] = useState(me.username);
  const [bio, setBio] = useState(me.bio || '');
  const [notifs, setNotifs] = useState({ all: true, mentions: true, dms: true, sounds: true });

  const handleSave = () => {
    onUpdateMe({ username: username.trim() || me.username, bio });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
      display: 'flex', zIndex: 1000, animation: 'fadeIn 0.15s ease',
    }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: '#111216', padding: '20px 8px', overflowY: 'auto', flexShrink: 0 }}>
        <div style={{ padding: '0 8px 12px', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>User Settings</div>
        {SETTINGS_TABS.map(t => (
          <div
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '8px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 14,
              color: tab === t ? 'var(--text-primary)' : 'var(--text-muted)',
              background: tab === t ? 'var(--bg-hover)' : 'transparent',
              fontWeight: tab === t ? 600 : 400, transition: 'all 0.12s', marginBottom: 2,
            }}
            onMouseEnter={e => { if (tab !== t) e.currentTarget.style.background = 'var(--bg-light)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { if (tab !== t) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
          >
            {t}
          </div>
        ))}
        <div style={{ margin: '12px 0', height: 1, background: 'var(--border)' }} />
        <div
          onClick={onClose}
          style={{
            padding: '8px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 14,
            color: 'var(--red)', transition: 'all 0.12s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(237,66,69,0.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
        >
          Log Out
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, background: 'var(--bg-mid)', overflowY: 'auto', padding: '32px 40px', position: 'relative' }}>
        <button onClick={onClose} style={{
          position: 'fixed', top: 20, right: 20, width: 36, height: 36, borderRadius: '50%',
          background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, color: 'var(--text-secondary)',
        }}>✕</button>

        <div style={{ maxWidth: 600 }}>
          {tab === 'My Account' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>My Account</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  <Avatar user={me} size={60} showStatus showDeco />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>{me.username}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{me.username}{me.tag}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Field label="Username">
                    <input value={username} onChange={e => setUsername(e.target.value)}
                      style={{ width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px', fontSize: 14 }} />
                  </Field>
                </div>
                <button onClick={handleSave} style={{ marginTop: 16, padding: '8px 20px', background: 'var(--accent)', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 600 }}>Save Changes</button>
              </div>

              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Voice & Audio</h3>
                <ToggleRow label="Mute Microphone" value={muted} onChange={onMute} />
                <ToggleRow label="Deafen (mute output)" value={deafened} onChange={onDeafen} />
              </div>
            </div>
          )}

          {tab === 'Profile' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Profile</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <Field label="About Me">
                  <textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell everyone about yourself..."
                    style={{ width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px', fontSize: 14, resize: 'none', minHeight: 100, lineHeight: 1.5 }} />
                </Field>
                <button onClick={handleSave} style={{ marginTop: 12, padding: '8px 20px', background: 'var(--accent)', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 600 }}>Save</button>
              </div>

              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Status</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {STATUSES.map(s => (
                    <button key={s} onClick={() => onStatusChange(s)} style={{
                      display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 8,
                      background: me.status === s ? 'var(--accent-muted)' : 'var(--bg-light)',
                      border: me.status === s ? '1px solid var(--accent)' : '1px solid var(--border)',
                      color: 'var(--text-primary)', fontSize: 13, fontWeight: me.status === s ? 700 : 400,
                    }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: STATUS_COLORS[s] }} />
                      {STATUS_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'Appearance' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Avatar Decorations</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {DECORATIONS.map(d => {
                  const isSelected = me.decoration === d.id;
                  return (
                    <div key={d.id} onClick={() => onUpdateMe({ decoration: d.id })}
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                        padding: 14, borderRadius: 10, cursor: 'pointer',
                        border: `2px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
                        background: isSelected ? 'var(--accent-muted)' : 'var(--bg-light)', transition: 'all 0.15s',
                      }}>
                      <Avatar user={{ ...me, decoration: d.id }} size={48} showDeco />
                      <span style={{ fontSize: 11, fontWeight: 600, color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}>{d.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'Notifications' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Notifications</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <ToggleRow label="All Messages" value={notifs.all} onChange={() => setNotifs(p => ({ ...p, all: !p.all }))} />
                <ToggleRow label="Only @Mentions" value={notifs.mentions} onChange={() => setNotifs(p => ({ ...p, mentions: !p.mentions }))} />
                <ToggleRow label="Direct Messages" value={notifs.dms} onChange={() => setNotifs(p => ({ ...p, dms: !p.dms }))} />
                <ToggleRow label="Notification Sounds" value={notifs.sounds} onChange={() => setNotifs(p => ({ ...p, sounds: !p.sounds }))} />
              </div>
            </div>
          )}

          {tab === 'Privacy' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Privacy & Safety</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 20 }}>
                <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>
                  🔒 Your data is stored locally in your browser. No data is sent to any server.
                  <br /><br />
                  🎉 All features are completely free — no subscriptions, no ads, no data selling.
                </div>
              </div>
            </div>
          )}

          {tab === 'Keybinds' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Keyboard Shortcuts</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, overflow: 'hidden' }}>
                {[
                  ['Send Message', 'Enter'],
                  ['New Line', 'Shift + Enter'],
                  ['Cancel Edit', 'Escape'],
                  ['Upload File', 'Ctrl + U'],
                  ['Search', 'Ctrl + F'],
                ].map(([action, key]) => (
                  <div key={action} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{action}</span>
                    <kbd style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: 4, padding: '3px 8px', fontSize: 12, color: 'var(--text-primary)', fontFamily: 'monospace' }}>{key}</kbd>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'About' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>About Nexus Chat</h2>
              <div style={{ background: 'var(--bg-dark)', borderRadius: 12, padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Nexus Chat</div>
                <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Version 1.0.0</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, marginTop: 16 }}>
                  A feature-rich chat platform.<br />
                  Unlimited servers, unlimited groups, all features free.<br />
                  Avatar decorations, DMs, voice channels, reactions & more.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
      <div onClick={onChange} style={{
        width: 42, height: 24, borderRadius: 12, background: value ? 'var(--accent)' : 'var(--bg-light)',
        position: 'relative', cursor: 'pointer', transition: 'background 0.2s', border: '1px solid var(--border)',
      }}>
        <div style={{
          position: 'absolute', top: 2, left: value ? 20 : 2,
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
        }} />
      </div>
    </div>
  );
}
