import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Register() {
  const { registerWithEmail, loginWithGoogle } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email) errs.email = 'Email is required';
    if (form.password.length < 6) errs.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) errs.confirm = "Passwords don't match";
    return errs;
  };

  const strength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'transparent' };
    let s = 0;
    if (pass.length >= 6) s++;
    if (pass.length >= 10) s++;
    if (/[A-Z]/.test(pass)) s++;
    if (/[0-9]/.test(pass)) s++;
    if (/[^a-zA-Z0-9]/.test(pass)) s++;
    const levels = [
      { score: 0, label: '', color: 'transparent' },
      { score: 1, label: 'Weak', color: 'var(--expense)' },
      { score: 2, label: 'Fair', color: 'var(--warning)' },
      { score: 3, label: 'Good', color: '#84cc16' },
      { score: 4, label: 'Strong', color: 'var(--income)' },
      { score: 5, label: 'Very Strong', color: 'var(--income)' },
    ];
    return levels[Math.min(s, 5)];
  };
  const pw = strength(form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await registerWithEmail(form.email, form.password, form.name);
      toast.success('Account created! Welcome 🎉');
      nav('/');
    } catch (err) {
      const msg = err.code === 'auth/email-already-in-use' ? 'This email is already registered.'
        : err.code === 'auth/weak-password' ? 'Password is too weak.'
        : 'Registration failed. Please try again.';
      toast.error(msg);
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed up with Google! 🎉');
      nav('/');
    } catch { toast.error('Google sign-up failed.'); }
  };

  return (
    <div style={styles.page}>
      <button onClick={toggle} style={styles.themeBtn}>{dark ? '☀️' : '🌙'}</button>

      <div style={styles.container}>
        <div style={styles.brand}>
          <div style={styles.brandInner}>
            <div style={styles.brandLogo}>💰</div>
            <h1 style={styles.brandTitle}>Join FinTrack</h1>
            <p style={styles.brandSub}>Start managing your finances smarter today.</p>
            <div style={styles.steps}>
              {[
                ['1', 'Create your account', 'Sign up in under 30 seconds'],
                ['2', 'Add your transactions', 'Log income and expenses easily'],
                ['3', 'Track & grow', 'View charts and hit your budget goals'],
              ].map(([n, t, s]) => (
                <div key={n} style={styles.step}>
                  <div style={styles.stepNum}>{n}</div>
                  <div>
                    <div style={styles.stepTitle}>{t}</div>
                    <div style={styles.stepSub}>{s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.formPanel}>
          <div style={styles.formBox}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Create Account</h2>
              <p style={styles.formSub}>Free forever. No credit card needed.</p>
            </div>

            <button onClick={handleGoogle} style={styles.googleBtn}>
              <svg width="20" height="20" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.1-4z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 35.5 26.9 36.5 24 36.5c-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.5 40 16.3 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.5l6.2 5.2C41 35.2 44 30 44 24c0-1.3-.1-2.7-.4-4z"/>
              </svg>
              Sign up with Google
            </button>

            <div style={styles.divider}><span style={styles.dividerText}>or register with email</span></div>

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Full Name</label>
                <input className="input" name="name" placeholder="John Doe"
                  value={form.name} onChange={handleChange} />
                {errors.name && <span style={styles.err}>{errors.name}</span>}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Email Address</label>
                <input className="input" name="email" type="email" placeholder="you@example.com"
                  value={form.email} onChange={handleChange} />
                {errors.email && <span style={styles.err}>{errors.email}</span>}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Password</label>
                <div style={styles.passWrap}>
                  <input className="input" name="password" type={showPass ? 'text' : 'password'}
                    placeholder="Min 6 characters" value={form.password}
                    onChange={handleChange} style={{ paddingRight: 40 }} />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(s => !s)}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                {form.password && (
                  <div style={{ marginTop: 6 }}>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                      {[1,2,3,4,5].map(i => (
                        <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i <= pw.score ? pw.color : 'var(--border)', transition: 'background 0.3s' }} />
                      ))}
                    </div>
                    <span style={{ fontSize: 11, color: pw.color, fontWeight: 600 }}>{pw.label}</span>
                  </div>
                )}
                {errors.password && <span style={styles.err}>{errors.password}</span>}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Confirm Password</label>
                <input className="input" name="confirm" type="password" placeholder="Repeat password"
                  value={form.confirm} onChange={handleChange} />
                {errors.confirm && <span style={styles.err}>{errors.confirm}</span>}
              </div>

              <button type="submit" className="btn btn-primary"
                style={{ width: '100%', padding: '13px', fontSize: 15 }} disabled={loading}>
                {loading ? '⏳ Creating account...' : '✨ Create Account'}
              </button>
            </form>

            <p style={styles.footer}>
              Already have an account?{' '}
              <Link to="/login" style={styles.link}>Sign in →</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', position: 'relative' },
  themeBtn: {
    position: 'fixed', top: 16, right: 16, zIndex: 100,
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 10, width: 40, height: 40, fontSize: 18, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  container: { display: 'flex', width: '100%', minHeight: '100vh' },
  brand: {
    flex: 1, background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48,
  },
  brandInner: { maxWidth: 400, color: 'white' },
  brandLogo: { fontSize: 64, marginBottom: 16 },
  brandTitle: { fontSize: 38, fontWeight: 900, letterSpacing: '-1px', marginBottom: 8 },
  brandSub: { fontSize: 17, opacity: 0.85, marginBottom: 40 },
  steps: { display: 'flex', flexDirection: 'column', gap: 20 },
  step: { display: 'flex', alignItems: 'flex-start', gap: 14 },
  stepNum: {
    width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.25)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, fontSize: 14, flexShrink: 0,
  },
  stepTitle: { fontWeight: 700, fontSize: 15 },
  stepSub: { fontSize: 13, opacity: 0.8, marginTop: 2 },
  formPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, background: 'var(--bg)' },
  formBox: { width: '100%', maxWidth: 420 },
  formHeader: { marginBottom: 24 },
  formTitle: { fontSize: 28, fontWeight: 800, color: 'var(--text)', marginBottom: 6 },
  formSub: { fontSize: 14, color: 'var(--text2)' },
  googleBtn: {
    width: '100%', padding: '13px 16px', borderRadius: 10,
    border: '1.5px solid var(--border)', background: 'var(--surface)',
    color: 'var(--text)', fontSize: 14, fontWeight: 600,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    cursor: 'pointer', transition: 'all 0.2s', marginBottom: 20,
  },
  divider: { textAlign: 'center', margin: '16px 0' },
  dividerText: { fontSize: 13, color: 'var(--text2)', background: 'var(--bg)', padding: '0 12px' },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--text)' },
  passWrap: { position: 'relative' },
  eyeBtn: { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 },
  err: { fontSize: 12, color: 'var(--expense)', fontWeight: 500 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text2)' },
  link: { color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' },
};
