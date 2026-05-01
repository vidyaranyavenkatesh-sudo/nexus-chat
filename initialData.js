export const DECORATIONS = [
  { id: 'none', name: 'None', style: '' },
  { id: 'galaxy', name: 'Galaxy', style: 'background: conic-gradient(from 0deg, #7b2ff7, #00c6ff, #ff6ec7, #7b2ff7); animation: spin 4s linear infinite;' },
  { id: 'fire', name: 'Fire', style: 'background: conic-gradient(from 0deg, #ff4500, #ff8c00, #ffd700, #ff4500); animation: spin 2s linear infinite;' },
  { id: 'ocean', name: 'Ocean', style: 'background: conic-gradient(from 0deg, #0077b6, #00b4d8, #90e0ef, #0077b6); animation: spin 5s linear infinite;' },
  { id: 'neon', name: 'Neon', style: 'background: conic-gradient(from 0deg, #39ff14, #00ffff, #ff00ff, #39ff14); animation: spin 3s linear infinite;' },
  { id: 'gold', name: 'Gold', style: 'background: conic-gradient(from 0deg, #b8860b, #ffd700, #fffacd, #b8860b); animation: spin 4s linear infinite;' },
  { id: 'aurora', name: 'Aurora', style: 'background: conic-gradient(from 0deg, #43e97b, #38f9d7, #4facfe, #43e97b); animation: spin 6s linear infinite;' },
  { id: 'lava', name: 'Lava', style: 'background: conic-gradient(from 0deg, #ff0844, #ffb199, #ff0844); animation: spin 3s linear infinite;' },
  { id: 'rainbow', name: 'Rainbow', style: 'background: conic-gradient(from 0deg, red, orange, yellow, green, blue, indigo, violet, red); animation: spin 3s linear infinite;' },
];

export const AVATARS_COLORS = [
  { bg: '#5b6ef5', text: '#fff' },
  { bg: '#3ba55d', text: '#fff' },
  { bg: '#ed4245', text: '#fff' },
  { bg: '#faa81a', text: '#fff' },
  { bg: '#9b59b6', text: '#fff' },
  { bg: '#e91e8c', text: '#fff' },
  { bg: '#00bcd4', text: '#fff' },
  { bg: '#ff5722', text: '#fff' },
];

export const STATUSES = ['online', 'idle', 'dnd', 'invisible'];
export const STATUS_LABELS = { online: 'Online', idle: 'Idle', dnd: 'Do Not Disturb', invisible: 'Invisible' };

export const ME = {
  id: 'me',
  username: 'You',
  tag: '#0001',
  avatarColor: AVATARS_COLORS[0],
  decoration: 'galaxy',
  status: 'online',
  bio: 'Just joined Nexus Chat!',
  roles: ['Member'],
};

export const INITIAL_USERS = [
  { id: 'u1', username: 'PixelKnight', tag: '#1234', avatarColor: AVATARS_COLORS[1], decoration: 'fire', status: 'online', bio: 'Game dev & pixel art enthusiast 🎮', roles: ['Admin', 'Member'] },
  { id: 'u2', username: 'NovaStar', tag: '#5678', avatarColor: AVATARS_COLORS[2], decoration: 'aurora', status: 'idle', bio: 'Designer by day, gamer by night ✨', roles: ['Moderator', 'Member'] },
  { id: 'u3', username: 'ByteWitch', tag: '#9012', avatarColor: AVATARS_COLORS[3], decoration: 'neon', status: 'dnd', bio: 'Full-stack developer 🧙‍♀️', roles: ['Member'] },
  { id: 'u4', username: 'CosmicDev', tag: '#3456', avatarColor: AVATARS_COLORS[4], decoration: 'galaxy', status: 'online', bio: 'Building the future one commit at a time 🚀', roles: ['Member'] },
  { id: 'u5', username: 'ShadowFox', tag: '#7890', avatarColor: AVATARS_COLORS[5], decoration: 'lava', status: 'offline', bio: 'Security researcher 🦊', roles: ['Member'] },
  { id: 'u6', username: 'LunaArt', tag: '#2345', avatarColor: AVATARS_COLORS[6], decoration: 'ocean', status: 'online', bio: 'Artist & streamer 🎨', roles: ['Member'] },
  { id: 'u7', username: 'ThunderBot', tag: '#6789', avatarColor: AVATARS_COLORS[7], decoration: 'gold', status: 'online', bio: 'BOT - I do cool stuff ⚡', roles: ['Bot', 'Member'] },
];

export const INITIAL_SERVERS = [
  {
    id: 's1',
    name: 'Welcome',
    icon: '👋',
    iconColor: '#5b6ef5',
    description: 'Your first server!',
    memberCount: 1,
    channels: [
      { id: 'c1', name: 'general', type: 'text', description: 'Start chatting here', unread: 0 },
      { id: 'c2', name: 'General Voice', type: 'voice', description: '', unread: 0 },
    ],
    categories: [
      { id: 'cat1', name: 'Text', channels: ['c1'] },
      { id: 'cat2', name: 'Voice', channels: ['c2'] },
    ],
    roles: ['Admin', 'Member'],
    members: ['me'],
  },
];

export const INITIAL_MESSAGES = {
  c1: [],
};

export const INITIAL_DMS = [];