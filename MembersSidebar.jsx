import React from 'react';
import Avatar from './Avatar';

const STATUS_ORDER = { online: 0, idle: 1, dnd: 2, invisible: 3, offline: 4 };

export default function MembersSidebar({ members, allUsers, me, onProfileClick }) {
  const getUser = id => id === 'me' ? me : allUsers.find(u => u.id === id);

  const users = members.map(getUser).filter(Boolean).sort((a, b) => {
    const sa = STATUS_ORDER[a.status] ?? 4;
    const sb = STATUS_ORDER[b.status] ?? 4;
    return sa - sb || a.username.localeCompare(b.username);
  });

  const online = users.filter(u => u.status === 'online' || u.status === 'idle' || u.status === 'dnd');
  const offline = users.filter(u => !online.includes(u));

  return (
    <div style={{
      width: 240, background: 'var(--bg-dark)', overflowY: 'auto',
      padding: '16px 8px', flexShrink: 0,
    }}>
      <MemberGroup label={`Online — ${online.length}`} users={online} onProfileClick={onProfileClick} />
      {offline.length > 0 && <MemberGroup label={`Offline — ${offline.length}`} users={offline} onProfileClick={onProfileClick} dimmed />}
    </div>
  );
}

function MemberGroup({ label, users, onProfileClick, dimmed }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', padding: '0 8px 8px' }}>
        {label}
      </div>
      {users.map(u => (
        <MemberRow key={u.id} user={u} onProfileClick={onProfileClick} dimmed={dimmed} />
      ))}
    </div>
  );
}

function MemberRow({ user, onProfileClick, dimmed }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onClick={() => onProfileClick(user)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '6px 10px', borderRadius: 8, cursor: 'pointer',
        background: hovered ? 'var(--bg-hover)' : 'transparent',
        opacity: dimmed ? 0.5 : 1, transition: 'all 0.12s',
      }}
    >
      <Avatar user={user} size={32} showStatus showDeco />
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: 13, fontWeight: 600,
          color: user.roles?.includes('Admin') ? '#f5a524' :
            user.roles?.includes('Moderator') ? '#3ba55d' :
            user.roles?.includes('Bot') ? 'var(--accent)' : 'var(--text-primary)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {user.id === 'me' ? `${user.username} (You)` : user.username}
        </div>
        {user.roles?.length > 0 && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', gap: 4 }}>
            {user.roles.slice(0, 2).map(r => (
              <span key={r} style={{
                background: r === 'Admin' ? 'rgba(245,165,36,0.15)' :
                  r === 'Bot' ? 'var(--accent-muted)' : 'var(--bg-light)',
                color: r === 'Admin' ? '#f5a524' : r === 'Bot' ? 'var(--accent)' : 'var(--text-muted)',
                padding: '0 4px', borderRadius: 3, fontSize: 10, fontWeight: 600,
              }}>{r}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
