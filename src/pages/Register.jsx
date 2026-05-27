import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export function RegisterPage() {
  const [step, setStep] = useState(1)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUpWithEmail, signInWithGoogle, setMockUser } = useAuthStore()
  const navigate = useNavigate()

  const handleContinue = (e) => { e.preventDefault(); if (!firstName || !email) return; setStep(2) }
  const handleCreate = async (e) => {
    e.preventDefault(); setLoading(true)
    try { await signUpWithEmail(email, password, `${firstName} ${lastName}`); navigate('/dashboard') }
    catch { setMockUser(); navigate('/dashboard') }
    finally { setLoading(false) }
  }
  const handleGoogle = async () => {
    try { await signInWithGoogle() }
    catch { setMockUser(); navigate('/dashboard') }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex' }}>
      {/* Left */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: 64, borderRight: '1px solid var(--border)',
        background: 'linear-gradient(135deg, #eff6ff 0%, var(--bg) 60%)',
      }}>
        <Link to="/" style={{ display: 'inline-block', marginBottom: 64 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>
            Forge<em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>.</em>
          </div>
        </Link>
        <span className="eyebrow" style={{ display: 'block', marginBottom: 18 }}>Create your account</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 4vw, 68px)', lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 20, color: 'var(--ink)' }}>
          From idea,<br /><em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>to object.</em>
        </h1>
        <p style={{ color: 'var(--ink-40)', fontSize: 15, lineHeight: 1.7, maxWidth: 340 }}>
          Describe an idea or upload a photo. Our AI builds the 3D model.
        </p>
        {/* Steps */}
        <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[{ n: 1, label: 'Identity' }, { n: 2, label: 'Access' }].map(s => (
            <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: step >= s.n ? 'var(--blue)' : 'var(--bg-4)',
                border: `1.5px solid ${step >= s.n ? 'var(--blue)' : 'var(--border-mid)'}`,
                fontFamily: 'var(--font-mono)', fontSize: 11,
                color: step >= s.n ? '#fff' : 'var(--ink-40)',
                transition: 'all 0.2s',
              }}>
                {step > s.n ? '✓' : s.n}
              </div>
              <span style={{ fontSize: 13, color: step >= s.n ? 'var(--ink-70)' : 'var(--ink-40)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right */}
      <div style={{ width: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 48px', background: 'var(--bg-2)' }}>
        <div style={{ width: '100%', maxWidth: 360 }} className="fade-up">
          {step === 1 ? (
            <>
              <span className="eyebrow-dim" style={{ display: 'block', marginBottom: 6 }}>Step 1 of 2</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, marginBottom: 28, color: 'var(--ink)' }}>
                Tell us who <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>you are.</em>
              </h2>
              <button onClick={handleGoogle} className="btn btn-ghost" style={{ width: '100%', height: 44, marginBottom: 20, justifyContent: 'center', gap: 10, borderRadius: 8 }}>
                <GoogleIcon /> Continue with Google
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div className="divider" style={{ flex: 1 }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)', letterSpacing: '0.1em' }}>OR</span>
                <div className="divider" style={{ flex: 1 }} />
              </div>
              <form onSubmit={handleContinue} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="grid-2" style={{ gap: 12 }}>
                  <div>
                    <label className="field-label">First name</label>
                    <input className="text-input" placeholder="Ada" value={firstName} onChange={e => setFirstName(e.target.value)} required />
                  </div>
                  <div>
                    <label className="field-label">Last name</label>
                    <input className="text-input" placeholder="Okafor" value={lastName} onChange={e => setLastName(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="field-label">Email</label>
                  <input className="text-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <button className="btn btn-primary" type="submit" style={{ width: '100%', height: 44, justifyContent: 'center', marginTop: 4, borderRadius: 8 }}>Continue</button>
              </form>
              <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-40)', marginTop: 20 }}>
                Have an account? <Link to="/login" style={{ color: 'var(--blue)', fontWeight: 500 }}>Sign in</Link>
              </p>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-40)', fontSize: 12, marginBottom: 24, cursor: 'pointer' }}>← Back</button>
              <span className="eyebrow-dim" style={{ display: 'block', marginBottom: 6 }}>Step 2 of 2</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, marginBottom: 28, color: 'var(--ink)' }}>
                Almost <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>done.</em>
              </h2>
              <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label className="field-label">Password</label>
                  <input className="text-input" type="password" placeholder="••••••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
                </div>
                <div style={{ padding: '12px 14px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8 }}>
                  <div className="eyebrow-dim" style={{ marginBottom: 8 }}>Account summary</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="sidebar-avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{firstName[0]?.toUpperCase()}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{firstName} {lastName}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-40)' }}>{email}</div>
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', height: 44, justifyContent: 'center', marginTop: 4, borderRadius: 8 }}>
                  {loading ? <span className="spinner" style={{ width: 16, height: 16 }} /> : 'Create account →'}
                </button>
              </form>
              <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-20)', marginTop: 16 }}>By creating an account you agree to our Terms and Privacy Policy.</p>
            </>
          )}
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
