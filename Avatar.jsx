import React from 'react';
import { DECORATIONS } from '../data/initialData';

const STATUS_COLORS = {
  online: '#3ba55d',
  idle: '#faa81a',
  dnd: '#ed4245',
  invisible: '#5a637a',
  offline: '#5a637a',
};

export default function Avatar({ user, size = 40, showStatus = false, showDeco = true }) {
  const deco = showDeco ? DECORATIONS.find(d => d.id === user.decoration) : null;
  const hasRing = deco && deco.id !== 'none';
  const ringWidth = Math.max(3, size * 0.08);
  const gap = 2;
  const innerSize = size - (hasRing ? (ringWidth + gap) * 2 : 0);
  const fontSize = innerSize * 0.38;

  const initials = user.username
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      {hasRing && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            ...parseDecoStyle(deco.style),
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          top: hasRing ? ringWidth + gap : 0,
          left: hasRing ? ringWidth + gap : 0,
          width: hasRing ? innerSize : size,
          height: hasRing ? innerSize : size,
          borderRadius: '50%',
          background: user.avatarColor?.bg || '#5b6ef5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize,
          fontWeight: 700,
          color: user.avatarColor?.text || '#fff',
          border: hasRing ? `2px solid var(--bg-darkest)` : 'none',
          userSelect: 'none',
        }}
      >
        {initials}
      </div>
      {showStatus && (
        <div
          style={{
            position: 'absolute',
            bottom: hasRing ? ringWidth - 2 : -1,
            right: hasRing ? ringWidth - 2 : -1,
            width: size * 0.3,
            height: size * 0.3,
            borderRadius: '50%',
            background: STATUS_COLORS[user.status] || STATUS_COLORS.offline,
            border: `2px solid var(--bg-darkest)`,
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
}

function parseDecoStyle(styleStr) {
  if (!styleStr) return {};
  const result = {};
  const parts = styleStr.split(';').filter(Boolean);
  parts.forEach(part => {
    const [key, ...vals] = part.split(':');
    if (!key) return;
    const camel = key.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    result[camel] = vals.join(':').trim();
  });
  return result;
}
