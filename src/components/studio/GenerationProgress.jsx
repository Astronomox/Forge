import { useModelsStore } from '../../store/modelsStore'
import { GENERATION_STAGES } from '../../lib/constants'
import { X } from 'lucide-react'

export function GenerationProgress() {
  const { activeGeneration, cancelGeneration } = useModelsStore()
  if (!activeGeneration) return null
  const { prompt, stage, stageIndex, progress } = activeGeneration

  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 50,
      width: 320, background: 'var(--bg-2)',
      border: '1px solid var(--border-mid)', borderRadius: 14,
      padding: 16, boxShadow: 'var(--shadow-lg)',
      animation: 'fadeUp 0.3s var(--ease)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="status-dot" />
          <span className="eyebrow">Generating</span>
        </div>
        <button className="btn-icon btn-sm" onClick={cancelGeneration}>
          <X size={12} />
        </button>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-40)', marginBottom: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {prompt}
      </div>
      <div className="progress-track" style={{ marginBottom: 14 }}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div>
        {GENERATION_STAGES.map((s, i) => {
          const isDone = i < stageIndex
          const isActive = i === stageIndex
          return (
            <div key={s.id} className="gen-stage">
              <div className={`gen-stage-dot ${isDone ? 'done' : isActive ? 'active' : ''}`} />
              <span className={`gen-stage-label ${isDone ? 'done' : isActive ? 'active' : ''}`}>{s.label}</span>
              {isDone && <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: '#059669' }}>✓</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
