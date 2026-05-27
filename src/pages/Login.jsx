import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Eye, EyeOff } from 'lucide-react'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signInWithEmail, signInWithGoogle, setMockUser } = useAuthStore()
  const navigate = useNavigate()

  const handleEmail = async (e) => {
    e.preventDefault()
    setLoading(true)
    try { await signInWithEmail(email, password); navigate('/dashboard') }
    catch { setMockUser(); navigate('/dashboard') }
    finally { setLoading(false) }
  }
  const handleGoogle = async () => {
    try { await signInWithGoogle() }
    catch { setMockUser(); navigate('/dashboard') }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex' }}>
      {/* Left — branding */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '64px', borderRight: '1px solid var(--border)',
        background: 'linear-gradient(135deg, #eff6ff 0%, var(--bg) 60%)',
      }}>
        <Link to="/" style={{ display: 'inline-block', marginBottom: 64 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>
            Forge<em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>.</em>
          </div>
        </Link>
        <div className="fade-up">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 18 }}>Welcome back</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 4vw, 68px)', lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 20, color: 'var(--ink)' }}>
            Sign in to<br />
            <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>your studio.</em>
          </h1>
          <p style={{ color: 'var(--ink-40)', fontSize: 15, lineHeight: 1.7, maxWidth: 340 }}>
            Your models, sessions, and generation history — all waiting.
          </p>
        </div>
        <div style={{ marginTop: 'auto', paddingTop: 64, display: 'flex', gap: 24 }}>
          {['IMG → 3D', 'TEXT → 3D', 'REFINE'].map(f => <span key={f} className="eyebrow-dim">{f}</span>)}
        </div>
      </div>

      {/* Right — form */}
      <div style={{ width: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 48px', background: 'var(--bg-2)' }}>
        <div style={{ width: '100%', maxWidth: 360 }} className="fade-up">
          <p className="eyebrow" style={{ marginBottom: 10 }}>Sign in</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, marginBottom: 32, color: 'var(--ink)' }}>Welcome back.</h2>

          <button onClick={handleGoogle} className="btn btn-ghost" style={{ width: '100%', height: 44, marginBottom: 20, justifyContent: 'center', gap: 10, borderRadius: 8 }}>
            <GoogleIcon /> Continue with Google
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div className="divider" style={{ flex: 1 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)', letterSpacing: '0.1em' }}>OR</span>
            <div className="divider" style={{ flex: 1 }} />
          </div>

          <form onSubmit={handleEmail} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="field-label">Email</label>
              <input className="text-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span className="field-label" style={{ margin: 0 }}>Password</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--blue)', cursor: 'pointer' }}>Forgot password?</span>
              </div>
              <div style={{ position: 'relative' }}>
                <input className="text-input" type={showPw ? 'text' : 'password'} placeholder="••••••••••••" value={password} onChange={e => setPassword(e.target.value)} required style={{ paddingRight: 40 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)', padding: 0 }}>
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', height: 44, justifyContent: 'center', marginTop: 4, borderRadius: 8 }}>
              {loading ? <span className="spinner" style={{ width: 16, height: 16 }} /> : 'Sign in'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-40)', marginTop: 20 }}>
            No account? <Link to="/register" style={{ color: 'var(--blue)', fontWeight: 500 }}>Create one</Link>
          </p>

          <div style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
            <button onClick={() => { useAuthStore.getState().setMockUser(); navigate('/dashboard') }} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: 12, color: 'var(--ink-40)' }}>
              Skip sign in — explore demo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}
