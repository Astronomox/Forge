import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SAMPLE_PROMPTS } from '../lib/constants'
import { useState } from 'react'

export function LandingPage() {
  const [activePrompt, setActivePrompt] = useState(0)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', overflowX: 'hidden' }}>
      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        height: 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 36px',
        background: 'rgba(248,249,252,0.9)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
          Forge<em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>.</em>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link to="/login"><button className="btn btn-ghost btn-sm">Sign in</button></Link>
          <Link to="/register"><button className="btn btn-primary btn-sm">Get started</button></Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ paddingTop: 120, paddingBottom: 80, padding: '120px 36px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="fade-up" style={{ marginBottom: 18 }}>
          <span className="eyebrow">AI-Powered 3D Generation · Built in Lagos</span>
        </div>
        <h1 className="fade-up" style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 8vw, 100px)',
          lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--ink)',
          marginBottom: 24, animationDelay: '60ms',
        }}>
          From a sentence,<br />
          <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>a physical thing.</em>
        </h1>
        <p className="fade-up" style={{ fontSize: 18, color: 'var(--ink-70)', maxWidth: 520, lineHeight: 1.7, marginBottom: 40, animationDelay: '120ms' }}>
          Describe an object or attach a reference image. Our AI sculpts the mesh,
          you review it here — then we print and ship it. No CAD required.
        </p>
        <div className="fade-up" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', animationDelay: '180ms' }}>
          <Link to="/register">
            <button className="btn btn-primary btn-lg" style={{ gap: 10 }}>
              Start creating <ArrowRight size={16} />
            </button>
          </Link>
          <Link to="/login">
            <button className="btn btn-ghost btn-lg">Sign in</button>
          </Link>
        </div>
        <div className="fade-up" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 36, animationDelay: '240ms' }}>
          {['IMG → 3D', 'TEXT → 3D', 'REFINE', '~2 MIN'].map(f => (
            <span key={f} className="chip">{f}</span>
          ))}
        </div>
      </section>

      {/* Studio preview */}
      <section style={{ padding: '0 36px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          background: 'var(--bg-2)', border: '1px solid var(--border)',
          borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)',
        }}>
          {/* Fake topbar */}
          <div style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', borderBottom: '1px solid var(--border)', background: 'var(--bg-2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="status-dot" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-40)' }}>
                AI Studio / 001 · Ready
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['GLB', 'STL', 'OBJ'].map(f => <span key={f} className="chip">{f}</span>)}
            </div>
          </div>

          {/* Fake viewport */}
          <div style={{ height: 300, background: 'var(--bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}>
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2563eb" strokeWidth="0.6"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(37,99,235,0.2)' }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(37,99,235,0.2)' }} />
            <div style={{ textAlign: 'center', zIndex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink-20)', marginBottom: 6 }}>Conjure a model.</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontStyle: 'italic', color: 'var(--blue)', opacity: 0.7 }}>Print it.</div>
            </div>
          </div>

          {/* Prompt sparks */}
          <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span className="eyebrow-dim">Start from a spark</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)' }}>CLICK ANY TO TRY</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {SAMPLE_PROMPTS.slice(0, 4).map((p, i) => (
                <div
                  key={i} onClick={() => setActivePrompt(i)}
                  style={{
                    padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
                    border: `1px solid ${activePrompt === i ? 'var(--blue)' : 'var(--border)'}`,
                    background: activePrompt === i ? 'var(--blue-dimmer)' : 'var(--bg)',
                    transition: 'all 0.15s',
                  }}
                >
                  <div className="eyebrow" style={{ fontSize: 8, marginBottom: 4 }}>{p.category}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-70)', lineHeight: 1.4 }}>{p.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div style={{ padding: '12px 18px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-3)' }}>
            <div style={{ flex: 1, background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', color: 'var(--ink-20)', fontSize: 13 }}>
              {SAMPLE_PROMPTS[activePrompt].label}
            </div>
            <Link to="/register">
              <button className="btn btn-primary" style={{ height: 38 }}>Generate</button>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '0 36px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: 20 }}><span className="eyebrow">How it works</span></div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-0.02em', marginBottom: 50, color: 'var(--ink)' }}>
          Four moves from <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>idea</em> to object.
        </h2>
        <div className="grid-4" style={{ gap: 2 }}>
          {[
            { n: '01', title: 'Describe it', desc: 'Type what you want. Use natural language — no CAD vocabulary needed.' },
            { n: '02', title: 'AI sculpts', desc: 'Our pipeline generates the 3D mesh in under 2 minutes, textured and print-ready.' },
            { n: '03', title: 'Review', desc: 'Inspect in the 3D viewer. Rotate, zoom, refine with follow-up prompts.' },
            { n: '04', title: 'Download', desc: 'Export GLB, STL, or OBJ. Or hand off for printing.' },
          ].map(f => (
            <div key={f.n} style={{ padding: 24, borderTop: '2px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--blue)', marginBottom: 14 }}>{f.n}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 10, color: 'var(--ink)' }}>{f.title}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-40)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 36px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          {[
            { v: '< 15s', label: 'Preview time' },
            { v: 'GLB · STL · OBJ', label: 'Export formats' },
            { v: '48–72h', label: 'Print turnaround' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '30px 26px', background: 'var(--bg-2)', borderRight: i < 2 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink)', marginBottom: 6 }}>{s.v}</div>
              <div className="eyebrow-dim">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 36px 100px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>Ready when you are</span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 68px)', letterSpacing: '-0.02em', marginBottom: 24, lineHeight: 1.1, color: 'var(--ink)' }}>
          Think it. <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>We'll forge it.</em>
        </h2>
        <p style={{ color: 'var(--ink-40)', fontSize: 15, marginBottom: 36, lineHeight: 1.7 }}>Your idea, made real. No CAD, no friction.</p>
        <Link to="/register">
          <button className="btn btn-primary btn-lg">Start for free <ArrowRight size={16} /></button>
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '24px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, background: 'var(--bg-2)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)' }}>
          Forge<em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>.</em>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          AI · 3D · Print · Built in Lagos
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-20)' }}>© 2026</span>
      </footer>
    </div>
  )
}
