import React, { useState } from 'react';
import Avatar from './Avatar';

export default function ServerList({ servers, activeServerId, onSelectServer, onDMs, dmActive, me, onAddServer }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      width: 72,
      background: 'var(--bg-darkest)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '12px 0',
      gap: 6,
      overflowY: 'auto',
      flexShrink: 0,
    }}>
      {/* DMs Button */}
      <ServerPill
        active={dmActive}
        onClick={onDMs}
        tooltip="Direct Messages"
      >
        <div style={{
          width: 48, height: 48, borderRadius: dmActive ? 16 : '50%',
          background: dmActive ? 'var(--accent)' : 'var(--bg-mid)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, transition: 'all 0.2s', cursor: 'pointer',
        }}>
          💬
        </div>
      </ServerPill>

      <div style={{ width: 32, height: 2, background: 'var(--border)', borderRadius: 1, margin: '2px 0' }} />

      {/* Server Icons */}
      {servers.map(s => {
        const unread = (s.channels || []).reduce((a, c) => a + (c.unread || 0), 0);
        return (
          <ServerPill
            key={s.id}
            active={activeServerId === s.id && !dmActive}
            onClick={() => onSelectServer(s.id)}
            tooltip={s.name}
          >
            <div style={{
              width: 48, height: 48,
              borderRadius: (activeServerId === s.id && !dmActive) ? 16 : '50%',
              background: s.iconColor || 'var(--bg-mid)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, transition: 'all 0.2s', cursor: 'pointer',
              fontWeight: 700, color: '#fff',
            }}>
              {s.icon || s.name[0]}
            </div>
            {unread > 0 && (
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                background: 'var(--red)', borderRadius: 10,
                fontSize: 10, padding: '1px 5px', color: '#fff',
                fontWeight: 700, border: '2px solid var(--bg-darkest)',
                minWidth: 18, textAlign: 'center',
              }}>
                {unread > 99 ? '99+' : unread}
              </div>
            )}
          </ServerPill>
        );
      })}

      <div style={{ width: 32, height: 2, background: 'var(--border)', borderRadius: 1, margin: '2px 0' }} />

      {/* Add Server */}
      <ServerPill tooltip="Add a Server" onClick={onAddServer}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%',
          background: 'var(--bg-mid)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, color: 'var(--green)', transition: 'all 0.2s', cursor: 'pointer',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderRadius = '16px'; e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.borderRadius = '50%'; e.currentTarget.style.background = 'var(--bg-mid)'; e.currentTarget.style.color = 'var(--green)'; }}
        >
          +
        </div>
      </ServerPill>

      {/* User Avatar at bottom */}
      <div style={{ marginTop: 'auto', position: 'relative', cursor: 'pointer' }}>
        <Avatar user={me} size={48} showStatus showDeco />
      </div>
    </div>
  );
}

function ServerPill({ children, active, onClick, tooltip }) {
  const [showTip, setShowTip] = useState(false);
  return (
    <div
      style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
      onClick={onClick}
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <div style={{
        position: 'absolute', left: -4, top: '50%', transform: 'translateY(-50%)',
        width: 4, background: '#fff', borderRadius: '0 4px 4px 0',
        height: active ? 36 : 0, transition: 'height 0.2s',
      }} />
      {children}
      {showTip && tooltip && (
        <div style={{
          position: 'absolute', left: 'calc(100% + 14px)', top: '50%', transform: 'translateY(-50%)',
          background: '#18191c', color: '#fff', padding: '6px 12px',
          borderRadius: 6, fontSize: 13, fontWeight: 600,
          whiteSpace: 'nowrap', zIndex: 999, pointerEvents: 'none',
          boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
          animation: 'popIn 0.12s ease',
        }}>
          {tooltip}
          <div style={{
            position: 'absolute', right: '100%', top: '50%', transform: 'translateY(-50%)',
            width: 0, height: 0,
            borderTop: '5px solid transparent',
            borderBottom: '5px solid transparent',
            borderRight: '5px solid #18191c',
          }} />
        </div>
      )}
    </div>
  );
}
