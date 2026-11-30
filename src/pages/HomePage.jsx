import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getBooks } from '../services/bookService'
import { useLibrary } from '../context/LibraryContext'
import BookGrid from '../components/BookGrid'
import StatCard from '../components/StatCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

const OWNER = { name: 'Raihan Dwiyuga Fadilah', nim: '1247050075' }

export default function HomePage() {
  const { data, loading, error } = useFetch(() => getBooks({}), [])
  const { favorites, reviews } = useLibrary()

  const reviewCount = Object.values(reviews).reduce((sum, list) => sum + list.length, 0)
  const total = data ? data.total.toLocaleString('id-ID') : '...'

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Selamat datang di BukuKu</p>
        <h1>
          Temukan bukunya,<br />
          simpan yang terbaik.
        </h1>
        <p className="hero-sub">Cari, urutkan, dan tandai buku favorit dalam satu katalog.</p>
        <Link className="btn" to="/books">Lihat katalog</Link>
        <p className="hero-meta">
          <strong>{OWNER.name}</strong>, NIM {OWNER.nim}
        </p>
      </section>

      <h2>Ringkasan</h2>
      <div className="stats">
        <StatCard label="Buku tersedia" value={total} hint="Koleksi fiksi dari Open Library" />
        <StatCard label="Favorit" value={favorites.length} hint="Buku yang ditandai favorit" />
        <StatCard label="Ulasan" value={reviewCount} hint="Ulasan yang kamu tulis" />
      </div>

      <div className="section-head">
        <div>
          <h2>Buku Pilihan</h2>
          <p className="muted">Beberapa buku dari katalog</p>
        </div>
        <Link className="btn" to="/books">Lihat semua</Link>
      </div>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {data && <BookGrid books={data.books.slice(0, 8)} />}
    </>
  )
}