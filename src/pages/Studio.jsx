import { useState, useRef, useEffect } from 'react'
import { useModelsStore } from '../store/modelsStore'
import { useAuthStore } from '../store/authStore'
import { ModelViewer } from '../components/viewer/ModelViewer'
import { GenerationProgress } from '../components/studio/GenerationProgress'
import { SAMPLE_PROMPTS, EXPORT_FORMATS } from '../lib/constants'
import { Send, RefreshCw, Download, Trash2, ChevronDown, Wand2, Package } from 'lucide-react'

export function StudioPage() {
  const { user } = useAuthStore()
  const {
    models, selectedModel, selectModel,
    generateFromPrompt, refineModel, deleteModel,
    activeGeneration, refineHistory, fetchModels,
  } = useModelsStore()

  const [prompt, setPrompt] = useState('')
  const [refinePrompt, setRefinePrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState('library')
  const [downloadFormat, setDownloadFormat] = useState('GLB')
  const [showFormatMenu, setShowFormatMenu] = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (user?.id) fetchModels(user.id)
  }, [user?.id])

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating || activeGeneration) return
    const p = prompt.trim()
    setPrompt('')
    setIsGenerating(true)
    try { await generateFromPrompt(p, user?.id) }
    finally { setIsGenerating(false) }
  }

  const handleRefine = async () => {
    if (!refinePrompt.trim() || !selectedModel || activeGeneration) return
    const p = refinePrompt.trim()
    setRefinePrompt('')
    await refineModel(selectedModel.id, p, user?.id)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate() }
  }
  const handleRefineKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleRefine() }
  }

  const handleDownload = () => {
    if (!selectedModel) return
    const dummy = new Blob(['3D model data placeholder'], { type: 'application/octet-stream' })
    const url = URL.createObjectURL(dummy)
    const a = Object.assign(document.createElement('a'), {
      href: url,
      download: `${selectedModel.name.replace(/\s+/g, '_')}.${downloadFormat.toLowerCase()}`,
    })
    a.click(); URL.revokeObjectURL(url)
  }

  const handleDelete = () => {
    if (!selectedModel) return
    if (window.confirm(`Delete "${selectedModel.name}"?`)) deleteModel(selectedModel.id, user?.id)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Topbar */}
      <div className="topbar">
        <div className="status-dot" />
        <div className="topbar-breadcrumb">
          <span>AI Studio</span>
          <span className="sep">/</span>
          <span>{activeGeneration ? '001 · GENERATING' : '001 · READY'}</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {selectedModel && (
            <>
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
                  <button className="btn btn-ghost btn-sm" onClick={handleDownload} style={{ border: 'none', borderRadius: 0, gap: 6 }}>
                    <Download size={12} /> {downloadFormat}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setShowFormatMenu(!showFormatMenu)} style={{ border: 'none', borderRadius: 0, padding: '0 6px', borderLeft: '1px solid var(--border)' }}>
                    <ChevronDown size={10} />
                  </button>
                </div>
                {showFormatMenu && (
                  <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 4, background: 'var(--bg-2)', border: '1px solid var(--border-mid)', borderRadius: 8, overflow: 'hidden', zIndex: 50, minWidth: 80 }}>
                    {EXPORT_FORMATS.map(f => (
                      <button key={f} onClick={() => { setDownloadFormat(f); setShowFormatMenu(false) }}
                        style={{ display: 'block', width: '100%', padding: '8px 14px', textAlign: 'left', fontSize: 12, color: f === downloadFormat ? 'var(--blue)' : 'var(--ink-70)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="btn-icon btn-sm" onClick={handleDelete} style={{ color: 'var(--red)' }}><Trash2 size={13} /></button>
            </>
          )}
        </div>
      </div>

      <div className="studio-shell" style={{ flex: 1 }}>
        {/* Left panel */}
        <div className="studio-panel-left">
          <div className="panel-section">
            <div className="panel-section-label">Generate</div>
            <div className="prompt-bar">
              <textarea ref={textareaRef} value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={handleKeyDown}
                placeholder="Describe a 3D model..." rows={3} disabled={!!activeGeneration || isGenerating} />
              <div className="prompt-bar-footer">
                <span className="eyebrow-dim" style={{ fontSize: 8 }}>Enter to send</span>
                <button className="btn btn-primary btn-sm" onClick={handleGenerate}
                  disabled={!prompt.trim() || !!activeGeneration || isGenerating} style={{ gap: 5 }}>
                  <Send size={11} /> Generate
                </button>
              </div>
            </div>
          </div>

          <div className="panel-section">
            <div className="panel-section-label">Start from a spark</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {SAMPLE_PROMPTS.slice(0, 4).map((p, i) => (
                <button key={i} onClick={() => setPrompt(p.label)}
                  style={{ padding: '8px 10px', borderRadius: 6, textAlign: 'left', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', transition: 'all 0.12s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-mid)'; e.currentTarget.style.background = 'var(--bg-3)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'transparent' }}>
                  <div className="eyebrow" style={{ fontSize: 8, marginBottom: 3 }}>{p.category}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-70)', lineHeight: 1.4 }}>{p.label}</div>
                </button>
              ))}
            </div>
          </div>

          {selectedModel && (
            <div className="panel-section" style={{ marginTop: 'auto' }}>
              <div className="panel-section-label">Refine</div>
              <div className="prompt-bar">
                <textarea value={refinePrompt} onChange={e => setRefinePrompt(e.target.value)} onKeyDown={handleRefineKey}
                  placeholder="Make it taller... add a handle..." rows={2} disabled={!!activeGeneration} />
                <div className="prompt-bar-footer">
                  <span className="eyebrow-dim" style={{ fontSize: 8 }}>Refine selected</span>
                  <button className="btn btn-primary btn-sm" onClick={handleRefine}
                    disabled={!refinePrompt.trim() || !!activeGeneration} style={{ gap: 5 }}>
                    <RefreshCw size={11} /> Refine
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Viewport */}
        <div className="studio-viewport">
          {selectedModel ? (
            <ModelViewer model={selectedModel} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: '#eef2ff' }}>
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }}>
                <defs>
                  <pattern id="vp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2563eb" strokeWidth="0.6"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#vp-grid)" />
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#2563eb" strokeWidth="0.5" opacity="0.3"/>
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#2563eb" strokeWidth="0.5" opacity="0.3"/>
              </svg>
              <div style={{ textAlign: 'center', zIndex: 1 }}>
                {activeGeneration ? (
                  <>
                    <div className="spinner spinner-lg" style={{ margin: '0 auto 20px' }} />
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--ink-40)', marginBottom: 8 }}>Sculpting your model...</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--blue)', letterSpacing: '0.1em' }}>{activeGeneration.stage?.toUpperCase()}</div>
                    <div style={{ marginTop: 20, width: 200, margin: '20px auto 0' }}>
                      <div className="progress-track"><div className="progress-fill" style={{ width: `${activeGeneration.progress}%` }} /></div>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink-20)', marginBottom: 8 }}>Conjure a model.</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontStyle: 'italic', color: 'var(--blue)', opacity: 0.6 }}>Print it.</div>
                    <div style={{ marginTop: 16, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-20)', letterSpacing: '0.12em' }}>FRESH SESSION · NO MODEL LOADED</div>
                  </>
                )}
              </div>
              <div className="viewer-info">PERSP · 3D</div>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="studio-panel-right">
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
            {['library', 'history'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ flex: 1, height: 40, fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: activeTab === tab ? 'var(--blue)' : 'var(--ink-40)', borderBottom: activeTab === tab ? '2px solid var(--blue)' : '2px solid transparent', background: 'none', border: 'none', borderBottom: activeTab === tab ? `2px solid var(--blue)` : '2px solid transparent', cursor: 'pointer' }}>
                {tab}
              </button>
            ))}
          </div>

          <div style={{ flex: 1, overflow: 'hidden auto', padding: 12 }}>
            {activeTab === 'library' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {models.length === 0 ? (
                  <div className="empty-state" style={{ padding: '40px 12px' }}>
                    <div className="icon"><Wand2 size={28} /></div>
                    <div className="title" style={{ fontSize: 14 }}>No models yet</div>
                    <div className="desc" style={{ fontSize: 11 }}>Generate your first model using the prompt on the left.</div>
                  </div>
                ) : models.map(model => (
                  <div key={model.id} onClick={() => selectModel(model)}
                    style={{ padding: '10px 12px', borderRadius: 8, cursor: 'pointer', border: `1px solid ${selectedModel?.id === model.id ? 'var(--blue)' : 'var(--border)'}`, background: selectedModel?.id === model.id ? 'var(--blue-dimmer)' : 'transparent', transition: 'all 0.12s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 6, background: 'var(--bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {model.status === 'generating' ? <div className="spinner" style={{ width: 14, height: 14 }} /> : <Wand2 size={14} style={{ color: 'var(--ink-40)' }} />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--ink)' }}>{model.name}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <span className={`chip ${model.status === 'complete' ? 'blue' : 'yellow'}`} style={{ fontSize: 8 }}>
                            {model.status === 'complete' ? (model.format || 'GLB') : 'Generating'}
                          </span>
                          {model.polygon_count && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--ink-40)' }}>{model.polygon_count}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {refineHistory.length === 0 ? (
                  <div className="empty-state" style={{ padding: '40px 12px' }}>
                    <div className="title" style={{ fontSize: 14 }}>No history</div>
                    <div className="desc" style={{ fontSize: 11 }}>Refine a model and your conversation history will appear here.</div>
                  </div>
                ) : refineHistory.map((entry, i) => (
                  <div key={i} style={{ padding: '10px 12px', borderRadius: 8, background: entry.role === 'user' ? 'var(--bg-3)' : 'var(--blue-dimmer)', border: `1px solid ${entry.role === 'assistant' ? 'var(--blue-dim)' : 'var(--border)'}` }}>
                    <span className="eyebrow-dim" style={{ fontSize: 8, display: 'block', marginBottom: 4 }}>{entry.role === 'user' ? 'You' : 'Forge AI'}</span>
                    <span style={{ fontSize: 12, color: 'var(--ink-70)', lineHeight: 1.5 }}>{entry.content}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {selectedModel?.status === 'complete' && (
            <div className="panel-section" style={{ flexShrink: 0 }}>
              <div className="panel-section-label">Model info</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Format', value: selectedModel.format },
                  { label: 'Polygons', value: selectedModel.polygon_count || 'N/A' },
                  { label: 'File size', value: selectedModel.file_size || 'N/A' },
                  { label: 'Created', value: new Date(selectedModel.created_at).toLocaleDateString() },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="eyebrow-dim">{label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-70)' }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <GenerationProgress />
    </div>
  )
}
