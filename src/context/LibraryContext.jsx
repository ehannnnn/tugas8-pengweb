import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('bukuku-favorites', [])
  const [reviews, setReviews] = useLocalStorage('bukuku-reviews', {})

  const isFavorite = (id) => favorites.some((b) => b.id === id)

  const toggleFavorite = (book) => {
    setFavorites((prev) =>
      prev.some((b) => b.id === book.id)
        ? prev.filter((b) => b.id !== book.id)
        : [
            ...prev,
            {
              id: book.id,
              title: book.title,
              authors: book.authors,
              cover: book.cover,
              year: book.year,
              rating: book.rating || null,
            },
          ]
    )
  }

  const addReview = (bookId, review) => {
    const newReview = {
      ...review,
      id: Date.now(),
      date: new Date().toLocaleDateString('id-ID'),
    }
    setReviews((prev) => ({
      ...prev,
      [bookId]: [newReview, ...(prev[bookId] || [])],
    }))
  }

  return (
    <LibraryContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, reviews, addReview }}
    >
      {children}
    </LibraryContext.Provider>
  )
}

export function useLibrary() {
  return useContext(LibraryContext)
}