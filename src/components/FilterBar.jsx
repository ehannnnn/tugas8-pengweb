import { SUBJECTS } from '../services/bookService'

export default function FilterBar({ subject, sort, onSubjectChange, onSortChange }) {
  return (
    <div className="filterbar">
      <label>
        Kategori
        <select value={subject} onChange={(e) => onSubjectChange(e.target.value)}>
          <option value="">Semua kategori</option>
          {SUBJECTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </label>
      <label>
        Urutkan
        <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="">Paling relevan</option>
          <option value="title">Judul (A-Z)</option>
          <option value="rating">Rating tertinggi</option>
          <option value="new">Terbit terbaru</option>
          <option value="old">Terbit terlama</option>
        </select>
      </label>
    </div>
  )
}