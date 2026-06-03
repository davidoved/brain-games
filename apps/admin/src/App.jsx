import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Users from './pages/Users.jsx'
import Games from './pages/Games.jsx'
import Analytics from './pages/Analytics.jsx'

function Sidebar() {
  const links = [
    { to: '/', label: 'דשבורד', icon: '📊' },
    { to: '/users', label: 'משתמשים', icon: '👥' },
    { to: '/games', label: 'משחקים', icon: '🎮' },
    { to: '/analytics', label: 'אנליטיקה', icon: '📈' },
  ]

  return (
    <nav className="admin-sidebar">
      <div className="sidebar-logo">Da Brain Admin</div>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
        >
          <span>{link.icon}</span>
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="admin-layout">
        <Sidebar />
        <main className="admin-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/games" element={<Games />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
