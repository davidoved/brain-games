import { useParams, Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import { posts } from '../data/blogPosts'

function BlogPostPage() {
  const { postTitle } = useParams()
  const post = posts.find(p => p.title === decodeURIComponent(postTitle))

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 24px' }}>
        <h2>׳”׳₪׳•׳¡׳˜ ׳׳ ׳ ׳׳¦׳</h2>
        <Link to="/blog" className="hero-cta">׳—׳–׳¨׳” ׳׳‘׳׳•׳’</Link>
      </div>
    )
  }

  return (
    <div className="blog-page">
      <div className="blog-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <h1 className="shimmer-text neon-glow" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>{post.title}</h1>
        <p style={{ position: 'relative', zIndex: 2 }}>
          <span className="blog-tag">{post.tagText}</span>
          <span style={{ marginRight: 16, fontSize: 13, color: 'var(--text-secondary)' }}>׳–׳׳ ׳§׳¨׳™׳׳”: {Math.ceil(post.content.length / 800)} ׳“׳§׳•׳×</span>
        </p>
      </div>

      <article className="blog-post glass-premium" style={{ maxWidth: 800, margin: '40px auto', borderRadius: 20, padding: '32px' }}>
        {post.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx} style={{ lineHeight: 1.8, marginBottom: 16 }}>{paragraph}</p>
        ))}
      </article>

      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <Link to="/blog" className="hero-cta">ג† ׳—׳–׳¨׳” ׳׳‘׳׳•׳’</Link>
      </div>
    </div>
  )
}

export default BlogPostPage
