import React, { useState, useRef, useEffect } from 'react';
import Avatar from './Avatar';
import Message from './Message';

export default function DMSidebar({ dms, allUsers, me, activeDmId, onSelectDm, onNewDm }) {
  const getUser = id => allUsers.find(u => u.id === id);

  return (
    <div style={{ width: 240, background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 15 }}>
        Direct Messages
      </div>
      <div style={{ padding: '8px', flex: 1, overflowY: 'auto' }}>
        <button
          onClick={onNewDm}
          style={{
            width: '100%', padding: '8px 12px', borderRadius: 8, marginBottom: 8,
            background: 'var(--accent-muted)', color: 'var(--accent)', fontSize: 13, fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 8, transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(91,110,245,0.3)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--accent-muted)'}
        >
          <span style={{ fontSize: 18 }}>+</span> New Message
        </button>

        {dms.map(dm => {
          const user = getUser(dm.userId);
          if (!user) return null;
          const lastMsg = dm.messages[dm.messages.length - 1];
          const isActive = dm.id === activeDmId;
          return (
            <div
              key={dm.id}
              onClick={() => onSelectDm(dm.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                borderRadius: 8, cursor: 'pointer',
                background: isActive ? 'var(--accent-muted)' : 'transparent',
                transition: 'all 0.12s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              <Avatar user={user} size={36} showStatus showDeco />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.username}</div>
                {lastMsg && (
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {lastMsg.userId === 'me' ? 'You: ' : ''}{lastMsg.content}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DMChat({ dm, allUsers, me, onSend, onReact, onEdit, onDelete, onProfileClick }) {
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const user = allUsers.find(u => u.id === dm.userId);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dm.messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [dm.id]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    onSend(dm.id, text);
    setInput('');
  };

  const getUserById = id => id === 'me' ? me : allUsers.find(u => u.id === id);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-mid)', minWidth: 0 }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <Avatar user={user} size={32} showStatus showDeco />
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{user?.username}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Direct Message</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        <div style={{ padding: '24px 24px 16px' }}>
          <div style={{ marginBottom: 8 }}>
            <Avatar user={user} size={64} showDeco />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{user?.username}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>This is the beginning of your direct message history with <strong style={{ color: 'var(--text-primary)' }}>{user?.username}</strong></div>
        </div>

        {dm.messages.map((msg, i) => (
          <Message
            key={msg.id}
            msg={msg}
            user={getUserById(msg.userId)}
            prevMsg={dm.messages[i - 1]}
            allUsers={allUsers}
            me={me}
            onReact={(msgId, emoji) => onReact(dm.id, msgId, emoji)}
            onEdit={(msgId, text) => onEdit(dm.id, msgId, text)}
            onDelete={(msgId) => onDelete(dm.id, msgId)}
            onPin={() => {}}
            onReply={() => {}}
            onProfileClick={onProfileClick}
          />
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '8px 16px 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-light)', borderRadius: 12, padding: '4px 4px 4px 12px' }}>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            placeholder={`Message ${user?.username}`}
            style={{ flex: 1, background: 'transparent', color: 'var(--text-primary)', fontSize: 14, padding: '8px 0' }}
          />
          {input.trim() && (
            <button onClick={handleSend} style={{
              width: 32, height: 32, borderRadius: 8, background: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, color: '#fff',
            }}>↑</button>
          )}
        </div>
      </div>
    </div>
  );
}
