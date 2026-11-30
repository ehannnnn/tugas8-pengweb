import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getBooks } from '../services/bookService'
import BookGrid from '../components/BookGrid'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

export default function HomePage() {
  const { data, loading, error } = useFetch(() => getBooks({}), [])

  return (
    <>
      <section className="hero">
        <h1>BukuKu</h1>
        <p>Jelajahi katalog buku, simpan favoritmu, dan tulis ulasan.</p>
        <Link className="btn" to="/books">Lihat katalog</Link>
      </section>

      <h2>Buku pilihan</h2>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {data && <BookGrid books={data.books.slice(0, 8)} />}
    </>
  )
}