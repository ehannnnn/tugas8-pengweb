import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { favorites } = useLibrary()
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close}>BukuKu</Link>
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end onClick={close}>Beranda</NavLink>
          <NavLink to="/books" onClick={close}>Katalog Buku</NavLink>
          <NavLink to="/favorites" onClick={close}>
            Favorit ({favorites.length})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}