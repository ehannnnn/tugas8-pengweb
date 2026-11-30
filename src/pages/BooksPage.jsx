import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getBooks, PAGE_SIZE } from '../services/bookService'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import BookGrid from '../components/BookGrid'
import Pagination from '../components/Pagination'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'

export default function BooksPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const subject = params.get('subject') || ''
  const sort = params.get('sort') || ''
  const page = Number(params.get('page')) || 1

  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    if (!('page' in changes)) next.delete('page') 
    setParams(next)
  }

  const { data, loading, error } = useFetch(
    () => getBooks({ query: q, subject, sort, page }),
    [q, subject, sort, page]
  )

  const books = data?.books ?? []
  const totalPages = Math.min(Math.ceil((data?.total ?? 0) / PAGE_SIZE) || 1, 50)

  return (
    <>
      <div className="page-head">
        <h1>Katalog Buku</h1>
        {!loading && !error && (
          <p className="muted">{(data?.total ?? 0).toLocaleString('id-ID')} buku ditemukan</p>
        )}
      </div>
      <SearchBar value={q} onSearch={(value) => update({ q: value })} />
      <FilterBar
        subject={subject}
        sort={sort}
        onSubjectChange={(value) => update({ subject: value })}
        onSortChange={(value) => update({ sort: value })}
      />

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && books.length === 0 && (
        <EmptyState message="Tidak ada buku yang cocok dengan pencarian kamu." />
      )}
      {!loading && !error && books.length > 0 && <BookGrid books={books} />}

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={(p) => {
          update({ page: String(p) })
          window.scrollTo({ top: 0 })
        }}
      />
    </>
  )
}