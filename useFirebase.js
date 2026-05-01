import { useEffect, useState, useCallback } from 'react';
import {
  ref, push, onValue, off, set, remove, update, serverTimestamp, onDisconnect,
} from 'firebase/database';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  updateProfile,
  signOut,
} from 'firebase/auth';
import { db, auth } from '../firebase';

// ── Auth ──────────────────────────────────────────────────
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  // Email + Password login
  const signIn = useCallback(async (email, password) => {
    const { user: u } = await signInWithEmailAndPassword(auth, email, password);
    return u;
  }, []);

  // Email + Password register
  const register = useCallback(async (email, password, username, avatarColor, decoration) => {
    const { user: u } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(u, { displayName: username });
    // Save extra profile data to DB
    await set(ref(db, `users/${u.uid}`), {
      username,
      email,
      avatarColor,
      decoration,
      status: 'online',
      bio: '',
      roles: ['Member'],
      createdAt: Date.now(),
    });
    return u;
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  return { user, loading, signIn, register, logout };
}

// ── User Profile from DB ──────────────────────────────────
export function useUserProfile(userId) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!userId) return;
    const r = ref(db, `users/${userId}`);
    onValue(r, snap => setProfile(snap.val()));
    return () => off(r);
  }, [userId]);

  const updateUserProfile = useCallback(async (userId, updates) => {
    await update(ref(db, `users/${userId}`), updates);
  }, []);

  return { profile, updateUserProfile };
}

// ── Presence ──────────────────────────────────────────────
export function usePresence(userId, username, avatarColor, decoration, status) {
  useEffect(() => {
    if (!userId) return;
    const presenceRef = ref(db, `presence/${userId}`);
    const data = {
      username, avatarColor, decoration,
      status: status || 'online',
      lastSeen: serverTimestamp(),
    };
    set(presenceRef, data);
    onDisconnect(presenceRef).update({ status: 'offline', lastSeen: serverTimestamp() });
    return () => off(presenceRef);
  }, [userId, username, avatarColor, decoration, status]);
}

// ── Online Users ──────────────────────────────────────────
export function useOnlineUsers() {
  const [onlineUsers, setOnlineUsers] = useState({});
  useEffect(() => {
    const r = ref(db, 'presence');
    onValue(r, snap => setOnlineUsers(snap.val() || {}));
    return () => off(r);
  }, []);
  return onlineUsers;
}

// ── Messages ──────────────────────────────────────────────
export function useMessages(channelId) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!channelId) return;
    const r = ref(db, `messages/${channelId}`);
    onValue(r, snap => {
      const data = snap.val();
      if (!data) { setMessages([]); return; }
      const msgs = Object.entries(data).map(([id, val]) => ({ id, ...val }));
      msgs.sort((a, b) => a.timestamp - b.timestamp);
      setMessages(msgs);
    });
    return () => off(r);
  }, [channelId]);

  const sendMessage = useCallback(async (channelId, userId, username, content, replyTo = null) => {
    await push(ref(db, `messages/${channelId}`), {
      userId, username, content,
      timestamp: Date.now(),
      reactions: {},
      pinned: false,
      edited: false,
      replyTo: replyTo
        ? { id: replyTo.id, content: replyTo.content.slice(0, 80), username: replyTo.username }
        : null,
    });
  }, []);

  const editMessage = useCallback(async (channelId, msgId, content) => {
    await update(ref(db, `messages/${channelId}/${msgId}`), { content, edited: true });
  }, []);

  const deleteMessage = useCallback(async (channelId, msgId) => {
    await remove(ref(db, `messages/${channelId}/${msgId}`));
  }, []);

  const pinMessage = useCallback(async (channelId, msgId, current) => {
    await update(ref(db, `messages/${channelId}/${msgId}`), { pinned: !current });
  }, []);

  const reactToMessage = useCallback(async (channelId, msgId, emoji, userId) => {
    const r = ref(db, `messages/${channelId}/${msgId}/reactions/${emoji}/${userId}`);
    const snap = await new Promise(res => onValue(r, res, { onlyOnce: true }));
    if (snap.exists()) await remove(r);
    else await set(r, true);
  }, []);

  return { messages, sendMessage, editMessage, deleteMessage, pinMessage, reactToMessage };
}

// ── Typing Indicator ──────────────────────────────────────
export function useTyping(channelId, userId, username) {
  const [typers, setTypers] = useState({});

  useEffect(() => {
    if (!channelId) return;
    const r = ref(db, `typing/${channelId}`);
    onValue(r, snap => setTypers(snap.val() || {}));
    return () => off(r);
  }, [channelId]);

  const setTyping = useCallback(async (isTyping) => {
    if (!channelId || !userId) return;
    const r = ref(db, `typing/${channelId}/${userId}`);
    if (isTyping) await set(r, { username, timestamp: Date.now() });
    else await remove(r);
  }, [channelId, userId, username]);

  const activeTypers = Object.entries(typers)
    .filter(([id, val]) => id !== userId && Date.now() - val.timestamp < 4000)
    .map(([, val]) => val.username);

  return { activeTypers, setTyping };
}
