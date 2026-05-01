import React, { useState } from 'react';
import { DECORATIONS, AVATARS_COLORS } from '../data/initialData';
import Avatar from './Avatar';

export default function LoginScreen({ onLogin, onRegister }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [step, setStep] = useState(1);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Register fields
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [selectedColor, setSelectedColor] = useState(AVATARS_COLORS[0]);
  const [selectedDeco, setSelectedDeco] = useState('galaxy');

  const previewUser = {
    username: regUsername || 'Preview',
    avatarColor: selectedColor,
    decoration: selectedDeco,
    status: 'online',
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) return;
    setLoginError('');
    setLoginLoading(true);
    try {
      await onLogin(loginEmail.trim(), loginPassword);
    } catch (err) {
      setLoginError(friendlyError(err.code));
      setLoginLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!regUsername.trim() || !regEmail.trim() || !regPassword) return;
    if (regPassword !== regConfirm) { setRegError('Passwords do not match'); return; }
    if (regPassword.length < 6) { setRegError('Password must be at least 6 characters'); return; }
    setRegError('');
    setRegLoading(true);
    try {
      await onRegister(regEmail.trim(), regPassword, regUsername.trim(), selectedColor, selectedDeco);
    } catch (err) {
      setRegError(friendlyError(err.code));
      setRegLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh', background: 'var(--bg-darkest)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(91,110,245,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(155,89,182,0.1) 0%, transparent 60%)',
    }}>
      <div style={{
        width: 440, background: '#18191c', borderRadius: 16,
        overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        animation: 'popIn 0.3s ease',
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #5b6ef5 0%, #9b59b6 100%)',
          padding: '28px 24px', textAlign: 'center',
        }}>
          <div style={{ fontSize: 36, marginBottom: 6 }}>💬</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Nexus Chat</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
            {mode === 'login' ? 'Welcome back!' : 'Create your account'}
          </div>
        </div>

        {/* Tab Switch */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {['login', 'register'].map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setStep(1); setLoginError(''); setRegError(''); }}
              style={{
                flex: 1, padding: '14px', fontSize: 14, fontWeight: 700,
                color: mode === m ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: mode === m ? '2px solid var(--accent)' : '2px solid transparent',
                background: 'none', transition: 'all 0.15s', textTransform: 'capitalize',
              }}
            >
              {m === 'login' ? '🔑 Sign In' : '✨ Create Account'}
            </button>
          ))}
        </div>

        <div style={{ padding: '24px' }}>

          {/* ── LOGIN FORM ── */}
          {mode === 'login' && (
            <form onSubmit={handleLogin}>
              <Field label="Email">
                <input
                  type="email"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoFocus
                  style={inputStyle}
                  onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                  onBlur={e => e.target.style.border = '1px solid var(--border)'}
                />
              </Field>

              <Field label="Password">
                <div style={{ position: 'relative' }}>
                  <input
                    type={showLoginPass ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    style={{ ...inputStyle, paddingRight: 44 }}
                    onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                    onBlur={e => e.target.style.border = '1px solid var(--border)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPass(p => !p)}
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: 'var(--text-muted)' }}
                  >
                    {showLoginPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </Field>

              {loginError && <ErrorBox>{loginError}</ErrorBox>}

              <button
                type="submit"
                disabled={loginLoading || !loginEmail.trim() || !loginPassword}
                style={submitStyle(loginEmail.trim() && loginPassword && !loginLoading)}
              >
                {loginLoading ? 'Signing in...' : '🔑 Sign In'}
              </button>

              <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13, color: 'var(--text-muted)' }}>
                Don't have an account?{' '}
                <span onClick={() => setMode('register')} style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}>
                  Create one
                </span>
              </div>
            </form>
          )}

          {/* ── REGISTER FORM ── */}
          {mode === 'register' && (
            <>
              {/* Step indicator */}
              <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
                {[1, 2].map(s => (
                  <div key={s} style={{
                    flex: 1, height: 4, borderRadius: 2,
                    background: step >= s ? 'var(--accent)' : 'var(--bg-light)',
                    transition: 'background 0.3s',
                  }} />
                ))}
              </div>

              {step === 1 && (
                <>
                  <Field label="Username">
                    <input
                      value={regUsername}
                      onChange={e => setRegUsername(e.target.value)}
                      placeholder="Pick a cool username"
                      autoFocus
                      maxLength={32}
                      style={inputStyle}
                      onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                      onBlur={e => e.target.style.border = '1px solid var(--border)'}
                    />
                  </Field>

                  <Field label="Email">
                    <input
                      type="email"
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={inputStyle}
                      onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                      onBlur={e => e.target.style.border = '1px solid var(--border)'}
                    />
                  </Field>

                  <Field label="Password">
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showRegPass ? 'text' : 'password'}
                        value={regPassword}
                        onChange={e => setRegPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        style={{ ...inputStyle, paddingRight: 44 }}
                        onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                        onBlur={e => e.target.style.border = '1px solid var(--border)'}
                      />
                      <button type="button" onClick={() => setShowRegPass(p => !p)}
                        style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: 'var(--text-muted)' }}>
                        {showRegPass ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </Field>

                  <Field label="Confirm Password">
                    <input
                      type="password"
                      value={regConfirm}
                      onChange={e => setRegConfirm(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && regUsername && regEmail && regPassword && regConfirm && setStep(2)}
                      placeholder="Repeat your password"
                      style={inputStyle}
                      onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                      onBlur={e => e.target.style.border = '1px solid var(--border)'}
                    />
                  </Field>

                  {regPassword && regConfirm && regPassword !== regConfirm && (
                    <ErrorBox>Passwords do not match</ErrorBox>
                  )}

                  <button
                    onClick={() => setStep(2)}
                    disabled={!regUsername.trim() || !regEmail.trim() || !regPassword || regPassword !== regConfirm}
                    style={submitStyle(regUsername.trim() && regEmail.trim() && regPassword && regPassword === regConfirm)}
                  >
                    Next → Choose Your Look
                  </button>

                  <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13, color: 'var(--text-muted)' }}>
                    Already have an account?{' '}
                    <span onClick={() => setMode('login')} style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}>Sign in</span>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  {/* Avatar preview */}
                  <div style={{ textAlign: 'center', marginBottom: 20 }}>
                    <Avatar user={previewUser} size={72} showStatus showDeco />
                    <div style={{ marginTop: 10, fontSize: 16, fontWeight: 700 }}>{regUsername}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{regEmail}</div>
                  </div>

                  {/* Color picker */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>Avatar Color</div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {AVATARS_COLORS.map((col, i) => (
                        <div key={i} onClick={() => setSelectedColor(col)} style={{
                          width: 36, height: 36, borderRadius: '50%', background: col.bg, cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          border: selectedColor.bg === col.bg ? '3px solid #fff' : '3px solid transparent',
                          boxShadow: selectedColor.bg === col.bg ? `0 0 0 2px ${col.bg}` : 'none',
                          transition: 'all 0.15s', fontSize: 13, fontWeight: 700, color: col.text,
                        }}>
                          {regUsername[0]?.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Decoration picker */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>Avatar Decoration</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                      {DECORATIONS.map(d => (
                        <div key={d.id} onClick={() => setSelectedDeco(d.id)} style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                          padding: 8, borderRadius: 8, cursor: 'pointer',
                          border: `2px solid ${selectedDeco === d.id ? 'var(--accent)' : 'var(--border)'}`,
                          background: selectedDeco === d.id ? 'var(--accent-muted)' : 'var(--bg-light)',
                          transition: 'all 0.15s',
                        }}>
                          <Avatar user={{ ...previewUser, decoration: d.id }} size={36} showDeco />
                          <span style={{ fontSize: 9, fontWeight: 600, color: selectedDeco === d.id ? 'var(--accent)' : 'var(--text-muted)', textAlign: 'center' }}>{d.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {regError && <ErrorBox>{regError}</ErrorBox>}

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => setStep(1)} style={{
                      flex: 1, padding: 12, borderRadius: 8, fontSize: 14, fontWeight: 600,
                      background: 'var(--bg-light)', color: 'var(--text-secondary)', border: '1px solid var(--border)',
                    }}>← Back</button>
                    <button onClick={handleRegister} disabled={regLoading} style={submitStyle(!regLoading)}>
                      {regLoading ? 'Creating...' : '🚀 Create Account'}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%', background: 'var(--bg-input)', color: 'var(--text-primary)',
  border: '1px solid var(--border)', borderRadius: 8, padding: '11px 14px', fontSize: 14,
  transition: 'border 0.2s',
};

const submitStyle = (enabled) => ({
  width: '100%', padding: '12px', borderRadius: 8, fontSize: 15, fontWeight: 700,
  background: enabled ? 'var(--accent)' : 'var(--bg-light)',
  color: enabled ? '#fff' : 'var(--text-muted)',
  transition: 'all 0.2s', cursor: enabled ? 'pointer' : 'not-allowed',
  marginTop: 4,
});

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

function ErrorBox({ children }) {
  return (
    <div style={{
      background: 'rgba(237,66,69,0.15)', border: '1px solid rgba(237,66,69,0.4)',
      color: '#ff7b7d', borderRadius: 8, padding: '10px 14px', fontSize: 13,
      marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8,
    }}>
      ⚠️ {children}
    </div>
  );
}

function friendlyError(code) {
  const map = {
    'auth/user-not-found': 'No account found with that email.',
    'auth/wrong-password': 'Incorrect password. Try again.',
    'auth/email-already-in-use': 'That email is already registered.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment.',
    'auth/network-request-failed': 'Network error. Check your connection.',
    'auth/invalid-credential': 'Incorrect email or password.',
  };
  return map[code] || 'Something went wrong. Please try again.';
}
