import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { supabase } from '../supabase'
import { MINI_GAME_UNLOCK_KEYS } from '../data/miniGamesData'

const UserContext = createContext(null)

export function useUser() {
  return useContext(UserContext)
}

function buildDefaultUnlocks() {
  const base = {
    proMode: false,
    extraTime: false,
    themeDark: true,
    themeNeon: false,
    hints: false,
    gameTyping: false,
    gameGridRecall: false,
    gameColorMatch: false,
    gameWordScramble: false,
    gameAimTrainer: false,
    gameNBack: false,
    gameChimpTest: false,
    gameOddOneOut: false,
    gameFocusGrid: false,
    gameReflexChallenge: false,
    gameSpeedMatch: false,
  }
  for (const key of MINI_GAME_UNLOCK_KEYS) {
    base[key] = false
  }
  return base
}

const DEFAULT_UNLOCKS = buildDefaultUnlocks()

function getLocalUser() {
  try {
    return JSON.parse(localStorage.getItem('da_guest_user'))
  } catch {
    return null
  }
}

function setLocalUser(data) {
  localStorage.setItem('da_guest_user', JSON.stringify(data))
}

/* User stats (streak, XP, level, achievements) ג€” persisted for ALL users via localStorage */
const STATS_KEY = 'da_user_stats'

function getUserStats() {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY)) || {}
  } catch {
    return {}
  }
}

function saveUserStats(stats) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats))
}

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function isYesterday(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  const yest = new Date()
  yest.setDate(yest.getDate() - 1)
  return d.getFullYear() === yest.getFullYear() && d.getMonth() === yest.getMonth() && d.getDate() === yest.getDate()
}

export function computeLevel(xp) {
  return Math.floor(Math.sqrt((xp || 0) / 50)) + 1
}

export function xpForNextLevel(level) {
  return level * level * 50
}

const ALL_ACHIEVEMENTS = {
  first_game: { id: 'first_game', title: '׳¦׳¢׳“ ׳¨׳׳©׳•׳', desc: '׳©׳™׳—׳§׳× ׳׳× ׳”׳׳©׳—׳§ ׳”׳¨׳׳©׳•׳ ׳©׳׳', icon: 'נ®' },
  streak_3: { id: 'streak_3', title: '׳׳×׳׳™׳“', desc: '׳¨׳¦׳£ ׳©׳ 3 ׳™׳׳™׳', icon: 'נ”¥' },
  streak_7: { id: 'streak_7', title: '׳‘׳׳×׳™ ׳¢׳¦׳™׳¨', desc: '׳¨׳¦׳£ ׳©׳ 7 ׳™׳׳™׳', icon: 'נ”¥נ”¥' },
  streak_30: { id: 'streak_30', title: '׳׳’׳™׳•׳ ׳¨', desc: '׳¨׳¦׳£ ׳©׳ 30 ׳™׳׳™׳', icon: 'נ‘‘' },
  score_50: { id: 'score_50', title: '׳ ׳™׳¦׳•׳¥', desc: '׳¦׳‘׳¨׳× 50+ ׳ ׳§׳•׳“׳•׳× ׳‘׳׳©׳—׳§ ׳׳—׳“', icon: 'ג­' },
  score_100: { id: 'score_100', title: '׳›׳•׳›׳‘ ׳¢׳•׳׳”', desc: '׳¦׳‘׳¨׳× 100+ ׳ ׳§׳•׳“׳•׳× ׳‘׳׳©׳—׳§ ׳׳—׳“', icon: 'נ' },
  perfect_game: { id: 'perfect_game', title: '׳׳•׳©׳׳', desc: '׳“׳™׳•׳§ ׳©׳ 100% ׳‘׳׳©׳—׳§', icon: 'נ’' },
  multi_game: { id: 'multi_game', title: 'Explorer', desc: '׳©׳™׳—׳§׳× 5 ׳׳©׳—׳§׳™׳ ׳©׳•׳ ׳™׳', icon: 'נ§­' },
}

