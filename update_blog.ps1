$path = 'c:\Users\shopr\Desktop\schultetable\src\pages\BlogPage.jsx'
$content = @"
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import { posts } from '../data/blogPosts'

function BlogPage() {
  return (
    <div className="blog-page">
      <div className="blog-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <h1 className="shimmer-text neon-glow" style={{ position: 'relative', zIndex: 2 }}>בלוג דע</h1>
        <p style={{ position: 'relative', zIndex: 2 }}>מאמרים, מחקרים וטיפים לשיפור היכולות הקוגניטיביות שלך</p>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 24px' }}>
        {posts.map((post) => (
          <Link
            key={post.title}
            to={`/blog/${encodeURIComponent(post.title)}`}
            className="blog-post glass-premium hover-lift"
            style={{ borderRadius: 20, padding: '24px 32px', marginBottom: 24, display: 'block', textDecoration: 'none', color: 'inherit' }}
          >
            <div className="blog-post-header">
              <span className={`blog-tag ${post.tag}`}>{post.tagText}</span>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>זמן קריאה: {Math.ceil(post.content.length / 800)} דקות</span>
            </div>
            <h2 style={{ marginTop: 12, fontSize: 20 }}>{post.title}</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.6 }}>
              {post.content.slice(0, 200).replace(/\\n/g, ' ')}...
            </p>
          </Link>
        ))}
      </div>

      <footer className="footer">
        <p style={{ color: 'white', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>דע — אקדמיית אימון קוגניטיבי</p>
        <p>כל המאמרים נכתבו על בסיס מחקרים peer-reviewed ממובילי העולם בתחום הנוירומדע והנוירופסיכולוגיה</p>
      </footer>
    </div>
  )
}

export default BlogPage
"@
Set-Content -Path $path -Value $content -Encoding UTF8
Write-Host 'BlogPage.jsx updated'
