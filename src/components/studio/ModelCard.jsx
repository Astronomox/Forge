import { Box, Clock } from 'lucide-react'

function formatDate(iso) {
  const d = new Date(iso), now = new Date(), diffH = (now - d) / 3600000
  if (diffH < 1) return 'Just now'
  if (diffH < 24) return `${Math.floor(diffH)}h ago`
  return `${Math.floor(diffH / 24)}d ago`
}

export function ModelCard({ model, onClick }) {
  const isGenerating = model.status === 'generating'
  return (
    <div className="model-card" onClick={onClick}>
      <div className="model-card-preview">
        {model.thumbnail ? (
          <img src={model.thumbnail} alt={model.name} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: 'var(--ink-20)' }}>
            {isGenerating ? (
              <><div className="spinner" /><span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, textTransform: 'uppercase', color: 'var(--ink-40)' }}>Generating...</span></>
            ) : <Box size={32} />}
          </div>
        )}
        <div style={{ position: 'absolute', top: 8, right: 8 }}>
          <span className={`chip ${isGenerating ? 'yellow' : 'blue'}`} style={{ fontSize: 8 }}>
            {isGenerating ? 'Generating' : model.format || 'GLB'}
          </span>
        </div>
      </div>
      <div className="model-card-body">
        <div className="model-card-name">{model.name}</div>
        <div className="model-card-meta" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Clock size={9} />
          {formatDate(model.created_at)}
          {model.polygon_count && <><span style={{ color: 'var(--ink-20)' }}>·</span>{model.polygon_count} poly</>}
        </div>
      </div>
    </div>
  )
}
