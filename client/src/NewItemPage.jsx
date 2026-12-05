import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    quantity: '1',
    description: '',
    visit_date: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setErrors({})
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      setForm({
        title: '',
        quantity: '1',
        description: '',
        visit_date: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
      setErrors(err.fields || {})
    } finally {
      setSaving(false)
    }
  }

  if (message) {
    return (
      <section className="card stack">
        <h1>Заявка оформлена</h1>
        <p role="status">{message}</p>
        <button type="button" className="btn" onClick={() => window.location.assign("/account")}>Мои заявки</button>
      </section>
    )
  }

  return (
    <>
      <h1>Новая заявка</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>Направление</span>
          <select
            name="title"
            value={form.title}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите направление</option>
            <option value="Плавание">Плавание</option>
            <option value="Йога">Йога</option>
            <option value="Теннис">Теннис</option>
            <option value="Силовая тренировка">Силовая тренировка</option>
          </select>
          {errors.title && (
            <small className="field-error">{errors.title}</small>
          )}
        </label>
        <label className="field">
          <span>Количество занятий</span>
          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={change}
            required
            min="1"
            max="12"
            step="1"
            disabled={saving}
          />
          {errors.quantity && (
            <small className="field-error">{errors.quantity}</small>
          )}
        </label>
        <label className="field">
          <span>Описание</span>
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            required
            minLength={10}
            maxLength={300}
            disabled={saving}
          />
          {errors.description && (
            <small className="field-error">{errors.description}</small>
          )}
        </label>
        <label className="field">
          <span>Дата визита</span>
          <input
            name="visit_date"
            value={form.visit_date}
            placeholder="ДД.ММ.ГГГГ"
            onChange={change}
            required
            maxLength={10}
            disabled={saving}
          />
          {errors.visit_date && (
            <small className="field-error">{errors.visit_date}</small>
          )}
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Добавить"}
        </button>
      </form>
    </>
  )
}