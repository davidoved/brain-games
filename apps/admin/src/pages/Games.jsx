const MOCK_GAMES = [
  { id: 'reaction', name: 'זמן תגובה', plays: 45200, avgScore: 342, avgAccuracy: 0.87, difficultyRange: '1-60' },
  { id: 'memory', name: 'זיכרון', plays: 38100, avgScore: 78, avgAccuracy: 0.72, difficultyRange: '1-50' },
  { id: 'stroop', name: 'סטרופ', plays: 29400, avgScore: 85, avgAccuracy: 0.91, difficultyRange: '1-40' },
  { id: 'nback', name: 'N-Back', plays: 21800, avgScore: 65, avgAccuracy: 0.68, difficultyRange: '1-45' },
  { id: 'tower', name: 'מגדל לונדון', plays: 12400, avgScore: 520, avgAccuracy: 0.74, difficultyRange: '1-100' },
  { id: 'sequence', name: 'סדרות', plays: 33600, avgScore: 58, avgAccuracy: 0.79, difficultyRange: '1-55' },
]

export default function Games() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>משחקים</h1>

      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>משחק</th>
              <th>הפעלות</th>
              <th>ניקוד ממוצע</th>
              <th>דיוק ממוצע</th>
              <th>טווח קושי</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_GAMES.map((g) => (
              <tr key={g.id}>
                <td style={{ fontWeight: 600 }}>{g.name}</td>
                <td>{g.plays.toLocaleString()}</td>
                <td>{g.avgScore}</td>
                <td>{(g.avgAccuracy * 100).toFixed(0)}%</td>
                <td>{g.difficultyRange}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
