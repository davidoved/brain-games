import { useEffect, useState } from 'react'

export function useBattery() {
  const [level, setLevel] = useState(1)
  const [charging, setCharging] = useState(false)

  useEffect(() => {
    if (!navigator.getBattery) return
    let battery
    const update = () => {
      setLevel(battery.level)
      setCharging(battery.charging)
    }
    navigator.getBattery().then(b => {
      battery = b
      update()
      b.addEventListener('levelchange', update)
      b.addEventListener('chargingchange', update)
    })
    return () => {
      if (battery) {
        battery.removeEventListener('levelchange', update)
        battery.removeEventListener('chargingchange', update)
      }
    }
  }, [])

  return { level, charging }
}
