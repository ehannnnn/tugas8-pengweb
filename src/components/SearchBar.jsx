import { useEffect, useState } from 'react'

export default function SearchBar({ value, onSearch }) {
  const [text, setText] = useState(value)

  useEffect(() => setText(value), [value])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(text.trim())
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Cari judul atau penulis..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn" type="submit">Cari</button>
    </form>
  )
}