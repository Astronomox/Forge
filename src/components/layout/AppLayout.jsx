import { NavLink, useNavigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { LayoutDashboard, Wand2, Image, History, User, LogOut, Settings } from 'lucide-react'

const NAV = [
  { label: 'Overview',   to: '/dashboard',   icon: LayoutDashboard },
  { label: 'AI Studio',  to: '/studio',       icon: Wand2, badge: 'AI' },
  { label: 'Image → 3D', to: '/image-to-3d',  icon: Image },
  { label: 'History',    to: '/history',      icon: History },
]
const BOTTOM_NAV = [
  { label: 'Profile',  to: '/profile',  icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
]

export function AppLayout() {
  const { user, signOut } = useAuthStore()
  const navigate = useNavigate()
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const avatar = user?.user_metadata?.avatar_url
  const initial = displayName[0]?.toUpperCase()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <NavLink to="/dashboard">
            <span className="wordmark">Forge<em>.</em></span>
          </NavLink>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-section-label">Studio</div>
          {NAV.map(({ label, to, icon: Icon, badge }) => (
            <NavLink key={to} to={to} end={to === '/dashboard'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={15} />
              <span style={{ flex: 1 }}>{label}</span>
              {badge && (
                <span style={{ background: 'var(--blue)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 8, padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
          <div className="nav-section-label" style={{ marginTop: 16 }}>Account</div>
          {BOTTOM_NAV.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={15} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-avatar">
            {avatar ? <img src={avatar} alt={displayName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initial}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="sidebar-user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{displayName}</div>
            <div className="sidebar-user-email" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
          </div>
          <button onClick={async () => { await signOut(); navigate('/login') }} className="btn-icon" title="Sign out" style={{ flexShrink: 0 }}>
            <LogOut size={13} />
          </button>
        </div>
      </aside>
      <div className="main-area"><Outlet /></div>
    </div>
  )
}
