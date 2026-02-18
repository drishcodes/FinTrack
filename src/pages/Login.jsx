import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Login() {
  const { loginWithEmail, loginWithGoogle, resetPassword } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  const [form, setForm]       = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill in all fields'); return; }
    setLoading(true);
    try {
      await loginWithEmail(form.email, form.password);
      toast.success('Welcome back! 👋');
      nav('/');
    } catch (err) {
      const msg = err.code === 'auth/invalid-credential' ? 'Invalid email or password'
        : err.code === 'auth/too-many-requests' ? 'Too many attempts. Try again later.'
        : 'Login failed. Please try again.';
      toast.error(msg);
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google! 🎉');
      nav('/');
    } catch { toast.error('Google sign-in failed. Try again.'); }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (!resetEmail) { toast.error('Enter your email'); return; }
    try {
      await resetPassword(resetEmail);
      toast.success('📧 Reset link sent! Check your email.');
      setShowReset(false);
    } catch { toast.error('Could not send reset email.'); }
  };

  return (
    <div style={styles.page}>
      {/* Theme toggle */}
      <button onClick={toggle} style={styles.themeBtn}>{dark ? '☀️' : '🌙'}</button>

      <div style={styles.container}>
        {/* Left branding panel */}
        <div style={styles.brand}>
          <div style={styles.brandInner}>
            <div style={styles.brandLogo}>💰</div>
            <h1 style={styles.brandTitle}>FinTrack</h1>
            <p style={styles.brandSub}>Your smart personal finance manager</p>
            <div style={styles.features}>
              {['📊 Visual analytics & charts', '🎯 Budget tracking per category', '💳 Full transaction history', '⬇️ Export data as CSV', '🌙 Dark & light mode'].map(f => (
                <div key={f} style={styles.featureItem}>{f}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div style={styles.formPanel}>
          <div style={styles.formBox}>
            {!showReset ? (
              <>
                <div style={styles.formHeader}>
                  <h2 style={styles.formTitle}>Sign In</h2>
                  <p style={styles.formSub}>Welcome back! Please enter your details.</p>
                </div>

                <button onClick={handleGoogle} style={styles.googleBtn}>
                  <svg width="20" height="20" viewBox="0 0 48 48">
                    <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.1-4z"/>
                    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 35.5 26.9 36.5 24 36.5c-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.5 40 16.3 44 24 44z"/>
                    <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.5l6.2 5.2C41 35.2 44 30 44 24c0-1.3-.1-2.7-.4-4z"/>
                  </svg>
                  Continue with Google
                </button>

                <div style={styles.divider}><span style={styles.dividerText}>or sign in with email</span></div>

                <form onSubmit={handleSubmit} style={styles.form}>
                  <div style={styles.field}>
                    <label style={styles.label}>Email address</label>
                    <input className="input" name="email" type="email"
                      placeholder="you@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div style={styles.field}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <label style={styles.label}>Password</label>
                      <button type="button" style={styles.forgotBtn} onClick={() => setShowReset(true)}>
                        Forgot password?
                      </button>
                    </div>
                    <div style={styles.passWrap}>
                      <input className="input" name="password" type={showPass ? 'text' : 'password'}
                        placeholder="••••••••" value={form.password} onChange={handleChange} required style={{ paddingRight: 40 }} />
                      <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(s => !s)}>
                        {showPass ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary"
                    style={{ width: '100%', padding: '13px', fontSize: 15 }} disabled={loading}>
                    {loading ? '⏳ Signing in...' : '🚀 Sign In'}
                  </button>
                </form>

                <p style={styles.footer}>
                  Don't have an account?{' '}
                  <Link to="/register" style={styles.link}>Create one free →</Link>
                </p>
              </>
            ) : (
              <>
                <div style={styles.formHeader}>
                  <h2 style={styles.formTitle}>Reset Password</h2>
                  <p style={styles.formSub}>Enter your email and we'll send you a reset link.</p>
                </div>
                <form onSubmit={handleReset} style={styles.form}>
                  <div style={styles.field}>
                    <label style={styles.label}>Email address</label>
                    <input className="input" type="email" placeholder="you@example.com"
                      value={resetEmail} onChange={e => setResetEmail(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15 }}>
                    📧 Send Reset Link
                  </button>
                  <button type="button" className="btn btn-ghost" style={{ width: '100%', padding: '11px' }}
                    onClick={() => setShowReset(false)}>← Back to Login</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'stretch', position: 'relative' },
  themeBtn: {
    position: 'fixed', top: 16, right: 16, zIndex: 100,
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 10, width: 40, height: 40, fontSize: 18, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  container: { display: 'flex', width: '100%', minHeight: '100vh' },
  brand: {
    flex: 1, background: 'linear-gradient(135deg, #6c63ff 0%, #5a52e0 50%, #4338ca 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, minHeight: '100vh',
  },
  brandInner: { maxWidth: 420, color: 'white' },
  brandLogo: { fontSize: 64, marginBottom: 16 },
  brandTitle: { fontSize: 42, fontWeight: 900, letterSpacing: '-1px', marginBottom: 8 },
  brandSub: { fontSize: 18, opacity: 0.85, marginBottom: 40 },
  features: { display: 'flex', flexDirection: 'column', gap: 14 },
  featureItem: { fontSize: 15, opacity: 0.9, display: 'flex', alignItems: 'center', gap: 8 },
  formPanel: {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 32, background: 'var(--bg)',
  },
  formBox: { width: '100%', maxWidth: 420 },
  formHeader: { marginBottom: 28 },
  formTitle: { fontSize: 28, fontWeight: 800, color: 'var(--text)', marginBottom: 6 },
  formSub: { fontSize: 14, color: 'var(--text2)' },
  googleBtn: {
    width: '100%', padding: '13px 16px', borderRadius: 10,
    border: '1.5px solid var(--border)', background: 'var(--surface)',
    color: 'var(--text)', fontSize: 14, fontWeight: 600,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    cursor: 'pointer', transition: 'all 0.2s', marginBottom: 20,
  },
  divider: { textAlign: 'center', margin: '20px 0', position: 'relative' },
  dividerText: {
    fontSize: 13, color: 'var(--text2)', background: 'var(--bg)',
    padding: '0 12px', position: 'relative', zIndex: 1,
  },
  form: { display: 'flex', flexDirection: 'column', gap: 18 },
  field: { display: 'flex', flexDirection: 'column', gap: 7 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--text)' },
  forgotBtn: { background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, cursor: 'pointer' },
  passWrap: { position: 'relative' },
  eyeBtn: { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text2)' },
  link: { color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' },
};
