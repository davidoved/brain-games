import { useEffect, useRef } from 'react'

/* Scroll reveal ג€” IntersectionObserver */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-scale, .stagger-children, .text-reveal, .line-reveal, .reveal-blur')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

/* Cursor glow ג€” follows mouse */
export function useCursorGlow() {
  useEffect(() => {
    const glow = document.createElement('div')
    glow.className = 'cursor-glow'
    document.body.appendChild(glow)

    const handleMouseMove = (e) => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      glow.remove()
    }
  }, [])
}

/* Ambient floating particles */
export function useParticles() {
  useEffect(() => {
    const count = 20
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = Math.random() * 100 + 'vw'
      p.style.animationDelay = Math.random() * 15 + 's'
      p.style.animationDuration = (12 + Math.random() * 8) + 's'
      document.body.appendChild(p)
    }
    return () => {
      document.querySelectorAll('.particle').forEach(p => p.remove())
    }
  }, [])
}

/* Scroll-aware navbar: hide on scroll down, show on scroll up */
export function useScrollNavbar() {
  useEffect(() => {
    const nav = document.querySelector('.nav-bar')
    if (!nav) return

    let lastScroll = 0
    const threshold = 80

    const onScroll = () => {
      const currentScroll = window.scrollY
      // Don't hide if dropdown is open
      const hasOpenDropdown = document.querySelector('.nav-dropdown-menu')
      if (currentScroll <= 0) {
        nav.classList.remove('nav-hidden', 'nav-shrink')
        return
      }
      if (!hasOpenDropdown && currentScroll > lastScroll && currentScroll > threshold) {
        nav.classList.add('nav-hidden')
      } else {
        nav.classList.remove('nav-hidden')
      }
      if (currentScroll > threshold) {
        nav.classList.add('nav-shrink', 'scrolled')
      } else {
        nav.classList.remove('nav-shrink', 'scrolled')
      }
      lastScroll = currentScroll
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    // Keep navbar visible when dropdown is open
    const interval = setInterval(() => {
      if (document.querySelector('.nav-dropdown-menu')) {
        nav.classList.remove('nav-hidden')
      }
    }, 100)

    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(interval)
    }
  }, [])
}

/* Scroll progress bar */
export function useScrollProgress() {
  useEffect(() => {
    const bar = document.createElement('div')
    bar.className = 'scroll-progress'
    document.body.appendChild(bar)

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      bar.style.width = progress + '%'
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      bar.remove()
    }
  }, [])
}

/* Mouse spotlight on cards ג€” sets --mouse-x / --mouse-y CSS variables */
export function useCardSpotlight() {
  useEffect(() => {
    const cards = document.querySelectorAll('.card, .glass-card, .hero-trust-item')

    const onMove = (e) => {
      const card = e.currentTarget
      const rect = card.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      card.style.setProperty('--mouse-x', x + '%')
      card.style.setProperty('--mouse-y', y + '%')
    }

    cards.forEach((card) => {
      card.addEventListener('mousemove', onMove)
    })

    return () => {
      cards.forEach((card) => {
        card.removeEventListener('mousemove', onMove)
      })
    }
  }, [])
}

/* 3D tilt effect on cards */
export function useCardTilt() {
  useEffect(() => {
    const cards = document.querySelectorAll('.card-tilt')

    const onMove = (e) => {
      const card = e.currentTarget
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -8
      const rotateY = ((x - centerX) / centerX) * 8
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`
    }

    const onLeave = (e) => {
      e.currentTarget.style.transform = ''
    }

    cards.forEach((card) => {
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
    })

    return () => {
      cards.forEach((card) => {
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])
}

/* Keyboard shortcut ג€” Space / Enter to start or restart a game */
export function useKeyboardRestart(startFn, activePhase) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        // Avoid triggering when typing in inputs
        if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
        if (activePhase === 'idle' || activePhase === 'over' || activePhase === 'gameover') {
          e.preventDefault()
          startFn()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startFn, activePhase])
}

/* Page visibility ג€” returns a ref tracking if the page is hidden */
export function usePageVisibility() {
  const hiddenRef = useRef(document.hidden)
  useEffect(() => {
    const onChange = () => { hiddenRef.current = document.hidden }
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])
  return hiddenRef
}

/* Magnetic button ג€” pulls toward cursor on hover */
export function useMagneticButton() {
  useEffect(() => {
    const buttons = document.querySelectorAll('.magnetic-btn')

    const onMove = (e) => {
      const btn = e.currentTarget
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    }

    const onLeave = (e) => {
      e.currentTarget.style.transform = ''
    }

    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', onMove)
      btn.addEventListener('mouseleave', onLeave)
    })

    return () => {
      buttons.forEach((btn) => {
        btn.removeEventListener('mousemove', onMove)
        btn.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])
}

/* Spotlight track ג€” moves radial glow with mouse on .spotlight-track elements */
export function useSpotlightTrack() {
  useEffect(() => {
    const tracks = document.querySelectorAll('.spotlight-track')

    const onMove = (e) => {
      const el = e.currentTarget
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      el.style.setProperty('--spotlight-x', x + 'px')
      el.style.setProperty('--spotlight-y', y + 'px')
    }

    tracks.forEach((el) => {
      el.addEventListener('mousemove', onMove)
    })

    return () => {
      tracks.forEach((el) => {
        el.removeEventListener('mousemove', onMove)
      })
    }
  }, [])
}

/* Back to top button ג€” appears after scrolling */
export function useBackToTop() {
  useEffect(() => {
    const btn = document.createElement('button')
    btn.className = 'back-to-top'
    btn.innerHTML = 'ג†‘'
    btn.setAttribute('aria-label', '׳—׳–׳¨׳” ׳׳¨׳׳© ׳”׳“׳£')
    document.body.appendChild(btn)

    const onScroll = () => {
      if (window.scrollY > 600) {
        btn.classList.add('visible')
      } else {
        btn.classList.remove('visible')
      }
    }

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      btn.remove()
    }
  }, [])
}

/* Mouse spotlight */
export function useMouseSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      document.body.style.setProperty('--mouse-x', e.clientX + 'px')
      document.body.style.setProperty('--mouse-y', e.clientY + 'px')
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
}
