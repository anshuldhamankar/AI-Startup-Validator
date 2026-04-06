import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Dashboard() {
  const [ideas, setIdeas] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const load = () => api.getList('/ideas').then(data => { setIdeas(data); setLoading(false) })

  useEffect(() => { load() }, [])

  const handleDelete = async (e, id) => {
    e.stopPropagation()
    await api.del(`/ideas/${id}`)
    setIdeas(ideas.filter(i => i.id !== id))
  }

  const riskClass = r => ({ Low: 'badge-low', Medium: 'badge-medium', High: 'badge-high' }[r] || 'badge-medium')

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading ideas...</p></div>

  return (
    <div className="container">
      <h1>💡 Idea Dashboard</h1>
      {ideas.length === 0 ? (
        <div className="empty">
          <p>No ideas yet.</p>
          <p style={{ marginTop: '0.5rem' }}>
            <a href="/submit" style={{ color: '#6366f1' }}>Submit your first idea →</a>
          </p>
        </div>
      ) : ideas.map(idea => (
        <div key={idea.id} className="idea-card" onClick={() => navigate(`/ideas/${idea.id}`)}>
          <div>
            <h3>{idea.title}</h3>
            <div className="meta">
              <span className={`badge ${riskClass(idea.risk_level)}`}>{idea.risk_level} Risk</span>
              <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                Score: <strong style={{ color: '#6366f1' }}>{idea.profitability_score}/100</strong>
              </span>
              <span style={{ color: '#475569', fontSize: '0.8rem' }}>
                {new Date(idea.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
          <button className="btn-danger" onClick={e => handleDelete(e, idea.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
