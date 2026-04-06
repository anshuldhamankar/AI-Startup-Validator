import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Submit from './pages/Submit'
import Dashboard from './pages/Dashboard'
import Detail from './pages/Detail'

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <span className="brand">🚀 Startup Validator</span>
        <Link to="/">Dashboard</Link>
        <Link to="/submit">Submit Idea</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/submit" element={<Submit />} />
        <Route path="/ideas/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  )
}
