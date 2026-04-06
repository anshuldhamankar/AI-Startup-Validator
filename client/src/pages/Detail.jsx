import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Detail() {
  const { id } = useParams()
  const [idea, setIdea] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/ideas/${id}`).then(data => { setIdea(data); setLoading(false) })
  }, [id])

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading report...</p></div>
  if (!idea) return <div className="loading"><p>Idea not found.</p></div>

  const riskClass = { Low: 'badge-low', Medium: 'badge-medium', High: 'badge-high' }[idea.risk_level] || 'badge-medium'

  return (
    <div className="container">
      <button onClick={() => navigate('/')} style={{ background: '#1e293b', border: '1px solid #334155', marginBottom: '1.5rem' }}>
        ← Back
      </button>
      <h1>{idea.title}</h1>
      <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>{idea.description}</p>
      <div className="meta">
        <span className={`badge ${riskClass}`}>{idea.risk_level} Risk</span>
        <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Profitability: <strong style={{ color: '#6366f1' }}>{idea.profitability_score}/100</strong>
        </span>
      </div>

      <div className="score-bar-wrap" style={{ marginTop: '1rem' }}>
        <div className="score-bar" style={{ width: `${idea.profitability_score}%` }} />
      </div>

      <div className="report-grid">
        <div className="report-item full">
          <label>Problem Summary</label>
          <p>{idea.problem}</p>
        </div>
        <div className="report-item">
          <label>Customer Persona</label>
          <p>{idea.customer}</p>
        </div>
        <div className="report-item">
          <label>Market Overview</label>
          <p>{idea.market}</p>
        </div>
        <div className="report-item">
          <label>Competitors</label>
          <p>{idea.competitors}</p>
        </div>
        <div className="report-item">
          <label>Suggested Tech Stack</label>
          <p>{idea.tech_stack}</p>
        </div>
      </div>
    </div>
  )
}
