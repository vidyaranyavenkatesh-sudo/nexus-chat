import React from 'react';
import Avatar from './Avatar';
import { DECORATIONS, AVATARS_COLORS, STATUS_LABELS } from '../data/initialData';

const STATUS_COLORS = { online: '#3ba55d', idle: '#faa81a', dnd: '#ed4245', invisible: '#5a637a', offline: '#5a637a' };

export default function ProfileModal({ user, isMe, onClose, onUpdateMe }) {
  const [tab, setTab] = React.useState('profile');
  const [editBio, setEditBio] = React.useState(user?.bio || '');
  const [editUsername, setEditUsername] = React.useState(user?.username || '');

  if (!user) return null;

  const handleSave = () => {
    if (isMe && onUpdateMe) {
      onUpdateMe({ bio: editBio, username: editUsername.trim() || user.username });
    }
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
          width: 360, background: '#18191c', borderRadius: 14,
          overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          animation: 'popIn 0.2s ease',
        }}
      >
        {/* Banner */}
        <div style={{
          height: 80,
          background: `linear-gradient(135deg, ${user.avatarColor?.bg || '#5b6ef5'}, #22262f)`,
          position: 'relative',
        }}>
          <button onClick={onClose} style={{
            position: 'absolute', top: 10, right: 10, fontSize: 18,
            color: 'rgba(255,255,255,0.7)', width: 28, height: 28, borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.3)',
          }}>✕</button>
        </div>

        {/* Avatar */}
        <div style={{ padding: '0 16px', marginTop: -24, position: 'relative' }}>
          <div style={{
            display: 'inline-block',
            background: '#18191c', borderRadius: '50%', padding: 4,
          }}>
            <Avatar user={user} size={80} showStatus showDeco />
          </div>
        </div>

        {/* Tabs (only for Me) */}
        {isMe && (
          <div style={{ display: 'flex', gap: 0, padding: '8px 16px 0', borderBottom: '1px solid var(--border)' }}>
            {['profile', 'decoration', 'appearance'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: '8px 14px', fontSize: 13, fontWeight: tab === t ? 700 : 400,
                color: tab === t ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent',
                background: 'none', transition: 'all 0.15s', textTransform: 'capitalize',
              }}>{t}</button>
            ))}
          </div>
        )}

        <div style={{ padding: 16, maxHeight: 420, overflowY: 'auto' }}>
          {/* Profile Tab or non-me view */}
          {(tab === 'profile' || !isMe) && (
            <>
              <div style={{ marginBottom: 12 }}>
                {isMe ? (
                  <input
                    value={editUsername}
                    onChange={e => setEditUsername(e.target.value)}
                    style={{
                      fontSize: 20, fontWeight: 800, background: 'var(--bg-input)',
                      color: 'var(--text-primary)', border: '1px solid var(--border)',
                      borderRadius: 6, padding: '4px 8px', width: '100%',
                    }}
                  />
                ) : (
                  <div style={{ fontSize: 20, fontWeight: 800 }}>{user.username}</div>
                )}
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{user.username}{user.tag}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: STATUS_COLORS[user.status] }} />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{STATUS_LABELS[user.status] || 'Offline'}</span>
              </div>

              {/* Roles */}
              {user.roles?.length > 0 && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>Roles</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {user.roles.map(r => (
                      <span key={r} style={{
                        background: 'var(--bg-light)', padding: '3px 10px', borderRadius: 20,
                        fontSize: 12, fontWeight: 600, color: r === 'Admin' ? '#f5a524' : r === 'Bot' ? 'var(--accent)' : 'var(--text-secondary)',
                        border: '1px solid var(--border)',
                      }}>{r}</span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>About Me</div>
                {isMe ? (
                  <textarea
                    value={editBio}
                    onChange={e => setEditBio(e.target.value)}
                    placeholder="Tell everyone about yourself..."
                    style={{
                      width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
                      border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px',
                      fontSize: 13, resize: 'none', minHeight: 70, lineHeight: 1.5,
                    }}
                  />
                ) : (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{user.bio || 'No bio set.'}</div>
                )}
              </div>

              {isMe && (
                <button onClick={handleSave} style={{
                  width: '100%', padding: '10px', background: 'var(--accent)', color: '#fff',
                  borderRadius: 8, fontSize: 14, fontWeight: 600, transition: 'background 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
                >Save Changes</button>
              )}
            </>
          )}

          {/* Decoration Tab */}
          {isMe && tab === 'decoration' && (
            <DecoPicker user={user} onUpdateMe={onUpdateMe} />
          )}

          {/* Appearance Tab */}
          {isMe && tab === 'appearance' && (
            <ColorPicker user={user} onUpdateMe={onUpdateMe} />
          )}
        </div>
      </div>
    </div>
  );
}

function DecoPicker({ user, onUpdateMe }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>Choose an avatar decoration to show off your style!</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {DECORATIONS.map(d => {
          const isSelected = user.decoration === d.id;
          return (
            <div
              key={d.id}
              onClick={() => onUpdateMe({ decoration: d.id })}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                padding: 10, borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
                background: isSelected ? 'var(--accent-muted)' : 'var(--bg-light)',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!isSelected) e.currentTarget.style.border = '2px solid var(--text-muted)'; }}
              onMouseLeave={e => { if (!isSelected) e.currentTarget.style.border = `2px solid var(--border)`; }}
            >
              <Avatar user={{ ...user, decoration: d.id }} size={44} showDeco />
              <span style={{ fontSize: 10, color: isSelected ? 'var(--accent)' : 'var(--text-muted)', fontWeight: 600, textAlign: 'center' }}>{d.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ColorPicker({ user, onUpdateMe }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>Pick your avatar color</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {AVATARS_COLORS.map((col, i) => {
          const isSelected = user.avatarColor?.bg === col.bg;
          return (
            <div
              key={i}
              onClick={() => onUpdateMe({ avatarColor: col })}
              style={{
                width: 44, height: 44, borderRadius: '50%', background: col.bg,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `3px solid ${isSelected ? '#fff' : 'transparent'}`,
                boxShadow: isSelected ? `0 0 0 2px ${col.bg}` : 'none',
                fontSize: 14, fontWeight: 700, color: col.text,
                transition: 'all 0.15s',
              }}
            >
              {user.username[0].toUpperCase()}
            </div>
          );
        })}
      </div>
    </div>
  );
}
