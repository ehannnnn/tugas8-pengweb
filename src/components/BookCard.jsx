import { Link } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'

export default function BookCard({ book }) {
  const { isFavorite, toggleFavorite } = useLibrary()
  const saved = isFavorite(book.id)

  return (
    <article className="card">
      <Link to={`/books/${book.id}`}>
        {book.cover ? (
          <img src={book.cover} alt={book.title} loading="lazy" />
        ) : (
          <div className="no-poster">Tidak ada cover</div>
        )}
        <div className="card-body">
          <h3>{book.title}</h3>
          <p className="muted">{book.authors}</p>
          <p className="muted">
            {book.year || '-'}
            {book.rating ? ` - Rating ${book.rating}` : ''}
          </p>
        </div>
      </Link>
      <button
        className={saved ? 'btn btn-outline' : 'btn'}
        onClick={() => toggleFavorite(book)}
      >
        {saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
      </button>
    </article>
  )
}