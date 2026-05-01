import React, { useState } from 'react';
import Avatar from './Avatar';
import { STATUS_LABELS } from '../data/initialData';

const STATUS_COLORS = { online: '#3ba55d', idle: '#faa81a', dnd: '#ed4245', invisible: '#5a637a', offline: '#5a637a' };

export default function ChannelSidebar({
  server, activeChannelId, onSelectChannel,
  me, onProfileOpen, onStatusChange, onSettingsOpen,
  muted, deafened, onMute, onDeafen,
}) {
  const [collapsed, setCollapsed] = useState({});

  const toggleCat = id => setCollapsed(p => ({ ...p, [id]: !p[id] }));

  const getChannel = id => server.channels.find(c => c.id === id);

  return (
    <div style={{ width: 240, background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      {/* Server Header */}
      <div style={{
        padding: '14px 16px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontWeight: 700, fontSize: 15, cursor: 'pointer',
        transition: 'background 0.15s',
      }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{server.name}</span>
        <span style={{ fontSize: 18, color: 'var(--text-muted)', flexShrink: 0 }}>⌄</span>
      </div>

      {/* Categories & Channels */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {server.categories?.map(cat => (
          <div key={cat.id}>
            <div
              onClick={() => toggleCat(cat.id)}
              style={{
                padding: '14px 8px 4px 16px', fontSize: 11, fontWeight: 700,
                color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px',
                display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer',
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <span style={{ fontSize: 9, transition: 'transform 0.15s', transform: collapsed[cat.id] ? 'rotate(-90deg)' : 'none' }}>▼</span>
              {cat.name}
              <span
                onClick={e => { e.stopPropagation(); }}
                style={{ marginLeft: 'auto', fontSize: 18, lineHeight: 1, cursor: 'pointer' }}
              >+</span>
            </div>
            {!collapsed[cat.id] && cat.channels.map(chId => {
              const ch = getChannel(chId);
              if (!ch) return null;
              const isActive = ch.id === activeChannelId;
              const isVoice = ch.type === 'voice';
              return (
                <div
                  key={ch.id}
                  onClick={() => !isVoice && onSelectChannel(ch.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '6px 10px', borderRadius: 6, margin: '1px 6px',
                    color: isActive ? '#fff' : ch.unread ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontWeight: ch.unread ? 600 : 400,
                    background: isActive ? 'var(--accent-muted)' : 'transparent',
                    cursor: isVoice ? 'default' : 'pointer',
                    fontSize: 14, transition: 'all 0.12s',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = isActive ? '#fff' : ch.unread ? 'var(--text-primary)' : 'var(--text-muted)'; }}
                >
                  <span style={{ fontSize: 18, color: isActive ? 'var(--accent)' : 'var(--text-muted)', width: 20, textAlign: 'center' }}>
                    {isVoice ? '🔊' : '#'}
                  </span>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ch.name}</span>
                  {ch.unread > 0 && !isActive && (
                    <span style={{
                      background: 'var(--red)', borderRadius: 10,
                      fontSize: 10, padding: '1px 5px', color: '#fff', fontWeight: 700,
                    }}>{ch.unread}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* User Panel */}
      <UserPanel
        me={me}
        onProfileOpen={onProfileOpen}
        onStatusChange={onStatusChange}
        onSettingsOpen={onSettingsOpen}
        muted={muted}
        deafened={deafened}
        onMute={onMute}
        onDeafen={onDeafen}
      />
    </div>
  );
}

function UserPanel({ me, onProfileOpen, onStatusChange, onSettingsOpen, muted, deafened, onMute, onDeafen }) {
  const [showStatus, setShowStatus] = useState(false);

  return (
    <div style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-darkest)', padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
      {showStatus && (
        <div style={{
          position: 'absolute', bottom: '100%', left: 10,
          background: '#18191c', borderRadius: 8, padding: 6,
          border: '1px solid var(--border)', zIndex: 100, minWidth: 180,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          animation: 'popIn 0.15s ease',
        }}>
          {Object.entries(STATUS_LABELS).map(([key, label]) => (
            <div
              key={key}
              onClick={() => { onStatusChange(key); setShowStatus(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                borderRadius: 6, cursor: 'pointer', fontSize: 13,
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: STATUS_COLORS[key], flexShrink: 0 }} />
              {label}
              {me.status === key && <span style={{ marginLeft: 'auto', color: 'var(--accent)' }}>✓</span>}
            </div>
          ))}
        </div>
      )}

      <div onClick={onProfileOpen} style={{ cursor: 'pointer' }}>
        <Avatar user={me} size={36} showStatus showDeco />
      </div>
      <div
        style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
        onClick={() => setShowStatus(p => !p)}
      >
        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{me.username}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS_COLORS[me.status], flexShrink: 0 }} />
          {STATUS_LABELS[me.status] || 'Online'}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 2 }}>
        <IconBtn title={muted ? 'Unmute' : 'Mute'} onClick={onMute} active={muted}>{muted ? '🔇' : '🎤'}</IconBtn>
        <IconBtn title={deafened ? 'Undeafen' : 'Deafen'} onClick={onDeafen} active={deafened}>{deafened ? '🔕' : '🎧'}</IconBtn>
        <IconBtn title="Settings" onClick={onSettingsOpen}>⚙️</IconBtn>
      </div>
    </div>
  );
}

function IconBtn({ children, title, onClick, active }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: 30, height: 30, borderRadius: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, color: active ? 'var(--red)' : 'var(--text-secondary)',
        background: 'transparent', transition: 'all 0.15s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = active ? 'var(--red)' : 'var(--text-secondary)'; }}
    >
      {children}
    </button>
  );
}
