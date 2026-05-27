import { useState } from 'react'

export function SettingsPage() {
  const [exportFormat, setExportFormat] = useState('GLB')
  const [notifications, setNotifications] = useState(true)
  const [autoRefine, setAutoRefine] = useState(false)

  return (
    <div className="page-content">
      <div className="topbar">
        <div className="status-dot" />
        <div className="topbar-breadcrumb">
          <span className="active-crumb">Settings</span>
        </div>
      </div>

      <div style={{ padding: 32, maxWidth: 580, margin: '0 auto' }}>
        <div className="fade-up" style={{ marginBottom: 32 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>Preferences</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: '-0.02em' }}>Settings</h1>
        </div>

        <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 4, animationDelay: '60ms' }}>
          {/* Generation */}
          <SettingGroup label="Generation">
            <SettingRow label="Default export format" desc="Format used when downloading models">
              <select
                value={exportFormat}
                onChange={e => setExportFormat(e.target.value)}
                style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', color: 'var(--ink)', fontSize: 12, fontFamily: 'var(--font-mono)', cursor: 'pointer', outline: 'none' }}
              >
                {['GLB', 'STL', 'OBJ'].map(f => <option key={f}>{f}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Auto-refine suggestions" desc="Show AI suggestions for model improvements">
              <Toggle value={autoRefine} onChange={setAutoRefine} />
            </SettingRow>
          </SettingGroup>

          {/* Notifications */}
          <SettingGroup label="Notifications">
            <SettingRow label="Generation complete" desc="Get notified when a model finishes generating">
              <Toggle value={notifications} onChange={setNotifications} />
            </SettingRow>
          </SettingGroup>

          {/* Integrations */}
          <SettingGroup label="API">
            <SettingRow label="Supabase project" desc="Backend for auth and storage">
              <span className="chip green">Connected</span>
            </SettingRow>
            <SettingRow label="Tripo3D API" desc="Powers AI model generation">
              <span className="chip yellow">Configure</span>
            </SettingRow>
            <SettingRow label="Claude AI" desc="Prompt enhancement and refine suggestions">
              <span className="chip yellow">Configure</span>
            </SettingRow>
          </SettingGroup>
        </div>

        <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Forge · AI 3D Studio · v1.0.0
        </p>
      </div>
    </div>
  )
}

function SettingGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div className="nav-section-label" style={{ padding: '0 0 8px', color: 'var(--ink-40)' }}>{label}</div>
      <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

function SettingRow({ label, desc, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 11, color: 'var(--ink-40)' }}>{desc}</div>
      </div>
      <div style={{ flexShrink: 0, marginLeft: 16 }}>{children}</div>
    </div>
  )
}

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: 40, height: 22, borderRadius: 99, border: 'none', cursor: 'pointer',
        background: value ? 'var(--blue)' : 'var(--bg-4)',
        position: 'relative', transition: 'background 0.2s',
      }}
    >
      <div style={{
        position: 'absolute', top: 3, left: value ? 21 : 3,
        width: 16, height: 16, borderRadius: '50%',
        background: value ? 'var(--bg)' : 'var(--ink-40)',
        transition: 'left 0.2s',
      }} />
    </button>
  )
}
