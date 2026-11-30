import { useLibrary } from '../context/LibraryContext'
import BookGrid from '../components/BookGrid'
import EmptyState from '../components/EmptyState'

export default function FavoritesPage() {
  const { favorites } = useLibrary()

  return (
    <>
      <h1>Buku Favorit</h1>
      {favorites.length === 0 ? (
        <EmptyState message="Belum ada buku favorit. Simpan dari halaman katalog." />
      ) : (
        <BookGrid books={favorites} />
      )}
    </>
  )
}