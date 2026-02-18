import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar({ activePage, setActivePage }) {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [dropOpen, setDropOpen] = useState(false);

  const navLinks = [
    { id: 'dashboard',    label: '📊 Dashboard' },
    { id: 'transactions', label: '💳 Transactions' },
    { id: 'budget',       label: '🎯 Budget' },
    { id: 'analytics',    label: '📈 Analytics' },
  ];

  const handleLogout = async () => {
    setDropOpen(false);
    await logout();
    toast.success('Logged out. See you soon! 👋');
  };

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || 'U';

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <div style={styles.logo} onClick={() => setActivePage('dashboard')}>
          <span style={styles.logoIcon}>💰</span>
          <span style={styles.logoText}>FinTrack</span>
        </div>
        <div style={styles.links}>
          {navLinks.map(link => (
            <button key={link.id} style={{
              ...styles.navLink,
              color: activePage === link.id ? 'var(--primary)' : 'var(--text2)',
              background: activePage === link.id ? 'var(--primary-light)' : 'transparent',
            }} onClick={() => setActivePage(link.id)}>
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.right}>
        <button onClick={toggle} style={styles.iconBtn} title="Toggle theme">
          {dark ? '☀️' : '🌙'}
        </button>

        {/* User profile dropdown */}
        <div style={{ position: 'relative' }}>
          <button style={styles.profileBtn} onClick={() => setDropOpen(o => !o)}>
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" style={styles.avatar} />
            ) : (
              <div style={styles.avatarFallback}>{initials}</div>
            )}
            <div style={styles.profileInfo}>
              <span style={styles.profileName}>{displayName}</span>
              <span style={styles.profileEmail}>{user?.email}</span>
            </div>
            <span style={{ color: 'var(--text2)', fontSize: 12 }}>▾</span>
          </button>

          {dropOpen && (
            <>
              <div style={styles.overlay} onClick={() => setDropOpen(false)} />
              <div style={styles.dropdown}>
                <div style={styles.dropHeader}>
                  {user?.photoURL ? (
                    <img src={user.photoURL} alt="" style={styles.dropAvatar} />
                  ) : (
                    <div style={{ ...styles.avatarFallback, width: 44, height: 44, fontSize: 18 }}>{initials}</div>
                  )}
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{displayName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{user?.email}</div>
                  </div>
                </div>
                <hr style={styles.dropDivider} />
                {navLinks.map(link => (
                  <button key={link.id} style={styles.dropItem} onClick={() => { setActivePage(link.id); setDropOpen(false); }}>
                    {link.label}
                  </button>
                ))}
                <hr style={styles.dropDivider} />
                <button style={{ ...styles.dropItem, color: 'var(--expense)' }} onClick={handleLogout}>
                  🚪 Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    padding: '0 20px',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: 'var(--shadow)',
    gap: 12,
  },
  left: { display: 'flex', alignItems: 'center', gap: 20, overflow: 'hidden' },
  logo: { display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', flexShrink: 0 },
  logoIcon: { fontSize: 24 },
  logoText: { fontSize: 18, fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.5px' },
  links: { display: 'flex', gap: 2, overflow: 'hidden' },
  navLink: {
    padding: '7px 12px', borderRadius: 8, border: 'none',
    fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap',
  },
  right: { display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 },
  iconBtn: {
    background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: 8, width: 36, height: 36, fontSize: 16,
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
  },
  profileBtn: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '6px 10px', borderRadius: 10,
    background: 'var(--surface2)', border: '1px solid var(--border)',
    cursor: 'pointer', transition: 'all 0.2s',
  },
  avatar: { width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' },
  avatarFallback: {
    width: 30, height: 30, borderRadius: '50%',
    background: 'linear-gradient(135deg,#6c63ff,#4338ca)',
    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 12, fontWeight: 800, flexShrink: 0,
  },
  profileInfo: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1 },
  profileName: { fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1 },
  profileEmail: { fontSize: 11, color: 'var(--text2)', lineHeight: 1 },
  overlay: { position: 'fixed', inset: 0, zIndex: 199 },
  dropdown: {
    position: 'absolute', top: 46, right: 0,
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 14, minWidth: 220, padding: '8px',
    boxShadow: '0 12px 40px rgba(0,0,0,0.18)', zIndex: 200,
    animation: 'slideUp 0.15s ease',
  },
  dropHeader: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 10px 14px' },
  dropAvatar: { width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' },
  dropDivider: { border: 'none', borderTop: '1px solid var(--border)', margin: '4px 0' },
  dropItem: {
    width: '100%', padding: '9px 12px', textAlign: 'left',
    background: 'none', border: 'none', color: 'var(--text)',
    fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: 'pointer',
    transition: 'background 0.15s',
  },
};
