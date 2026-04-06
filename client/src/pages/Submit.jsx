import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Submit() {
  const [form, setForm] = useState({ title: '', description: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) return
    setLoading(true)
    setError('')
    try {
      const data = await api.post('/ideas', form)
      if (data.id) navigate(`/ideas/${data.id}`)
      else setError('Something went wrong. Check your API key and DB connection.')
    } catch {
      setError('Failed to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Submit a Startup Idea</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <label>Idea Title</label>
          <input
            placeholder="e.g. AI-powered meal planner for diabetics"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <label>Description</label>
          <textarea
            placeholder="Describe your startup idea in detail — the problem it solves, who it's for, and how it works..."
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Analyzing...' : '⚡ Validate Idea'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
      {loading && (
        <div className="loading">
          <div className="spinner" />
          <p>AI is analyzing your idea — this may take 15–30 seconds...</p>
        </div>
      )}
    </div>
  )
}
