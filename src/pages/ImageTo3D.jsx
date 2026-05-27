import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useModelsStore } from '../store/modelsStore'
import { useNavigate } from 'react-router-dom'
import { Image, Upload, X } from 'lucide-react'
import { GenerationProgress } from '../components/studio/GenerationProgress'

export function ImageTo3DPage() {
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [generating, setGenerating] = useState(false)
  const { generateFromImage, selectModel } = useModelsStore()
  const navigate = useNavigate()

  const onDrop = useCallback((accepted) => {
    const f = accepted[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': [] }, multiple: false,
  })

  const handleGenerate = async () => {
    if (!file || generating) return
    setGenerating(true)
    try {
      const { user } = useAuthStore.getState()
    const model = await generateFromImage(file, user?.id)
      selectModel(model)
      navigate('/studio')
    } finally {
      setGenerating(false)
    }
  }

  const clearFile = () => {
    setFile(null)
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
  }

  return (
    <div className="page-content">
      {/* Topbar */}
      <div className="topbar">
        <div className="status-dot" />
        <div className="topbar-breadcrumb">
          <span>Image</span>
          <span className="sep">→</span>
          <span className="active-crumb">3D</span>
        </div>
      </div>

      <div style={{ padding: 32, maxWidth: 680, margin: '0 auto' }}>
        <div className="fade-up" style={{ marginBottom: 28 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>Image to 3D</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Show it, <em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>sculpt it.</em>
          </h1>
          <p style={{ color: 'var(--ink-40)', fontSize: 14, lineHeight: 1.7 }}>
            Upload a reference image and our AI will reconstruct it as a 3D model.
            Works best with clear, single-subject photos on plain backgrounds.
          </p>
        </div>

        {/* Drop zone */}
        <div className="fade-up" style={{ marginBottom: 24, animationDelay: '60ms' }}>
          {!preview ? (
            <div
              {...getRootProps()}
              style={{
                border: `2px dashed ${isDragActive ? 'var(--blue)' : 'var(--border-mid)'}`,
                borderRadius: 14, padding: '60px 32px', textAlign: 'center', cursor: 'pointer',
                background: isDragActive ? 'var(--blue-dimmer)' : 'var(--bg-2)',
                transition: 'all 0.2s var(--ease)',
              }}
            >
              <input {...getInputProps()} />
              <div style={{ color: isDragActive ? 'var(--blue)' : 'var(--ink-20)', marginBottom: 16 }}>
                <Image size={48} style={{ margin: '0 auto' }} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8, color: isDragActive ? 'var(--blue)' : 'var(--ink-70)' }}>
                Drag a reference image in.
              </div>
              <div style={{ color: 'var(--ink-40)', fontSize: 13, marginBottom: 20 }}>
                JPG, PNG, WebP — up to 10MB
              </div>
              <button className="btn btn-ghost" type="button">
                <Upload size={14} /> Choose file
              </button>
            </div>
          ) : (
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-mid)' }}>
              <img src={preview} alt="Reference" style={{ width: '100%', maxHeight: 360, objectFit: 'contain', background: 'var(--bg-3)' }} />
              <button
                onClick={clearFile}
                style={{
                  position: 'absolute', top: 12, right: 12,
                  background: 'var(--bg-3)', border: '1px solid var(--border-mid)',
                  borderRadius: '50%', width: 32, height: 32,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--ink-70)', cursor: 'pointer',
                }}
              >
                <X size={14} />
              </button>
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '12px 16px', background: 'linear-gradient(to top, rgba(8,12,10,0.9), transparent)',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-70)', letterSpacing: '0.1em' }}>
                  {file?.name}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="fade-up" style={{ animationDelay: '120ms', marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['Auto-texture', 'Remove background', 'Symmetry mode'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', fontSize: 13, color: 'var(--ink-70)' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--blue)' }} />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <div className="fade-up" style={{ animationDelay: '180ms' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={handleGenerate}
            disabled={!file || generating}
            style={{ width: '100%', justifyContent: 'center', gap: 10 }}
          >
            {generating ? (
              <><span className="spinner" style={{ width: 16, height: 16 }} /> Generating 3D model...</>
            ) : (
              <><Image size={16} /> Generate 3D Model</>
            )}
          </button>

          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-40)', marginTop: 12, fontFamily: 'var(--font-mono)' }}>
            Preview in under 15 seconds · Model ready in ~2 minutes
          </p>
        </div>

        {/* Tips */}
        <div className="fade-up card" style={{ marginTop: 32, padding: 20, animationDelay: '240ms' }}>
          <div className="panel-section-label" style={{ marginBottom: 12 }}>Tips for best results</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Use photos with a plain or white background',
              'One clear object in the center of the frame',
              'Good lighting with minimal shadows',
              'Avoid extreme close-ups or wide angles',
            ].map((tip, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--ink-40)', lineHeight: 1.5 }}>
                <span style={{ color: 'var(--blue)', flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 10 }}>{String(i+1).padStart(2, '0')}</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>

      <GenerationProgress />
    </div>
  )
}