function checkAchievements(stats, gameKey, score, accuracyPct) {
  const unlocked = new Set(stats.achievements || [])
  const newlyUnlocked = []
  const gamesPlayed = new Set(stats.gamesPlayed || [])
  gamesPlayed.add(gameKey)

  const conditions = [
    { key: 'first_game', check: () => gamesPlayed.size >= 1 },
    { key: 'streak_3', check: () => (stats.streak || 0) >= 3 },
    { key: 'streak_7', check: () => (stats.streak || 0) >= 7 },
    { key: 'streak_30', check: () => (stats.streak || 0) >= 30 },
    { key: 'score_50', check: () => score >= 50 },
    { key: 'score_100', check: () => score >= 100 },
    { key: 'perfect_game', check: () => accuracyPct >= 100 },
    { key: 'multi_game', check: () => gamesPlayed.size >= 5 },
  ]

  for (const c of conditions) {
    if (!unlocked.has(c.key) && c.check()) {
      unlocked.add(c.key)
      newlyUnlocked.push(ALL_ACHIEVEMENTS[c.key])
    }
  }

  return { newAchievements: newlyUnlocked, allAchievements: Array.from(unlocked), gamesPlayed: Array.from(gamesPlayed) }
}

export function UserProvider({ children }) {
  const [sessionUser, setSessionUser] = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isGuest, setIsGuest] = useState(false)
  const [userStats, setUserStats] = useState(() => getUserStats())

  const fetchProfile = useCallback(async (userId) => {
    if (!supabase) return null
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (error && error.code !== 'PGRST116') {
      console.error('fetchProfile error:', error)
    }
    return data
  }, [])

  const createProfile = useCallback(async (user) => {
    if (!supabase) return null
    const displayName = user.user_metadata?.display_name || user.email?.split('@')[0] || '׳׳©׳×׳׳©'
    const newProfile = {
      id: user.id,
      display_name: displayName,
      email: user.email,
      points: 0,
      total_games_played: 0,
      unlocks: DEFAULT_UNLOCKS,
      created_at: new Date().toISOString(),
      high_scores: {},
    }
    const { error } = await supabase.from('profiles').insert(newProfile)
    if (error) console.error('createProfile error:', error)
    return newProfile
  }, [])

  useEffect(() => {
    if (!supabase) {
      const guest = getLocalUser()
      if (guest) {
        setIsGuest(true)
        setUserData(guest)
      }
      setLoading(false)
      return () => {}
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      const user = session?.user ?? null
      setSessionUser(user)
      if (user) {
        setIsGuest(false)
        let profile = await fetchProfile(user.id)
        if (!profile) {
          profile = await createProfile(user)
        }
        setUserData(profile)
      } else {
        const guest = getLocalUser()
        if (guest) {
          setIsGuest(true)
          setUserData(guest)
        } else {
          setIsGuest(false)
          setUserData(null)
        }
      }
      setLoading(false)
    })

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const user = session?.user ?? null
      setSessionUser(user)
      if (user) {
        setIsGuest(false)
        let profile = await fetchProfile(user.id)
        if (!profile) {
          profile = await createProfile(user)
        }
        setUserData(profile)
      } else {
        const guest = getLocalUser()
        if (guest) {
          setIsGuest(true)
          setUserData(guest)
        }
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [fetchProfile, createProfile])

  const register = useCallback(async (email, password, displayName) => {
    if (!supabase) throw new Error('Supabase not configured')
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } },
    })
    if (error) throw error
    return data.user
  }, [])

  const login = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase not configured')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data.user
  }, [])

  const loginWithGoogle = useCallback(async () => {
    if (!supabase) throw new Error('Supabase not configured')
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) throw error
  }, [])

  const logout = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    setSessionUser(null)
    setUserData(null)
    setIsGuest(false)
  }, [])

  const addPoints = useCallback(async (points, gameKey, score, accuracyPct = 0) => {
    const stats = getUserStats()
    const today = getTodayStr()
    let streak = stats.streak || 0
    let lastPlayed = stats.lastPlayedDate || null

    if (lastPlayed === today) {
      // already played today ג€” keep streak
    } else if (isYesterday(lastPlayed)) {
      streak += 1
    } else {
      streak = 1
    }
    lastPlayed = today

    const xpGain = Math.max(1, points)
    const newXp = (stats.xp || 0) + xpGain
    const prevLevel = computeLevel(stats.xp || 0)
    const newLevel = computeLevel(newXp)
    const leveledUp = newLevel > prevLevel

    const achResult = checkAchievements({ ...stats, streak }, gameKey, score, accuracyPct)

    const newStats = {
      ...stats,
      streak,
      lastPlayedDate: lastPlayed,
      xp: newXp,
      level: newLevel,
      achievements: achResult.allAchievements,
      gamesPlayed: achResult.gamesPlayed,
    }
    saveUserStats(newStats)
    setUserStats(newStats)

    // Track training days for streak calendar
    try {
      const days = new Set(JSON.parse(localStorage.getItem('training_days') || '[]'))
      days.add(today)
      localStorage.setItem('training_days', JSON.stringify([...days]))
    } catch {}

    // Track score history for progress chart
    try {
      const history = JSON.parse(localStorage.getItem('score_history') || '[]')
      history.push({ game: gameKey, score, date: today, ts: Date.now() })
      localStorage.setItem('score_history', JSON.stringify(history.slice(-100)))
    } catch {}

    // Keep legacy points + high scores working
    if (sessionUser && supabase) {
      const profile = await fetchProfile(sessionUser.id)
      if (!profile) return { pointsGained: points, xpGained: xpGain, newLevel, leveledUp, streak, achievementsEarned: achResult.newAchievements }
      const newPoints = (profile.points || 0) + points
      const newHighScores = { ...(profile.high_scores || {}) }
      if (score > (newHighScores[gameKey] || 0)) {
        newHighScores[gameKey] = score
      }
      const { error } = await supabase.from('profiles').update({
        points: newPoints,
        total_games_played: (profile.total_games_played || 0) + 1,
        high_scores: newHighScores,
      }).eq('id', sessionUser.id)
      if (error) console.error('addPoints error:', error)
      else setUserData({ ...profile, points: newPoints, total_games_played: (profile.total_games_played || 0) + 1, high_scores: newHighScores })
    } else if (isGuest && userData) {
      const updated = {
        ...userData,
        points: (userData.points || 0) + points,
        totalGamesPlayed: (userData.totalGamesPlayed || 0) + 1,
        highScores: {
          ...(userData.highScores || {}),
          [gameKey]: Math.max(score, userData.highScores?.[gameKey] || 0),
        },
      }
      setUserData(updated)
      setLocalUser(updated)
    }

    return { pointsGained: points, xpGained: xpGain, newLevel, leveledUp, streak, achievementsEarned: achResult.newAchievements }
  }, [sessionUser, isGuest, userData, fetchProfile])

  const purchase = useCallback(async (itemKey, cost) => {
    if (!userData || userData.points < cost) return false
    const newUnlocks = { ...(userData.unlocks || {}), [itemKey]: true }
    const newPoints = userData.points - cost
    if (sessionUser && supabase) {
      const { error } = await supabase.from('profiles').update({
        points: newPoints,
        unlocks: newUnlocks,
      }).eq('id', sessionUser.id)
      if (error) { console.error('purchase error:', error); return false }
      setUserData({ ...userData, points: newPoints, unlocks: newUnlocks })
    } else if (isGuest) {
      const updated = { ...userData, points: newPoints, unlocks: newUnlocks }
      setUserData(updated)
      setLocalUser(updated)
    }
    return true
  }, [userData, sessionUser, isGuest])

  const ensureGuest = useCallback(() => {
    if (userData) return
    const guest = {
      displayName: '׳׳•׳¨׳—',
      email: null,
      points: 0,
      totalGamesPlayed: 0,
      unlocks: { ...DEFAULT_UNLOCKS },
      createdAt: Date.now(),
      highScores: {},
    }
    setIsGuest(true)
    setUserData(guest)
    setLocalUser(guest)
  }, [userData])

  useEffect(() => {
    const handler = (e) => {
      const { amount, gameKey = 'daily_quest' } = e.detail || {}
      if (amount && addPoints) {
        addPoints(amount, gameKey, 0, 0)
      }
    }
    window.addEventListener('brain-add-points', handler)
    return () => window.removeEventListener('brain-add-points', handler)
  }, [addPoints])

  const value = useMemo(() => ({
    user: sessionUser,
    userData,
    isGuest,
    loading,
    userStats,
    register,
    login,
    loginWithGoogle,
    logout,
    addPoints,
    purchase,
    ensureGuest,
    isLoggedIn: !!sessionUser,
  }), [sessionUser, userData, isGuest, loading, userStats, register, login, loginWithGoogle, logout, addPoints, purchase, ensureGuest])

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
