const BASE_URL = 'https://openlibrary.org'
export const PAGE_SIZE = 12

export const SUBJECTS = [
  { value: 'fiction', label: 'Fiksi' },
  { value: 'fantasy', label: 'Fantasi' },
  { value: 'science fiction', label: 'Fiksi ilmiah' },
  { value: 'romance', label: 'Romansa' },
  { value: 'mystery', label: 'Misteri' },
  { value: 'history', label: 'Sejarah' },
  { value: 'biography', label: 'Biografi' },
  { value: 'programming', label: 'Pemrograman' },
  { value: 'business', label: 'Bisnis' },
]

async function request(path) {
  const res = await fetch(BASE_URL + path)
  if (!res.ok) throw new Error(`Gagal mengambil data (status ${res.status})`)
  return res.json()
}

const coverUrl = (id, size = 'M') =>
  `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`

function normalize(doc) {
  return {
    id: doc.key.replace('/works/', ''),
    title: doc.title,
    authors: doc.author_name?.join(', ') || 'Penulis tidak diketahui',
    cover: doc.cover_i ? coverUrl(doc.cover_i) : null,
    year: doc.first_publish_year || null,
    rating: doc.ratings_average ? Number(doc.ratings_average).toFixed(1) : null,
  }
}

export async function getBooks({ query, subject, sort, page = 1 }) {
  const terms = []
  if (query) terms.push(query)
  if (subject) terms.push(`subject:"${subject}"`)

  const params = new URLSearchParams({
    q: terms.join(' ') || 'subject:"fiction"',
    page,
    limit: PAGE_SIZE,
    fields: 'key,title,author_name,cover_i,first_publish_year,ratings_average',
  })
  if (sort) params.set('sort', sort)

  const data = await request(`/search.json?${params.toString()}`)
  return { books: data.docs.map(normalize), total: data.numFound }
}

function pickDescription(description) {
  if (!description) return ''
  return typeof description === 'string' ? description : description.value || ''
}

export async function getBookDetail(id) {
  const work = await request(`/works/${id}.json`)

  const authorKeys = (work.authors || [])
    .map((a) => a.author?.key)
    .filter(Boolean)
    .slice(0, 3)
  const names = await Promise.all(
    authorKeys.map((key) =>
      request(`${key}.json`).then((a) => a.name).catch(() => null)
    )
  )

  const coverId = (work.covers || []).find((c) => c > 0)

  return {
    id,
    title: work.title,
    authors: names.filter(Boolean).join(', ') || 'Penulis tidak diketahui',
    description: pickDescription(work.description),
    subjects: (work.subjects || []).slice(0, 8),
    cover: coverId ? coverUrl(coverId, 'L') : null,
    firstPublished: work.first_publish_date || null,
    year: work.first_publish_date?.match(/\d{4}/)?.[0] || null,
  }
}