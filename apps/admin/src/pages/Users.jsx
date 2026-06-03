import { useState } from 'react'

const MOCK_USERS = Array.from({ length: 12 }, (_, i) => ({
  id: `u${i + 1}`,
  name: `משתמש ${i + 1}`,
  email: `user${i + 1}@example.com`,
  tier: i % 5 === 0 ? 'pro' : i % 3 === 0 ? 'premium' : 'free',
  status: i === 2 ? 'past_due' : 'active',
  joined: new Date(2024, i % 12, (i % 28) + 1).toLocaleDateString('he-IL'),
  lastActive: `${i + 1} שעות`,
  lpi: Math.round(400 + Math.random() * 400),
}))

export default function Users() {
  const [search, setSearch] = useState('')
  const [tierFilter, setTierFilter] = useState('all')

  const filtered = MOCK_USERS.filter((u) => {
    const matchSearch = u.name.includes(search) || u.email.includes(search)
    const matchTier = tierFilter === 'all' || u.tier === tierFilter
    return matchSearch && matchTier
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>משתמשים</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <input
            type="text"
            placeholder="חפש משתמש..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '8px 14px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10,
              color: '#fff',
              fontSize: 13,
              outline: 'none',
            }}
          />
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            style={{
              padding: '8px 14px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10,
              color: '#fff',
              fontSize: 13,
            }}
          >
            <option value="all">כל הדרגות</option>
            <option value="free">Free</option>
            <option value="premium">Premium</option>
            <option value="pro">Pro</option>
          </select>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>שם</th>
              <th>אימייל</th>
              <th>דרגה</th>
              <th>סטטוס</th>
              <th>LPI</th>
              <th>הצטרף</th>
              <th>פעילות אחרונה</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge badge-${u.tier}`}>{u.tier}</span>
                </td>
                <td>
                  <span className={`badge badge-${u.status === 'active' ? 'active' : 'free'}`}>
                    {u.status}
                  </span>
                </td>
                <td>{u.lpi}</td>
                <td>{u.joined}</td>
                <td>{u.lastActive}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
