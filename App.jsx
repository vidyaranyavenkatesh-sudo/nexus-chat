import React, { useState, useCallback } from 'react';
import ServerList from './components/ServerList';
import ChannelSidebar from './components/ChannelSidebar';
import ChatArea from './components/ChatArea';
import MembersSidebar from './components/MembersSidebar';
import ProfileModal from './components/ProfileModal';
import CreateServerModal from './components/CreateServerModal';
import SettingsModal from './components/SettingsModal';
import DMSidebar, { DMChat } from './components/DMSidebar';
import LoginScreen from './components/LoginScreen';
import {
  useAuth, usePresence, useOnlineUsers,
  useMessages, useTyping,
} from './hooks/useFirebase';
import { ME, INITIAL_USERS, INITIAL_SERVERS, AVATARS_COLORS } from './data/initialData';

const isFirebaseConfigured = () => {
  const key = process.env.REACT_APP_FIREBASE_API_KEY;
  const url = process.env.REACT_APP_FIREBASE_DATABASE_URL;
  return key && key !== 'YOUR_API_KEY' && url && url !== 'YOUR_DATABASE_URL';
};

export default function App() {
  const firebaseReady = isFirebaseConfigured();
  const { user, loading, signIn, register } = useAuth();

  const [me, setMe] = useState(ME);
  const [servers, setServers] = useState(INITIAL_SERVERS);
  const [localMessages, setLocalMessages] = useState({});
  const [dms, setDms] = useState([]);

  const [activeServerId, setActiveServerId] = useState('s1');
  const [activeChannelId, setActiveChannelId] = useState('c1');
  const [activeDmId, setActiveDmId] = useState(null);
  const [dmMode, setDmMode] = useState(false);
  const [showMembers, setShowMembers] = useState(true);
  const [profileUser, setProfileUser] = useState(null);
  const [showCreateServer, setShowCreateServer] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [muted, setMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);

  const onlineUsers = useOnlineUsers();
  const {
    messages: firebaseMessages, sendMessage, editMessage,
    deleteMessage, pinMessage, reactToMessage,
  } = useMessages(firebaseReady ? activeChannelId : null);
  const { activeTypers, setTyping } = useTyping(activeChannelId, user?.uid, me.username);

  usePresence(
    firebaseReady && user ? user.uid : null,
    me.username, me.avatarColor, me.decoration, me.status
  );

  const allUsers = firebaseReady
    ? Object.entries(onlineUsers)
        .filter(([id]) => id !== user?.uid)
        .map(([id, data]) => ({
          id,
          username: data.username || 'User',
          tag: '#' + id.slice(0, 4),
          avatarColor: data.avatarColor || AVATARS_COLORS[0],
          decoration: data.decoration || 'none',
          status: data.status || 'online',
          bio: '',
          roles: ['Member'],
        }))
    : INITIAL_USERS;

  const channelMessages = firebaseReady ? firebaseMessages : (localMessages[activeChannelId] || []);

  const normalizedMessages = channelMessages.map(m => ({
    ...m,
    userId: m.userId === user?.uid ? 'me' : m.userId,
    reactions: m.reactions
      ? Object.entries(m.reactions).map(([emoji, users]) => ({ emoji, users: Object.keys(users) }))
      : [],
  }));

  const handleLogin = async (email, password) => {
    const u = await signIn(email, password);
    // Load profile from DB
    const { getDatabase, ref, get } = await import('firebase/database');
    const { db } = await import('./firebase');
    const snap = await get(ref(db, `users/${u.uid}`));
    const profile = snap.val();
    if (profile) {
      setMe(prev => ({
        ...prev,
        id: u.uid,
        username: profile.username || u.displayName || 'User',
        avatarColor: profile.avatarColor || prev.avatarColor,
        decoration: profile.decoration || prev.decoration,
        bio: profile.bio || '',
        tag: '#' + u.uid.slice(0, 4),
      }));
    }
  };

  const handleRegister = async (email, password, username, avatarColor, decoration) => {
    const u = await register(email, password, username, avatarColor, decoration);
    setMe(prev => ({ ...prev, id: u.uid, username, avatarColor, decoration, tag: '#' + u.uid.slice(0, 4) }));
  };

  const handleSend = useCallback(async (text, replyTo) => {
    if (firebaseReady && user) {
      await sendMessage(activeChannelId, user.uid, me.username, text, replyTo);
      setTyping(false);
    } else {
      const msg = {
        id: Date.now().toString(), userId: 'me', username: me.username,
        content: replyTo ? `> *${replyTo.content.slice(0, 60)}*\n${text}` : text,
        timestamp: Date.now(), reactions: [], pinned: false, edited: false,
      };
      setLocalMessages(prev => ({ ...prev, [activeChannelId]: [...(prev[activeChannelId] || []), msg] }));
    }
  }, [firebaseReady, user, activeChannelId, me.username, sendMessage, setTyping]);

  const handleReact = useCallback(async (msgId, emoji) => {
    if (firebaseReady && user) await reactToMessage(activeChannelId, msgId, emoji, user.uid);
  }, [firebaseReady, user, activeChannelId, reactToMessage]);

  const handleEdit = useCallback(async (msgId, text) => {
    if (firebaseReady) await editMessage(activeChannelId, msgId, text);
    else setLocalMessages(prev => ({
      ...prev,
      [activeChannelId]: (prev[activeChannelId] || []).map(m => m.id === msgId ? { ...m, content: text, edited: true } : m),
    }));
  }, [firebaseReady, activeChannelId, editMessage]);

  const handleDelete = useCallback(async (msgId) => {
    if (firebaseReady) await deleteMessage(activeChannelId, msgId);
    else setLocalMessages(prev => ({
      ...prev,
      [activeChannelId]: (prev[activeChannelId] || []).filter(m => m.id !== msgId),
    }));
  }, [firebaseReady, activeChannelId, deleteMessage]);

  const handlePin = useCallback(async (msgId) => {
    if (firebaseReady) {
      const msg = firebaseMessages.find(m => m.id === msgId);
      if (msg) await pinMessage(activeChannelId, msgId, msg.pinned);
    }
  }, [firebaseReady, activeChannelId, firebaseMessages, pinMessage]);

  const handleSelectServer = (id) => {
    setActiveServerId(id);
    setDmMode(false);
    const s = servers.find(sv => sv.id === id);
    if (s) {
      const firstText = s.channels.find(c => c.type === 'text');
      if (firstText) setActiveChannelId(firstText.id);
    }
  };

  const handleSelectChannel = (id) => {
    setActiveChannelId(id);
    setServers(prev => prev.map(s => ({
      ...s,
      channels: s.channels.map(c => c.id === id ? { ...c, unread: 0 } : c),
    })));
  };

  const handleCreateServer = (serverData) => {
    const id = `s-${Date.now()}`;
    const finalChs = [
      { id: `${id}-c0`, name: 'general', type: 'text', description: 'General chat', unread: 0 },
      { id: `${id}-c1`, name: 'announcements', type: 'text', description: 'Announcements', unread: 0 },
      { id: `${id}-c2`, name: 'General Voice', type: 'voice', description: '', unread: 0 },
    ];
    const finalCats = [
      { id: `${id}-cat0`, name: 'Text Channels', channels: [`${id}-c0`, `${id}-c1`] },
      { id: `${id}-cat1`, name: 'Voice Channels', channels: [`${id}-c2`] },
    ];
    const server = { ...serverData, id, channels: finalChs, categories: finalCats, members: ['me'], memberCount: 1 };
    setServers(prev => [...prev, server]);
    setActiveServerId(id);
    setActiveChannelId(`${id}-c0`);
    setDmMode(false);
  };

  const handleUpdateMe = (updates) => setMe(prev => ({ ...prev, ...updates }));
  const handleStatusChange = (status) => setMe(prev => ({ ...prev, status }));

  if (firebaseReady && loading) {
    return (
      <div style={{ height: '100vh', background: 'var(--bg-darkest)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 48 }}>💬</div>
        <div style={{ fontSize: 16 }}>Loading Nexus Chat...</div>
      </div>
    );
  }

  if (firebaseReady && !user) {
    return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const activeServer = servers.find(s => s.id === activeServerId);
  const activeChannel = activeServer?.channels.find(c => c.id === activeChannelId);
  const activeDm = dms.find(d => d.id === activeDmId);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {!firebaseReady && (
        <div style={{
          position: 'fixed', bottom: 60, left: 80, zIndex: 999,
          background: '#faa81a', color: '#000', fontSize: 11, fontWeight: 700,
          padding: '5px 12px', borderRadius: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          ⚠️ Demo mode — set up Firebase for real-time chat
        </div>
      )}

      <ServerList
        servers={servers}
        activeServerId={activeServerId}
        onSelectServer={handleSelectServer}
        onDMs={() => { setDmMode(true); setActiveDmId(dms[0]?.id || null); }}
        dmActive={dmMode}
        me={me}
        onAddServer={() => setShowCreateServer(true)}
      />

      {dmMode ? (
        <>
          <DMSidebar dms={dms} allUsers={allUsers} me={me} activeDmId={activeDmId} onSelectDm={setActiveDmId} onNewDm={() => {}} />
          {activeDm ? (
            <DMChat dm={activeDm} allUsers={allUsers} me={me} onSend={() => {}} onReact={() => {}} onEdit={() => {}} onDelete={() => {}} onProfileClick={setProfileUser} />
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-mid)', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 48 }}>👋</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Select a conversation</div>
              {firebaseReady && <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>{allUsers.length} user(s) online</div>}
            </div>
          )}
        </>
      ) : activeServer ? (
        <>
          <ChannelSidebar
            server={activeServer}
            activeChannelId={activeChannelId}
            onSelectChannel={handleSelectChannel}
            me={me}
            onProfileOpen={() => setProfileUser(me)}
            onStatusChange={handleStatusChange}
            onSettingsOpen={() => setShowSettings(true)}
            muted={muted} deafened={deafened}
            onMute={() => setMuted(p => !p)}
            onDeafen={() => setDeafened(p => !p)}
          />
          <ChatArea
            channel={activeChannel}
            messages={normalizedMessages}
            allUsers={allUsers}
            me={me}
            onSend={handleSend}
            onReact={handleReact}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPin={handlePin}
            onProfileClick={setProfileUser}
            showMembers={showMembers}
            onToggleMembers={() => setShowMembers(p => !p)}
            serverMembers={activeServer.members}
            activeTypers={activeTypers}
            onTyping={() => firebaseReady && setTyping(true)}
            onStopTyping={() => firebaseReady && setTyping(false)}
          />
          {showMembers && (
            <MembersSidebar members={activeServer.members} allUsers={allUsers} me={me} onProfileClick={setProfileUser} onlineUsers={onlineUsers} />
          )}
        </>
      ) : null}

      {profileUser && <ProfileModal user={profileUser} isMe={profileUser.id === 'me' || profileUser.id === user?.uid} onClose={() => setProfileUser(null)} onUpdateMe={handleUpdateMe} />}
      {showCreateServer && <CreateServerModal onClose={() => setShowCreateServer(false)} onCreate={handleCreateServer} />}
      {showSettings && <SettingsModal me={me} onClose={() => setShowSettings(false)} onUpdateMe={handleUpdateMe} onStatusChange={handleStatusChange} muted={muted} deafened={deafened} onMute={() => setMuted(p => !p)} onDeafen={() => setDeafened(p => !p)} />}
    </div>
  );
}
