import { useState } from 'react'
import { useModelsStore } from '../store/modelsStore'
import { useNavigate } from 'react-router-dom'
import { Wand2, Image, Clock, Package, Trash2, Download, ChevronRight } from 'lucide-react'
import { EXPORT_FORMATS } from '../lib/constants'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function HistoryPage() {
  const { models, selectModel, deleteModel } = useModelsStore()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all') // all | complete | generating

  const filtered = models.filter(m =>
    filter === 'all' ? true : m.status === filter
  )

  const handleOpen = (model) => {
    selectModel(model)
    navigate('/studio')
  }

  const handleDownload = (model, format = 'GLB') => {
    const dummy = new Blob(['3D model data placeholder'], { type: 'application/octet-stream' })
    const url = URL.createObjectURL(dummy)
    const a = document.createElement('a')
    a.href = url
    a.download = `${model.name.replace(/\s+/g, '_')}.${format.toLowerCase()}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page-content">
      {/* Topbar */}
      <div className="topbar">
        <div className="status-dot" />
        <div className="topbar-breadcrumb">
          <span className="active-crumb">Generation History</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {['all', 'complete', 'generating'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`chip ${filter === f ? 'green' : ''}`}
              style={{ cursor: 'pointer', textTransform: 'capitalize' }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 32 }}>
        <div className="fade-up" style={{ marginBottom: 28 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>Archive</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Generation <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>history.</em>
          </h1>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state" style={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 12, marginTop: 20 }}>
            <div className="icon"><Package size={40} /></div>
            <div className="title">No models yet</div>
            <div className="desc">Your generated models will appear here.</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filtered.map(model => (
              <div
                key={model.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px',
                  background: 'var(--bg-2)', border: '1px solid var(--border)',
                  borderRadius: 10, transition: 'border-color 0.15s', cursor: 'pointer',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-mid)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                onClick={() => handleOpen(model)}
              >
                {/* Preview thumbnail */}
                <div style={{
                  width: 56, height: 56, borderRadius: 8, background: 'var(--bg-4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  border: '1px solid var(--border)', overflow: 'hidden',
                }}>
                  {model.thumbnail ? (
                    <img src={model.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : model.status === 'generating' ? (
                    <div className="spinner" style={{ width: 18, height: 18 }} />
                  ) : (
                    <Wand2 size={18} style={{ color: 'var(--ink-40)' }} />
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {model.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-40)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>
                    {model.prompt}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className={`chip ${model.status === 'complete' ? 'green' : 'yellow'}`} style={{ fontSize: 8 }}>
                      {model.status}
                    </span>
                    {model.polygon_count && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-40)' }}>
                        {model.polygon_count} polygons
                      </span>
                    )}
                    {model.file_size && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-40)' }}>
                        {model.file_size}
                      </span>
                    )}
                  </div>
                </div>

                {/* Date */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-40)', marginBottom: 8 }}>
                    {formatDate(model.created_at)}
                  </div>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    {model.status === 'complete' && (
                      <button
                        className="btn-icon btn-sm"
                        onClick={e => { e.stopPropagation(); handleDownload(model) }}
                        title="Download GLB"
                      >
                        <Download size={12} />
                      </button>
                    )}
                    <button
                      className="btn-icon btn-sm"
                      onClick={e => { e.stopPropagation(); if (confirm(`Delete "${model.name}"?`)) deleteModel(model.id, useAuthStore.getState().user?.id) }}
                      title="Delete"
                      style={{ color: 'var(--red)' }}
                    >
                      <Trash2 size={12} />
                    </button>
                    <button className="btn-icon btn-sm" title="Open in studio">
                      <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
