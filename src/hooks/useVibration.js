export function useVibration() {
  const vibrate = (pattern) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern)
    }
  }

  const tap = () => vibrate(15)
  const success = () => vibrate([20, 30, 40])
  const error = () => vibrate([40, 20, 40])
  const heavy = () => vibrate(50)

  const isSupported = typeof navigator !== 'undefined' && !!navigator.vibrate

  return { vibrate, tap, success, error, heavy, isSupported }
}
