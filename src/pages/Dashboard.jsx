import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { useModelsStore } from '../store/modelsStore'
import { ArrowRight, Wand2, Image, Package, TrendingUp } from 'lucide-react'
import { ModelCard } from '../components/studio/ModelCard'

export function DashboardPage() {
  const { user } = useAuthStore()
  const { models, selectModel, fetchModels } = useModelsStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (user?.id) fetchModels(user.id)
  }, [user?.id])

  const displayName = user?.user_metadata?.full_name?.split(' ')[0] || 'there'
  const completed = models.filter(m => m.status === 'complete')
  const recent = models.slice(0, 4)

  return (
    <div className="page-content">
      <div style={{ padding: '32px 32px 0' }}>
        <div className="fade-up" style={{ marginBottom: 32 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 10 }}>Welcome back</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
            {displayName}, <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>what'll we forge today?</em>
          </h1>
          <p style={{ color: 'var(--ink-40)', fontSize: 14, marginTop: 10, lineHeight: 1.6 }}>
            Your generations, models, and sessions — all in one place.
          </p>
        </div>

        <div className="fade-up" style={{ display: 'flex', gap: 10, marginBottom: 36, animationDelay: '60ms' }}>
          <Link to="/studio">
            <button className="btn btn-primary" style={{ gap: 8 }}><Wand2 size={14} /> New generation</button>
          </Link>
          <Link to="/image-to-3d">
            <button className="btn btn-ghost" style={{ gap: 8 }}><Image size={14} /> Image to 3D</button>
          </Link>
        </div>

        <div className="fade-up grid-3" style={{ marginBottom: 36, animationDelay: '120ms', gap: 12 }}>
          <div className="stat-card">
            <div className="stat-label">AI Models</div>
            <div className="stat-value">{completed.length}</div>
            <div className="stat-sub">{completed.length} total generations</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">In Progress</div>
            <div className="stat-value"><em>{models.filter(m => m.status === 'generating').length}</em></div>
            <div className="stat-sub">active sessions</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">This week</div>
            <div className="stat-value">{Math.min(completed.length, 4)}</div>
            <div className="stat-sub">models generated</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 32px 32px' }}>
        <div className="section-header fade-up" style={{ animationDelay: '180ms' }}>
          <div>
            <span className="eyebrow-dim" style={{ display: 'block', marginBottom: 4 }}>Your library</span>
            <h2 className="section-title" style={{ fontSize: 24 }}>
              AI <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>models</em>
            </h2>
          </div>
          <Link to="/studio" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink-40)' }}>
            Open in Studio <ArrowRight size={13} />
          </Link>
        </div>

        {models.length === 0 ? (
          <div className="empty-state" style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 12 }}>
            <div className="icon"><Package size={40} /></div>
            <div className="title">Nothing here yet</div>
            <div className="desc">Generate a model and it'll appear here.</div>
            <Link to="/studio">
              <button className="btn btn-primary" style={{ marginTop: 8 }}>Generate a model</button>
            </Link>
          </div>
        ) : (
          <div className="grid-4 fade-up stagger" style={{ animationDelay: '240ms' }}>
            {recent.map(model => (
              <ModelCard key={model.id} model={model} onClick={() => { selectModel(model); navigate('/studio') }} />
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '0 32px 60px' }}>
        <div className="section-header fade-up" style={{ animationDelay: '300ms' }}>
          <div>
            <span className="eyebrow-dim" style={{ display: 'block', marginBottom: 4 }}>In production</span>
            <h2 className="section-title" style={{ fontSize: 24 }}>Active <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>orders</em></h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-40)', letterSpacing: '0.1em' }}>0 IN FLIGHT</span>
        </div>
        <div style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 12 }}>
          <div className="empty-state" style={{ padding: '40px 24px' }}>
            <div className="icon"><TrendingUp size={36} /></div>
            <div className="title" style={{ fontSize: 16 }}>Nothing in production</div>
            <div className="desc">Generate a model and check out to see live print status here.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
