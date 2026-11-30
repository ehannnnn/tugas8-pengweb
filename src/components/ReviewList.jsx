import EmptyState from './EmptyState'

export default function ReviewList({ reviews }) {
  if (reviews.length === 0) return <EmptyState message="Belum ada ulasan untuk buku ini." />

  return (
    <ul className="reviews">
      {reviews.map((r) => (
        <li key={r.id}>
          <strong>{r.name}</strong> - Rating {r.rating}/10
          <span className="muted"> ({r.date})</span>
          <p>{r.comment}</p>
        </li>
      ))}
    </ul>
  )
}