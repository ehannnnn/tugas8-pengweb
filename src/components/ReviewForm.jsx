import { useState } from 'react'

const initial = { name: '', rating: '', comment: '' }

export default function ReviewForm({ onSubmit }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Nama wajib diisi.'
    else if (form.name.trim().length < 3) err.name = 'Nama minimal 3 karakter.'
    if (!form.rating) err.rating = 'Pilih rating.'
    if (!form.comment.trim()) err.comment = 'Ulasan wajib diisi.'
    else if (form.comment.trim().length < 10) err.comment = 'Ulasan minimal 10 karakter.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    onSubmit({
      name: form.name.trim(),
      rating: Number(form.rating),
      comment: form.comment.trim(),
    })
    setForm(initial)
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h3>Tulis ulasan</h3>

      <label>
        Nama
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <small className="error-text">{errors.name}</small>}
      </label>

      <label>
        Rating
        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="">Pilih rating</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        {errors.rating && <small className="error-text">{errors.rating}</small>}
      </label>

      <label>
        Ulasan
        <textarea name="comment" rows="4" value={form.comment} onChange={handleChange} />
        {errors.comment && <small className="error-text">{errors.comment}</small>}
      </label>

      <button className="btn" type="submit">Kirim ulasan</button>
    </form>
  )
}