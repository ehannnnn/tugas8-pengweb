import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getBookDetail } from '../services/bookService'
import { useLibrary } from '../context/LibraryContext'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import ReviewForm from '../components/ReviewForm'
import ReviewList from '../components/ReviewList'

export default function BookDetailPage() {
  const { id } = useParams()
  const { data: book, loading, error } = useFetch(() => getBookDetail(id), [id])
  const { isFavorite, toggleFavorite, reviews, addReview } = useLibrary()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const saved = isFavorite(book.id)

  return (
    <>
      <Link to="/books" className="back">&larr; Kembali ke katalog</Link>

      <section className="detail">
        {book.cover ? (
          <img src={book.cover} alt={book.title} />
        ) : (
          <div className="no-poster">Tidak ada cover</div>
        )}
        <div>
          <h1>{book.title}</h1>
          <p className="muted">Penulis: {book.authors}</p>
          <p>Terbit pertama: {book.firstPublished || '-'}</p>
          {book.subjects.length > 0 && <p>Subjek: {book.subjects.join(', ')}</p>}
          <p>{book.description || 'Deskripsi belum tersedia.'}</p>
          <button
            className={saved ? 'btn btn-outline' : 'btn'}
            onClick={() => toggleFavorite(book)}
          >
            {saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          </button>
        </div>
      </section>

      <section>
        <h2>Ulasan</h2>
        <ReviewForm onSubmit={(review) => addReview(book.id, review)} />
        <ReviewList reviews={reviews[book.id] || []} />
      </section>
    </>
  )
}