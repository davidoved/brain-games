import { useEffect, useState } from 'react'

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const steps = [15, 35, 55, 72, 88, 100]
    let idx = 0
    const timer = setInterval(() => {
      if (idx < steps.length) {
        setProgress(steps[idx])
        idx++
      } else {
        clearInterval(timer)
        setTimeout(() => {
          setFadeOut(true)
          setTimeout(onComplete, 800)
        }, 400)
      }
    }, 280)
    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className={`preloader ${fadeOut ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        <div className="brain-loader">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="url(#brainGrad)" strokeWidth="0.5" opacity="0.3" />
            <circle cx="50" cy="50" r="30" stroke="url(#brainGrad)" strokeWidth="0.5" opacity="0.2" />
            <path d="M50 15 C35 25, 25 40, 30 55 C35 70, 45 80, 50 85 C55 80, 65 70, 70 55 C75 40, 65 25, 50 15Z" fill="none" stroke="url(#brainGrad)" strokeWidth="1" opacity="0.6" className="brain-pulse" />
            <path d="M50 15 C35 25, 25 40, 30 55 C35 70, 45 80, 50 85 C55 80, 65 70, 70 55 C75 40, 65 25, 50 15Z" fill="none" stroke="url(#brainGrad)" strokeWidth="2" opacity="0.9" className="brain-trace" strokeDasharray="200" strokeDashoffset={200 - (progress * 2)} />
            <defs>
              <linearGradient id="brainGrad" x1="0" y1="0" x2="100" y2="100">
                <stop stopColor="#2ec4b6" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="preloader-brand">׳“׳¢</div>
        <div className="preloader-sub">׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
        <div className="preloader-bar">
          <div className="preloader-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="preloader-percent">{progress}%</div>
      </div>
    </div>
  )
}

export default Preloader
