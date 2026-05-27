import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { GENERATION_STAGES } from '../lib/constants'

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }

const DEMO_USER_ID = 'demo-user-001'

export const useModelsStore = create((set, get) => ({
  models: [],
  activeGeneration: null,
  selectedModel: null,
  refineHistory: [],
  loading: false,

  // ── Load models from Supabase (or return demo data) ──
  fetchModels: async (userId) => {
    if (!userId || userId === DEMO_USER_ID) {
      // Demo mode — use local state only
      return
    }
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('models')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      set({ models: data || [] })
    } catch (err) {
      console.error('fetchModels error:', err)
    } finally {
      set({ loading: false })
    }
  },

  // ── Select a model ──
  selectModel: (model) => set({ selectedModel: model, refineHistory: [] }),
  clearSelected: () => set({ selectedModel: null, refineHistory: [] }),

  // ── Generate from text prompt ──
  generateFromPrompt: async (prompt, userId) => {
    const id = crypto.randomUUID()
    const name = prompt.split(',')[0].trim().slice(0, 48)
    const isDemoUser = !userId || userId === DEMO_USER_ID

    const newModel = {
      id,
      user_id: userId || DEMO_USER_ID,
      name,
      prompt,
      status: 'generating',
      created_at: new Date().toISOString(),
      thumbnail_url: null,
      format: 'GLB',
      polygon_count: null,
      file_size: null,
    }

    // Add to local state immediately
    set(s => ({ models: [newModel, ...s.models] }))

    // Animate generation stages
    for (let i = 0; i < GENERATION_STAGES.length; i++) {
      set({
        activeGeneration: {
          id, prompt,
          stage: GENERATION_STAGES[i].label,
          stageIndex: i,
          progress: Math.round((i / (GENERATION_STAGES.length - 1)) * 100),
        },
      })
      await delay(i === 0 ? 500 : 1600 + Math.random() * 800)
    }

    const completed = {
      ...newModel,
      status: 'complete',
      polygon_count: `${(Math.random() * 15 + 4).toFixed(1)}k`,
      file_size: `${(Math.random() * 3 + 0.8).toFixed(1)} MB`,
    }

    // Save to Supabase if real user
    if (!isDemoUser) {
      const { data, error } = await supabase
        .from('models')
        .insert({
          user_id: userId,
          name: completed.name,
          prompt: completed.prompt,
          status: completed.status,
          format: completed.format,
          polygon_count: completed.polygon_count,
          file_size: completed.file_size,
        })
        .select()
        .single()

      if (!error && data) {
        // Replace temp model with DB version (gets real DB id)
        set(s => ({
          models: s.models.map(m => m.id === id ? data : m),
          activeGeneration: null,
          selectedModel: data,
          refineHistory: [{ role: 'user', content: prompt }],
        }))
        return data
      }
    }

    // Demo or fallback
    set(s => ({
      models: s.models.map(m => m.id === id ? completed : m),
      activeGeneration: null,
      selectedModel: completed,
      refineHistory: [{ role: 'user', content: prompt }],
    }))
    return completed
  },

  // ── Generate from image ──
  generateFromImage: async (file, userId) => {
    const id = crypto.randomUUID()
    const name = file.name.replace(/\.[^/.]+$/, '')
    const isDemoUser = !userId || userId === DEMO_USER_ID

    const newModel = {
      id,
      user_id: userId || DEMO_USER_ID,
      name,
      prompt: `Generated from image: ${file.name}`,
      status: 'generating',
      created_at: new Date().toISOString(),
      thumbnail_url: URL.createObjectURL(file),
      format: 'GLB',
      polygon_count: null,
      file_size: null,
    }

    set(s => ({ models: [newModel, ...s.models] }))

    for (let i = 0; i < GENERATION_STAGES.length; i++) {
      set({
        activeGeneration: {
          id, prompt: name,
          stage: GENERATION_STAGES[i].label,
          stageIndex: i,
          progress: Math.round((i / (GENERATION_STAGES.length - 1)) * 100),
        },
      })
      await delay(1800 + Math.random() * 1000)
    }

    const completed = {
      ...newModel,
      status: 'complete',
      polygon_count: `${(Math.random() * 12 + 5).toFixed(1)}k`,
      file_size: `${(Math.random() * 2.5 + 1).toFixed(1)} MB`,
    }

    if (!isDemoUser) {
      const { data, error } = await supabase
        .from('models')
        .insert({
          user_id: userId,
          name: completed.name,
          prompt: completed.prompt,
          status: completed.status,
          format: completed.format,
          polygon_count: completed.polygon_count,
          file_size: completed.file_size,
        })
        .select()
        .single()

      if (!error && data) {
        set(s => ({
          models: s.models.map(m => m.id === id ? { ...data, thumbnail_url: newModel.thumbnail_url } : m),
          activeGeneration: null,
          selectedModel: { ...data, thumbnail_url: newModel.thumbnail_url },
        }))
        return data
      }
    }

    set(s => ({
      models: s.models.map(m => m.id === id ? completed : m),
      activeGeneration: null,
      selectedModel: completed,
    }))
    return completed
  },

  // ── Refine model ──
  refineModel: async (modelId, instruction, userId) => {
    const { models, refineHistory } = get()
    const model = models.find(m => m.id === modelId)
    if (!model) return

    const newHistory = [...refineHistory, { role: 'user', content: instruction }]
    set({ refineHistory: newHistory })

    set({ activeGeneration: { id: modelId, prompt: instruction, stage: 'Refining model', stageIndex: 2, progress: 40 } })
    await delay(2800 + Math.random() * 1200)

    const refined = {
      ...model,
      name: model.name.replace(' (refined)', '') + ' (refined)',
      prompt: model.prompt + ', ' + instruction,
      polygon_count: `${(parseFloat(model.polygon_count) + Math.random() * 2).toFixed(1)}k`,
    }

    set(s => ({
      models: s.models.map(m => m.id === modelId ? refined : m),
      selectedModel: refined,
      activeGeneration: null,
      refineHistory: [...newHistory, { role: 'assistant', content: 'Model refined successfully.' }],
    }))
  },

  // ── Delete model ──
  deleteModel: async (id, userId) => {
    const isDemoUser = !userId || userId === DEMO_USER_ID
    set(s => ({
      models: s.models.filter(m => m.id !== id),
      selectedModel: s.selectedModel?.id === id ? null : s.selectedModel,
    }))

    if (!isDemoUser) {
      await supabase.from('models').delete().eq('id', id).eq('user_id', userId)
    }
  },

  // ── Cancel generation ──
  cancelGeneration: () => {
    const { activeGeneration } = get()
    if (!activeGeneration) return
    set(s => ({
      models: s.models.filter(m => m.id !== activeGeneration.id),
      activeGeneration: null,
    }))
  },
}))
