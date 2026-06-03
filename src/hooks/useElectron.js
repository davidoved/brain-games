import { useState, useEffect, useCallback } from 'react'

export const isElectron = () => typeof window !== 'undefined' && window.electronAPI !== undefined

export function useElectronStore() {
  const api = isElectron() ? window.electronAPI : null

  const get = useCallback(async (key, defaultValue) => {
    if (!api) return defaultValue
    const val = await api.storeGet(key)
    return val !== undefined ? val : defaultValue
  }, [api])

  const set = useCallback(async (key, value) => {
    if (!api) return
    await api.storeSet(key, value)
  }, [api])

  const remove = useCallback(async (key) => {
    if (!api) return
    await api.storeDelete(key)
  }, [api])

  return { get, set, remove, isAvailable: !!api }
}

export function useOfflineAuth() {
  const api = isElectron() ? window.electronAPI : null
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!api) { setLoading(false); return }
    api.authCheck().then(data => {
      if (data.token) {
        setUser({
          userId: data.userId,
          email: data.email,
          displayName: data.displayName
        })
      }
      setLoading(false)
    })
  }, [api])

  const saveAuth = useCallback(async (token, userId, email, displayName) => {
    if (!api) return false
    await api.authSave({ token, userId, email, displayName })
    setUser({ userId, email, displayName })
    return true
  }, [api])

  const logout = useCallback(async () => {
    if (!api) return
    await api.authLogout()
    setUser(null)
  }, [api])

  return { user, loading, saveAuth, logout, isOffline: !!api }
}

export function useOfflinePoints() {
  const api = isElectron() ? window.electronAPI : null
  const [points, setPoints] = useState(0)

  useEffect(() => {
    if (!api) return
    api.pointsGet().then(setPoints)
  }, [api])

  const addPoints = useCallback(async (amount) => {
    if (!api) return points
    const updated = await api.pointsAdd(amount)
    setPoints(updated)
    return updated
  }, [api, points])

  const spendPoints = useCallback(async (amount) => {
    if (!api) return { success: false, remaining: points }
    const result = await api.pointsSpend(amount)
    if (result.success) setPoints(result.remaining)
    return result
  }, [api, points])

  return { points, addPoints, spendPoints }
}

export function useOfflineGames() {
  const api = isElectron() ? window.electronAPI : null
  const [unlocked, setUnlocked] = useState([])

  useEffect(() => {
    if (!api) return
    api.gamesUnlocked().then(setUnlocked)
  }, [api])

  const unlockGame = useCallback(async (gameId) => {
    if (!api) return unlocked
    const list = await api.gamesUnlock(gameId)
    setUnlocked(list)
    return list
  }, [api, unlocked])

  const isUnlocked = useCallback(async (gameId) => {
    if (!api) return false
    return api.gamesIsUnlocked(gameId)
  }, [api])

  return { unlocked, unlockGame, isUnlocked }
}

export function useOfflineLicense() {
  const api = isElectron() ? window.electronAPI : null
  const [premium, setPremium] = useState(false)

  useEffect(() => {
    if (!api) return
    api.licenseCheck().then(setPremium)
  }, [api])

  const activate = useCallback(async (key) => {
    if (!api) return { success: false, error: 'not_electron' }
    const result = await api.licenseActivate(key)
    if (result.success) setPremium(true)
    return result
  }, [api])

  return { premium, activate }
}
