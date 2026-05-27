export const APP_NAME = 'Forge'

export const GENERATION_STAGES = [
  { id: 'queued',     label: 'Queued' },
  { id: 'processing', label: 'Processing prompt' },
  { id: 'sculpting',  label: 'Sculpting the mesh' },
  { id: 'texturing',  label: 'Applying materials' },
  { id: 'finalizing', label: 'Finalizing model' },
  { id: 'complete',   label: 'Complete' },
]

export const EXPORT_FORMATS = ['GLB', 'STL', 'OBJ']

export const SAMPLE_PROMPTS = [
  { category: 'OBJECT',    label: 'A brass mechanical key, ornate Victorian, intricate teeth' },
  { category: 'CHARACTER', label: 'Lowpoly fox warrior, leather armor, twin daggers' },
  { category: 'PRODUCT',   label: 'Minimal ceramic teapot, matte black, brass handle' },
  { category: 'SCULPT',    label: 'Abstract orchid sculpture, polished obsidian, single bloom' },
  { category: 'ARCH',      label: 'Brutalist apartment tower, exposed concrete' },
  { category: 'NATURE',    label: 'Ancient baobab tree, massive trunk, aerial roots' },
]

export const MOCK_MODELS = [
  {
    id: '1', name: 'Brass Mechanical Key',
    prompt: 'A brass mechanical key, ornate Victorian, intricate teeth',
    status: 'complete',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    thumbnail: null, format: 'GLB', polygon_count: '12.4k', file_size: '2.1 MB'
  },
  {
    id: '2', name: 'Fox Warrior',
    prompt: 'Lowpoly fox warrior, leather armor, twin daggers',
    status: 'complete',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    thumbnail: null, format: 'GLB', polygon_count: '8.7k', file_size: '1.8 MB'
  },
  {
    id: '3', name: 'Black Teapot',
    prompt: 'Minimal ceramic teapot, matte black, brass handle',
    status: 'complete',
    created_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    thumbnail: null, format: 'STL', polygon_count: '6.2k', file_size: '0.9 MB'
  },
  {
    id: '4', name: 'Orchid Sculpture',
    prompt: 'Abstract orchid sculpture, polished obsidian, single bloom',
    status: 'complete',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    thumbnail: null, format: 'OBJ', polygon_count: '9.1k', file_size: '1.4 MB'
  },
]
