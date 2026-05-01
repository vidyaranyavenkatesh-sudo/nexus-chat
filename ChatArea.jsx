import React, { useState, useRef, useEffect } from 'react';
import Message from './Message';
import Avatar from './Avatar';

export default function ChatArea({
  channel, messages, allUsers, me,
  onSend, onReact, onEdit, onDelete, onPin, onProfileClick,
  onSearch, showMembers, onToggleMembers, serverMembers,
}) {
  const [input, setInput] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [typing, setTyping] = useState([]);
  const [showPinned, setShowPinned] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimeout = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
    setReplyTo(null);
  }, [channel?.id]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    onSend(text, replyTo);
    setInput('');
    setReplyTo(null);
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = e => {
    setInput(e.target.value);
    clearTimeout(typingTimeout.current);
    const others = allUsers.filter(u => u.id !== 'me');
    const rand = others[Math.floor(Math.random() * others.length)];
    setTyping([rand]);
    typingTimeout.current = setTimeout(() => setTyping([]), 2000);
  };

  const pinnedMessages = messages.filter(m => m.pinned);
  const filteredMessages = searchQuery
    ? messages.filter(m => m.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : messages;

  const getUserById = id => id === 'me' ? me : allUsers.find(u => u.id === id);

  if (!channel) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-mid)', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 64 }}>💬</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>No channel selected</div>
        <div style={{ color: 'var(--text-muted)' }}>Pick a channel from the sidebar</div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-mid)', minWidth: 0 }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0,
        background: 'var(--bg-mid)',
      }}>
        <span style={{ fontSize: 20, color: 'var(--text-muted)' }}>#</span>
        <span style={{ fontWeight: 700, fontSize: 16 }}>{channel.name}</span>
        {channel.description && (
          <>
            <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{channel.description}</span>
          </>
        )}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {pinnedMessages.length > 0 && (
            <HeaderBtn title="Pinned Messages" onClick={() => setShowPinned(p => !p)} active={showPinned}>📌</HeaderBtn>
          )}
          <HeaderBtn title="Search" onClick={() => setShowSearch(p => !p)} active={showSearch}>🔍</HeaderBtn>
          <HeaderBtn title={showMembers ? 'Hide Members' : 'Show Members'} onClick={onToggleMembers} active={showMembers}>👥</HeaderBtn>
        </div>
      </div>

      {/* Search bar */}
      {showSearch && (
        <div style={{ padding: '8px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-dark)' }}>
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search messages..."
            style={{
              width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
              border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontSize: 14,
            }}
            autoFocus
          />
        </div>
      )}

      {/* Pinned overlay */}
      {showPinned && (
        <div style={{
          position: 'absolute', top: 60, right: 16, width: 360, maxHeight: 400,
          background: '#18191c', border: '1px solid var(--border)', borderRadius: 10,
          zIndex: 50, overflowY: 'auto', boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          animation: 'popIn 0.15s ease',
        }}>
          <div style={{ padding: '12px 16px', fontWeight: 700, borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
            Pinned Messages
            <button onClick={() => setShowPinned(false)} style={{ color: 'var(--text-muted)', fontSize: 18 }}>✕</button>
          </div>
          {pinnedMessages.map(m => {
            const u = getUserById(m.userId);
            return (
              <div key={m.id} style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 10 }}>
                <Avatar user={u} size={32} showDeco={false} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{u?.username}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{m.content}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {/* Welcome banner */}
        <div style={{ padding: '24px 24px 16px', borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>#</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Welcome to #{channel.name}!</div>
          {channel.description && <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>{channel.description}</div>}
        </div>

        {filteredMessages.map((msg, i) => {
          const user = getUserById(msg.userId);
          const prevMsg = filteredMessages[i - 1];
          return (
            <Message
              key={msg.id}
              msg={msg}
              user={user}
              prevMsg={prevMsg}
              allUsers={allUsers}
              me={me}
              onReact={onReact}
              onEdit={onEdit}
              onDelete={onDelete}
              onPin={onPin}
              onReply={setReplyTo}
              onProfileClick={onProfileClick}
            />
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Typing indicator */}
      {typing.length > 0 && (
        <div style={{ padding: '0 16px 4px', fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <TypingDots />
          <span><b style={{ color: 'var(--text-primary)' }}>{typing[0]?.username}</b> is typing...</span>
        </div>
      )}

      {/* Reply preview */}
      {replyTo && (
        <div style={{
          margin: '0 16px', padding: '8px 12px', background: 'var(--bg-dark)',
          borderRadius: '8px 8px 0 0', borderTop: '1px solid var(--accent)',
          fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: 'var(--text-muted)' }}>↩️ Replying to</span>
          <span style={{ fontWeight: 700 }}>{getUserById(replyTo.userId)?.username}</span>
          <span style={{ color: 'var(--text-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{replyTo.content}</span>
          <button onClick={() => setReplyTo(null)} style={{ color: 'var(--text-muted)', fontSize: 16 }}>✕</button>
        </div>
      )}

      {/* Input */}
      <div style={{ padding: replyTo ? '0 16px 16px' : '8px 16px 16px', flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 8,
          background: 'var(--bg-light)', borderRadius: replyTo ? '0 0 12px 12px' : 12,
          padding: '4px 4px 4px 12px',
        }}>
          <button title="Attach File" style={{ fontSize: 22, color: 'var(--text-muted)', padding: '6px 4px', transition: 'color 0.1s', flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >+</button>
          <textarea
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={`Message #${channel.name}`}
            rows={1}
            style={{
              flex: 1, background: 'transparent', color: 'var(--text-primary)',
              fontSize: 14, resize: 'none', padding: '8px 0', maxHeight: 200, lineHeight: 1.5,
              overflowY: 'auto',
            }}
          />
          <div style={{ display: 'flex', gap: 2, padding: '0 4px', alignItems: 'flex-end', paddingBottom: 4 }}>
            <button title="Emoji" style={{ fontSize: 20, color: 'var(--text-muted)', padding: '4px', transition: 'color 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--yellow)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >😊</button>
            {input.trim() && (
              <button
                onClick={handleSend}
                style={{
                  width: 32, height: 32, borderRadius: 8, background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, color: '#fff', transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
              >↑</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 5, height: 5, borderRadius: '50%', background: 'var(--text-muted)',
          animation: `pulse 1.2s ease ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

function HeaderBtn({ children, title, onClick, active }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: 32, height: 32, borderRadius: 6, fontSize: 16,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: active ? 'var(--accent-muted)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-muted)',
        transition: 'all 0.1s',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
    >
      {children}
    </button>
  );
}
