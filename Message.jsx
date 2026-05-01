import React, { useState } from 'react';
import Avatar from './Avatar';

const EMOJI_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🔥', '🎉', '👀'];

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
function formatDate(ts) {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function Message({
  msg, user, prevMsg, prevUser,
  allUsers, me, onReact, onEdit, onDelete, onPin, onReply, onProfileClick,
}) {
  const [showActions, setShowActions] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(msg.content);

  const isMine = msg.userId === 'me';
  const showDateDiv = !prevMsg || formatDate(msg.timestamp) !== formatDate(prevMsg.timestamp);
  const isGrouped = prevMsg && prevMsg.userId === msg.userId &&
    msg.timestamp - prevMsg.timestamp < 5 * 60 * 1000 && !showDateDiv;

  const handleEditSave = () => {
    if (editText.trim()) {
      onEdit(msg.id, editText.trim());
    }
    setEditing(false);
  };

  return (
    <>
      {showDateDiv && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          margin: '16px 0 8px', color: 'var(--text-muted)', fontSize: 12, fontWeight: 600,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          {formatDate(msg.timestamp)}
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>
      )}

      <div
        style={{
          display: 'flex', gap: 14, padding: isGrouped ? '1px 16px' : '6px 16px',
          position: 'relative', borderRadius: 6,
          background: showActions ? 'rgba(0,0,0,0.15)' : 'transparent',
          transition: 'background 0.1s',
        }}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => { setShowActions(false); setShowEmojis(false); }}
      >
        {/* Avatar or spacer */}
        <div style={{ width: 40, flexShrink: 0, paddingTop: 2 }}>
          {!isGrouped ? (
            <div onClick={() => onProfileClick(user)} style={{ cursor: 'pointer' }}>
              <Avatar user={user} size={40} showDeco />
            </div>
          ) : (
            showActions && (
              <span style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: '40px', display: 'block', textAlign: 'right' }}>
                {formatTime(msg.timestamp)}
              </span>
            )
          )}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {!isGrouped && (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2 }}>
              <span
                onClick={() => onProfileClick(user)}
                style={{
                  fontWeight: 700, fontSize: 14, cursor: 'pointer',
                  color: user?.roles?.includes('Admin') ? '#f5a524' :
                    user?.roles?.includes('Moderator') ? '#3ba55d' :
                    user?.roles?.includes('Bot') ? 'var(--accent)' : 'var(--text-primary)',
                }}
                onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
              >
                {user?.username}
              </span>
              {user?.roles?.includes('Bot') && (
                <span style={{ background: 'var(--accent)', color: '#fff', fontSize: 9, padding: '1px 5px', borderRadius: 3, fontWeight: 700, letterSpacing: 0.5 }}>BOT</span>
              )}
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatTime(msg.timestamp)}</span>
              {msg.pinned && <span style={{ fontSize: 10, color: '#faa81a' }}>📌 Pinned</span>}
            </div>
          )}

          {editing ? (
            <div>
              <textarea
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleEditSave(); } if (e.key === 'Escape') setEditing(false); }}
                style={{
                  width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
                  border: '1px solid var(--accent)', borderRadius: 8, padding: '8px 12px',
                  fontSize: 14, resize: 'none', minHeight: 60,
                }}
                autoFocus
              />
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                Esc to cancel • Enter to save
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--text-primary)', wordBreak: 'break-word' }}>
              {msg.content}
              {msg.edited && <span style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 4 }}>(edited)</span>}
            </div>
          )}

          {/* Reactions */}
          {msg.reactions && msg.reactions.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
              {msg.reactions.map((r, i) => (
                <button
                  key={i}
                  onClick={() => onReact(msg.id, r.emoji)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4, padding: '2px 8px',
                    borderRadius: 12, fontSize: 13,
                    background: r.users.includes('me') ? 'var(--accent-muted)' : 'var(--bg-light)',
                    border: r.users.includes('me') ? '1px solid var(--accent)' : '1px solid var(--border)',
                    cursor: 'pointer', transition: 'all 0.1s', color: 'var(--text-primary)',
                  }}
                >
                  {r.emoji} <span style={{ fontSize: 12, fontWeight: 600 }}>{r.users.length}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Bar */}
        {showActions && !editing && (
          <div style={{
            position: 'absolute', right: 12, top: -16,
            background: '#18191c', border: '1px solid var(--border)',
            borderRadius: 8, display: 'flex', gap: 2, padding: 4,
            zIndex: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            animation: 'popIn 0.12s ease',
          }}>
            <div style={{ position: 'relative' }}>
              <ActionBtn title="Add Reaction" onClick={() => setShowEmojis(p => !p)}>😊</ActionBtn>
              {showEmojis && (
                <div style={{
                  position: 'absolute', bottom: '100%', right: 0, marginBottom: 4,
                  background: '#18191c', border: '1px solid var(--border)',
                  borderRadius: 8, padding: 8, display: 'flex', gap: 4, flexWrap: 'wrap',
                  width: 180, zIndex: 20, boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                  animation: 'popIn 0.12s ease',
                }}>
                  {EMOJI_REACTIONS.map(em => (
                    <button key={em} onClick={() => { onReact(msg.id, em); setShowEmojis(false); }}
                      style={{ fontSize: 18, background: 'none', border: 'none', cursor: 'pointer', borderRadius: 4, padding: 2, transition: 'background 0.1s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >{em}</button>
                  ))}
                </div>
              )}
            </div>
            <ActionBtn title="Reply" onClick={() => onReply(msg)}>↩️</ActionBtn>
            <ActionBtn title="Pin Message" onClick={() => onPin(msg.id)}>📌</ActionBtn>
            {isMine && <ActionBtn title="Edit" onClick={() => { setEditing(true); setEditText(msg.content); }}>✏️</ActionBtn>}
            {isMine && <ActionBtn title="Delete" onClick={() => onDelete(msg.id)} danger>🗑️</ActionBtn>}
          </div>
        )}
      </div>
    </>
  );
}

function ActionBtn({ children, title, onClick, danger }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: 30, height: 30, borderRadius: 6, fontSize: 15,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'transparent', color: danger ? 'var(--red)' : 'var(--text-secondary)',
        transition: 'all 0.1s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = danger ? 'rgba(237,66,69,0.15)' : 'var(--bg-hover)'; e.currentTarget.style.color = danger ? 'var(--red)' : 'var(--text-primary)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = danger ? 'var(--red)' : 'var(--text-secondary)'; }}
    >
      {children}
    </button>
  );
}
