function GlowText({ children, className = '', style = {}, as: Tag = 'span', color = 'var(--primary)' }) {
  return (
    <Tag
      className={className}
      style={{
        ...style,
        background: `linear-gradient(90deg, ${color}, var(--accent), ${color})`,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'shimmer 3s linear infinite',
        fontWeight: 800,
      }}
    >
      {children}
    </Tag>
  )
}

export default GlowText
