import images from 'virtual:gallery-images'

const MIX_INITIAL_DESKTOP = 10
const MIX_INITIAL_MOBILE = 6
const MIX_STEP = 10
const MIX_CURATED_LIMIT = 30

const CATEGORY_ORDER = [
  'Books',
  'Arquitectura',
  'Paisajes',
  'Mascotas',
  'Naturaleza',
  'Publicidad',
  'Arte Editado',
]

const NATURE_ANIMALS = new Set([
  'Animales (1)',
  'Animales (2)',
  'Animales (5)',
  'Animales (11)',
  'Animales (16)',
  'Animales (17)',
  'Animales (19)',
  'Animales (21)',
  'Animales (24)',
  'Animales (27)',
  'Animales (29)',
])

const CATEGORY_OVERRIDES = {
  'Paisajes y editadas (1)': 'Arte Editado',
  'Paisajes y editadas (9)': 'Naturaleza',
  'Paisajes y editadas (14)': 'Publicidad',
  'Paisajes y editadas (17)': 'Arquitectura',
}

const TITLE_OVERRIDES = {
  'Paisajes y editadas (1)': 'Brote',
  'Paisajes y editadas (9)': 'Eclipse',
  'Paisajes y editadas (14)': 'Gota',
  'Paisajes y editadas (17)': 'Columnas',
  Publicidad: 'Control',
}

const LABELS = {
  Modelos: 'Book',
  Arquitectura: 'Arquitectura',
  Paisajes: 'Paisaje',
  Animales: 'Animal',
  Publicidad: 'Publicidad',
  'Arte editado': 'Arte editado',
}

function baseName(file) {
  return file.replace(/\.[^.]+$/, '')
}

function categoryFor(base) {
  if (CATEGORY_OVERRIDES[base]) return CATEGORY_OVERRIDES[base]

  if (/^Animales\b/i.test(base)) {
    return NATURE_ANIMALS.has(base) ? 'Naturaleza' : 'Mascotas'
  }

  if (/^Modelos\b/i.test(base)) return 'Books'
  if (/^Arquitectura\b/i.test(base)) return 'Arquitectura'
  if (/^Paisajes\b/i.test(base)) return 'Paisajes'
  if (/^Publicidad\b/i.test(base)) return 'Publicidad'
  if (/^Arte editado\b/i.test(base)) return 'Arte Editado'
  return 'Paisajes'
}

function titleFor(base) {
  if (TITLE_OVERRIDES[base]) return TITLE_OVERRIDES[base]

  const match = base.match(/^(.*?)\s*\((\d+)\)$/)
  if (!match) return LABELS[base] ?? base

  const label = LABELS[match[1]] ?? match[1]
  return `${label} ${match[2].padStart(2, '0')}`
}

function buildGallery(files) {
  const groups = new Map(CATEGORY_ORDER.map((category) => [category, []]))

  for (const image of files) {
    const base = baseName(image.file)
    const category = categoryFor(base)
    const title = titleFor(base)
    const width = image.width || 1500
    const height = image.height || 1000

    groups.get(category).push({
      id: image.file,
      image: `/images/${encodeURIComponent(image.file)}`,
      title,
      alt: `${title} — fotografía de ${category.toLowerCase()}`,
      category,
      width,
      height,
      ratio: `${width} / ${height}`,
      wide: width / height >= 1.15,
    })
  }

  for (const group of groups.values()) {
    group.sort((a, b) =>
      a.id.localeCompare(b.id, 'es', { numeric: true, sensitivity: 'base' }),
    )
  }

  const gallery = []
  let added = true

  while (added) {
    added = false
    for (const category of CATEGORY_ORDER) {
      const group = groups.get(category)
      if (group.length) {
        gallery.push(group.shift())
        added = true
      }
    }
  }

  return gallery
}

function buildMixSelection(gallery, limit) {
  const groups = new Map(CATEGORY_ORDER.map((category) => [category, []]))

  for (const item of gallery) {
    groups.get(item.category).push(item)
  }

  const targets = new Map(CATEGORY_ORDER.map((category) => [category, 0]))
  let total = 0
  let added = true

  while (total < limit && added) {
    added = false

    for (const category of CATEGORY_ORDER) {
      const target = targets.get(category)
      if (target >= groups.get(category).length) continue

      targets.set(category, target + 1)
      total += 1
      added = true

      if (total === limit) break
    }
  }

  const sampled = new Map()

  for (const category of CATEGORY_ORDER) {
    const group = groups.get(category)
    const count = targets.get(category)
    const picked = []

    for (let index = 0; index < count; index += 1) {
      const sourceIndex =
        count === 1 ? 0 : Math.round((index * (group.length - 1)) / (count - 1))
      picked.push(group[sourceIndex])
    }

    sampled.set(category, picked)
  }

  const selection = []
  let more = true

  while (selection.length < limit && more) {
    more = false

    for (const category of CATEGORY_ORDER) {
      const group = sampled.get(category)
      if (!group.length) continue

      selection.push(group.shift())
      more = true

      if (selection.length === limit) break
    }
  }

  return selection
}

export const GALLERY = buildGallery(images)

const curatedMix = buildMixSelection(GALLERY, MIX_CURATED_LIMIT)
const curatedIds = new Set(curatedMix.map((item) => item.id))

export const MIX_GALLERY = [
  ...curatedMix,
  ...GALLERY.filter((item) => !curatedIds.has(item.id)),
]

export { MIX_INITIAL_DESKTOP, MIX_INITIAL_MOBILE, MIX_STEP }
