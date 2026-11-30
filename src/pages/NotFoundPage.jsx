import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p>Halaman tidak ditemukan.</p>
      <Link className="btn" to="/">Kembali ke beranda</Link>
    </section>
  )
}