import { useCallback, useEffect, useState } from 'react'
import { getAudioEngine } from '../audio/AudioEngine'

export function useAudio() {
  const engine = getAudioEngine()
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem('da_audio_enabled') !== 'false'
    } catch {
      return true
    }
  })
  const [volume, setVolumeState] = useState(() => {
    try {
      return Number(localStorage.getItem('da_audio_volume') || '0.5')
    } catch {
      return 0.5
    }
  })

  useEffect(() => {
    engine.setEnabled(enabled)
    engine.setVolume(volume)
    try {
      localStorage.setItem('da_audio_enabled', String(enabled))
      localStorage.setItem('da_audio_volume', String(volume))
    } catch {}
  }, [enabled, volume, engine])

  const play = useCallback(
    (type, opts) => {
      engine.play(type, opts)
    },
    [engine]
  )

  const setVolume = useCallback((v) => {
    setVolumeState(v)
  }, [])

  const toggle = useCallback(() => {
    setEnabled((e) => !e)
  }, [])

  return { play, enabled, volume, setVolume, toggle }
}
