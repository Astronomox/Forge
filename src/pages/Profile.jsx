import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useModelsStore } from '../store/modelsStore'
import { User, Mail, Calendar, Package, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function ProfilePage() {
  const { user, signOut } = useAuthStore()
  const { models } = useModelsStore()
  const navigate = useNavigate()

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const avatar = user?.user_metadata?.avatar_url
  const initial = displayName[0]?.toUpperCase()
  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })
    : 'Recently'

  const completed = models.filter(m => m.status === 'complete').length

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="page-content">
      <div className="topbar">
        <div className="status-dot" />
        <div className="topbar-breadcrumb">
          <span className="active-crumb">Profile</span>
        </div>
      </div>

      <div style={{ padding: 32, maxWidth: 640, margin: '0 auto' }}>
        {/* Avatar + name */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 40 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'var(--blue-dim)', border: '2px solid var(--blue)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--blue)',
            overflow: 'hidden', flexShrink: 0,
          }}>
            {avatar ? <img src={avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initial}
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1.1, marginBottom: 4 }}>
              {displayName}
            </h1>
            <span className="chip green">{completed} models generated</span>
          </div>
        </div>

        {/* Info cards */}
        <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 1, borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 28, animationDelay: '60ms' }}>
          {[
            { icon: Mail, label: 'Email', value: user?.email || 'Not set' },
            { icon: User, label: 'Display name', value: displayName },
            { icon: Calendar, label: 'Member since', value: joinDate },
            { icon: Package, label: 'Models generated', value: `${completed}` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px',
              background: 'var(--bg-2)', borderBottom: '1px solid var(--border)',
            }}>
              <Icon size={14} style={{ color: 'var(--blue)', flexShrink: 0 }} />
              <span className="eyebrow-dim" style={{ width: 120, flexShrink: 0 }}>{label}</span>
              <span style={{ fontSize: 13, color: 'var(--ink-70)' }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 10, animationDelay: '120ms' }}>
          <button
            className="btn btn-danger"
            onClick={handleSignOut}
            style={{ width: '100%', justifyContent: 'center', height: 42, gap: 8 }}
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>

        {/* Privacy note */}
        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-20)', marginTop: 24, fontFamily: 'var(--font-mono)' }}>
          WE NEVER SHARE YOUR DATA · WE DON'T SELL YOUR MODELS
        </p>
      </div>
    </div>
  )
}
