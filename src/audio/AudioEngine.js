class AudioEngine {
  ctx = null
  masterGain = null
  volume = 0.5
  enabled = true

  constructor() {
    this.init()
  }

  init() {
    const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!AudioContext) {
      console.warn('Web Audio API not supported')
      return
    }
    try {
      this.ctx = new AudioContext()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.volume
      this.masterGain.connect(this.ctx.destination)
    } catch (err) {
      console.warn('Web Audio API init failed:', err)
    }
  }

  resume() {
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume()
    }
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v))
    if (this.masterGain) this.masterGain.gain.value = this.volume
  }

  setEnabled(e) {
    this.enabled = e
  }

  play(type, opts = {}) {
    if (!this.enabled || !this.ctx) return
    this.resume()
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.connect(g)
    g.connect(this.masterGain)

    switch (type) {
      case 'click': {
        o.type = 'sine'
        o.frequency.setValueAtTime(800, t)
        o.frequency.exponentialRampToValueAtTime(300, t + 0.05)
        g.gain.setValueAtTime(0.15, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.05)
        o.start(t)
        o.stop(t + 0.05)
        break
      }
      case 'success': {
        o.type = 'sine'
        o.frequency.setValueAtTime(523, t)
        o.frequency.setValueAtTime(659, t + 0.1)
        o.frequency.setValueAtTime(784, t + 0.2)
        g.gain.setValueAtTime(0.2, t)
        g.gain.linearRampToValueAtTime(0, t + 0.4)
        o.start(t)
        o.stop(t + 0.4)
        break
      }
      case 'error': {
        o.type = 'sawtooth'
        o.frequency.setValueAtTime(150, t)
        o.frequency.linearRampToValueAtTime(100, t + 0.2)
        g.gain.setValueAtTime(0.15, t)
        g.gain.linearRampToValueAtTime(0, t + 0.2)
        o.start(t)
        o.stop(t + 0.2)
        break
      }
      case 'coin': {
        o.type = 'square'
        o.frequency.setValueAtTime(987, t)
        o.frequency.setValueAtTime(1318, t + 0.08)
        g.gain.setValueAtTime(0.1, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.2)
        o.start(t)
        o.stop(t + 0.2)
        break
      }
      case 'levelup': {
        o.type = 'sine'
        o.frequency.setValueAtTime(440, t)
        o.frequency.setValueAtTime(554, t + 0.15)
        o.frequency.setValueAtTime(659, t + 0.3)
        o.frequency.setValueAtTime(880, t + 0.45)
        g.gain.setValueAtTime(0.2, t)
        g.gain.linearRampToValueAtTime(0, t + 0.8)
        o.start(t)
        o.stop(t + 0.8)
        break
      }
      case 'tick': {
        o.type = 'triangle'
        o.frequency.setValueAtTime(2000, t)
        g.gain.setValueAtTime(0.05, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.03)
        o.start(t)
        o.stop(t + 0.03)
        break
      }
      case 'chime': {
        o.type = 'sine'
        o.frequency.setValueAtTime(880, t)
        g.gain.setValueAtTime(0.15, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 1.5)
        o.start(t)
        o.stop(t + 1.5)
        const o2 = this.ctx.createOscillator()
        const g2 = this.ctx.createGain()
        o2.type = 'sine'
        o2.frequency.value = 1320
        o2.connect(g2)
        g2.connect(this.masterGain)
        g2.gain.setValueAtTime(0.05, t)
        g2.gain.exponentialRampToValueAtTime(0.001, t + 1.2)
        o2.start(t)
        o2.stop(t + 1.2)
        break
      }
      case 'buzz': {
        o.type = 'sawtooth'
        o.frequency.setValueAtTime(100, t)
        g.gain.setValueAtTime(0.1, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
        o.start(t)
        o.stop(t + 0.15)
        break
      }
      case 'pop': {
        o.type = 'sine'
        o.frequency.setValueAtTime(600, t)
        o.frequency.exponentialRampToValueAtTime(1200, t + 0.1)
        g.gain.setValueAtTime(0.15, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.1)
        o.start(t)
        o.stop(t + 0.1)
        break
      }
      case 'countdown': {
        o.type = 'sine'
        o.frequency.setValueAtTime(440, t)
        g.gain.setValueAtTime(0.12, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
        o.start(t)
        o.stop(t + 0.12)
        break
      }
      case 'go': {
        o.type = 'sine'
        o.frequency.setValueAtTime(880, t)
        g.gain.setValueAtTime(0.18, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
        o.start(t)
        o.stop(t + 0.25)
        break
      }
      default:
        o.stop(t)
    }
  }
}

let instance = null
export function getAudioEngine() {
  if (!instance) instance = new AudioEngine()
  return instance
}

export default AudioEngine
