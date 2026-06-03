import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom'
import { UserProvider, useUser } from './context/UserContext'
import { PayPalScriptProvider } from '@paypal/react-paypal-js'
import { useScrollReveal, useParticles, useScrollNavbar, useScrollProgress, useCardSpotlight, useCardTilt, useMagneticButton, useSpotlightTrack, useBackToTop, useMouseSpotlight } from './hooks/useEffects'
import { useAudio } from './hooks/useAudio'
import Preloader from './components/Preloader'
import PageTransition from './components/PageTransition'
import ScrollToTop from './components/ScrollToTop'
import Confetti from './components/Confetti'
import Toast from './components/Toast'
import NeuralBackground from './components/NeuralBackground'
import CustomCursor from './components/CustomCursor'
import ImmersiveClickRipple from './components/ImmersiveClickRipple'
import HomePage from './pages/HomePage'
import GamesHub from './pages/GamesHub'
import GamePage from './pages/GamePage'
import NetworkStatus from './components/NetworkStatus'
import KeyboardShortcuts from './components/KeyboardShortcuts'

/* Games ג€” lazy loaded */
const ReactionGame = lazy(() => import('./pages/ReactionGame'))
const SequenceGame = lazy(() => import('./pages/SequenceGame'))
const QuickMathGame = lazy(() => import('./pages/QuickMathGame'))
const StroopGame = lazy(() => import('./pages/StroopGame'))
const MemoryGame = lazy(() => import('./pages/MemoryGame'))
const PatternGame = lazy(() => import('./pages/PatternGame'))
const NumberMemoryGame = lazy(() => import('./pages/NumberMemoryGame'))
const TypingGame = lazy(() => import('./pages/TypingGame'))
const GridRecallGame = lazy(() => import('./pages/GridRecallGame'))
const ColorMatchGame = lazy(() => import('./pages/ColorMatchGame'))
const AimTrainerGame = lazy(() => import('./pages/AimTrainerGame'))
const WordScrambleGame = lazy(() => import('./pages/WordScrambleGame'))
const NBackGame = lazy(() => import('./pages/NBackGame'))
const ChimpTestGame = lazy(() => import('./pages/ChimpTestGame'))
const OddOneOutGame = lazy(() => import('./pages/OddOneOutGame'))
const FocusGridGame = lazy(() => import('./pages/FocusGridGame'))
const ReflexChallengeGame = lazy(() => import('./pages/ReflexChallengeGame'))
const SpeedMatchGame = lazy(() => import('./pages/SpeedMatchGame'))
const TowerBuilderGame = lazy(() => import('./pages/TowerBuilderGame'))
const ShapeShiftGame = lazy(() => import('./pages/ShapeShiftGame'))
const PathFinderGame = lazy(() => import('./pages/PathFinderGame'))
const SymbolMatchGame = lazy(() => import('./pages/SymbolMatchGame'))
const TargetPracticeGame = lazy(() => import('./pages/TargetPracticeGame'))
const NumberRushGame = lazy(() => import('./pages/NumberRushGame'))
const ColorStroopGame = lazy(() => import('./pages/ColorStroopGame'))
const SpatialMemoryGame = lazy(() => import('./pages/SpatialMemoryGame'))
const PatternSequenceGame = lazy(() => import('./pages/PatternSequenceGame'))
const VerbalFluencyGame = lazy(() => import('./pages/VerbalFluencyGame'))
const MathChainGame = lazy(() => import('./pages/MathChainGame'))
const FlexibilitySwitchGame = lazy(() => import('./pages/FlexibilitySwitchGame'))
const MentalRotationGame = lazy(() => import('./pages/MentalRotationGame'))
const PairMemoryGame = lazy(() => import('./pages/PairMemoryGame'))
const SimonGame = lazy(() => import('./pages/SimonGame'))
const TrailMakingGame = lazy(() => import('./pages/TrailMakingGame'))
const SpeedCalcGame = lazy(() => import('./pages/SpeedCalcGame'))
const WordSearchGame = lazy(() => import('./pages/WordSearchGame'))
const TowerOfLondonGame = lazy(() => import('./games/tower-of-london/TowerOfLondonGame'))
import Footer from './components/Footer'
import BrainOfflineBadge from './components/BrainOfflineBadge'
import PWAInstallPrompt from './components/PWAInstallPrompt'
import NotFoundPage from './pages/NotFoundPage'
import AICoachWidget from './components/AICoachWidget.jsx'

/* Content pages ג€” lazy loaded */
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const VideosPage = lazy(() => import('./pages/VideosPage'))
const SciencePage = lazy(() => import('./pages/SciencePage'))
const SleepPage = lazy(() => import('./pages/SleepPage'))
const NutritionPage = lazy(() => import('./pages/NutritionPage'))
const ExercisePage = lazy(() => import('./pages/ExercisePage'))
const MemoryPage = lazy(() => import('./pages/MemoryPage'))
const StressPage = lazy(() => import('./pages/StressPage'))
const AuthPage = lazy(() => import('./pages/AuthPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const MiniGamePage = lazy(() => import('./pages/MiniGamePage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'))
const ReportsPage = lazy(() => import('./pages/ReportsPage'))
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'))
const CommunityPage = lazy(() => import('./pages/CommunityPage'))
const ForumPage = lazy(() => import('./pages/ForumPage'))
const ForumCategoryPage = lazy(() => import('./pages/ForumCategoryPage'))
const ForumThreadPage = lazy(() => import('./pages/ForumThreadPage'))
const NewThreadPage = lazy(() => import('./pages/NewThreadPage'))
const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage'))
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'))
const MultiplayerPage = lazy(() => import('./pages/MultiplayerPage'))
const WellnessPage = lazy(() => import('./pages/WellnessPage'))
const DownloadPage = lazy(() => import('./pages/DownloadPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))

/* Brain science pages ג€” lazy loaded */
const BrainTrainingPage = lazy(() => import('./pages/BrainTrainingPage'))
const BrainWellnessPage = lazy(() => import('./pages/BrainWellnessPage'))
const BrainToolsPage = lazy(() => import('./pages/BrainToolsPage'))
const BrainLabPage = lazy(() => import('./pages/BrainLabPage'))
const BrainAtlasPage = lazy(() => import('./pages/BrainAtlasPage'))
const BrainDeepStructuresPage = lazy(() => import('./pages/BrainDeepStructuresPage'))
const BrainCellBiologyPage = lazy(() => import('./pages/BrainCellBiologyPage'))
const BrainSpatialNavigationPage = lazy(() => import('./pages/BrainSpatialNavigationPage'))
const BrainMemoryPage = lazy(() => import('./pages/BrainMemoryPage'))
const BrainEmotionsPage = lazy(() => import('./pages/BrainEmotionsPage'))
const BrainLearningPage = lazy(() => import('./pages/BrainLearningPage'))
const BrainDisordersPage = lazy(() => import('./pages/BrainDisordersPage'))
const BrainDevelopmentPage = lazy(() => import('./pages/BrainDevelopmentPage'))
const BrainConsciousnessPage = lazy(() => import('./pages/BrainConsciousnessPage'))
const BrainTechnologyPage = lazy(() => import('./pages/BrainTechnologyPage'))
const BrainSleepPage = lazy(() => import('./pages/BrainSleepPage'))
const BrainNutritionPage = lazy(() => import('./pages/BrainNutritionPage'))
const BrainExercisePage = lazy(() => import('./pages/BrainExercisePage'))
const BrainStressPage = lazy(() => import('./pages/BrainStressPage'))
const BrainCreativityPage = lazy(() => import('./pages/BrainCreativityPage'))
const BrainAttentionPage = lazy(() => import('./pages/BrainAttentionPage'))
const BrainLanguagePage = lazy(() => import('./pages/BrainLanguagePage'))
const BrainDecisionPage = lazy(() => import('./pages/BrainDecisionPage'))
const BrainHabitsPage = lazy(() => import('./pages/BrainHabitsPage'))
const BrainPerceptionPage = lazy(() => import('./pages/BrainPerceptionPage'))
const BrainSocialPage = lazy(() => import('./pages/BrainSocialPage'))
const BrainGutPage = lazy(() => import('./pages/BrainGutPage'))
const BrainNeurodiversityPage = lazy(() => import('./pages/BrainNeurodiversityPage'))
const BrainMythsPage = lazy(() => import('./pages/BrainMythsPage'))
const BrainMotorPage = lazy(() => import('./pages/BrainMotorPage'))
const BrainRewardPage = lazy(() => import('./pages/BrainRewardPage'))
const BrainHormonesPage = lazy(() => import('./pages/BrainHormonesPage'))
const BrainEvolutionPage = lazy(() => import('./pages/BrainEvolutionPage'))
const BrainSynapsePage = lazy(() => import('./pages/BrainSynapsePage'))
const BrainNeuroplasticityPage = lazy(() => import('./pages/BrainNeuroplasticityPage'))
const BrainEEGPage = lazy(() => import('./pages/BrainEEGPage'))
const BrainEnergyPage = lazy(() => import('./pages/BrainEnergyPage'))
const BrainDreamsPage = lazy(() => import('./pages/BrainDreamsPage'))
const BrainTimePage = lazy(() => import('./pages/BrainTimePage'))
const BrainTraumaPage = lazy(() => import('./pages/BrainTraumaPage'))
const BrainWorkingMemoryPage = lazy(() => import('./pages/BrainWorkingMemoryPage'))
const BrainMusicPage = lazy(() => import('./pages/BrainMusicPage'))
const BrainFlowPage = lazy(() => import('./pages/BrainFlowPage'))
const BrainPlaceboPage = lazy(() => import('./pages/BrainPlaceboPage'))
const BrainMetacognitionPage = lazy(() => import('./pages/BrainMetacognitionPage'))
const BrainNeurotransmittersPage = lazy(() => import('./pages/BrainNeurotransmittersPage'))
const BrainHemispherePage = lazy(() => import('./pages/BrainHemispherePage'))
const BrainMeditationPage = lazy(() => import('./pages/BrainMeditationPage'))
const BrainMemoryTypesPage = lazy(() => import('./pages/BrainMemoryTypesPage'))
const BrainAnatomyPage = lazy(() => import('./pages/BrainAnatomyPage'))
const BrainSensoryPage = lazy(() => import('./pages/BrainSensoryPage'))
const BrainConditionsPage = lazy(() => import('./pages/BrainConditionsPage'))
const BrainEncyclopediaPage = lazy(() => import('./pages/BrainEncyclopediaPage'))
const BrainUltimateQuizPage = lazy(() => import('./pages/BrainUltimateQuizPage'))
const BrainPathwaysPage = lazy(() => import('./pages/BrainPathwaysPage'))
const BrainCaseStudiesPage = lazy(() => import('./pages/BrainCaseStudiesPage'))
const BrainNobelPrizesPage = lazy(() => import('./pages/BrainNobelPrizesPage'))
const BrainResearchMethodsPage = lazy(() => import('./pages/BrainResearchMethodsPage'))
const BrainStatisticsPage = lazy(() => import('./pages/BrainStatisticsPage'))

function Navbar() {
  const { userData, isLoggedIn, userStats } = useUser()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileCategory, setMobileCategory] = useState(null)
  const dropdownRefs = useRef([])

  // Close dropdown when clicking outside
  useEffect(() => {
    if (openDropdown === null) return
    const handleClick = (e) => {
      if (!dropdownRefs.current[openDropdown]?.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [openDropdown])

  // Close dropdown on Escape key
  useEffect(() => {
    if (openDropdown === null) return
    const handleKey = (e) => { if (e.key === 'Escape') setOpenDropdown(null) }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [openDropdown])

  const navGroups = [
    {
      label: '׳“׳£ ׳”׳‘׳™׳×',
      to: '/',
      exact: true
    },
    {
      label: '׳׳©׳—׳§׳™׳',
      to: '/games'
    },
    {
      label: '׳׳™׳׳•׳ ׳׳•׳—׳™',
      to: '/training'
    },
    {
      label: '׳׳“׳¢ ׳”׳׳•׳—',
      items: [
        { to: '/science', label: '׳׳“׳¢ ׳”׳׳•׳—' },
        { to: '/lab', label: '׳׳¢׳‘׳“׳”' },
        { to: '/atlas', label: '׳׳˜׳׳¡' },
        { to: '/anatomy', label: '׳׳ ׳˜׳•׳׳™׳”' },
        { to: '/cells', label: '׳×׳׳™׳ ׳•׳¡׳™׳ ׳₪׳¡׳•׳×' },
        { to: '/neuroplasticity', label: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×' },
        { to: '/encyclopedia', label: '׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳”' },
        { to: '/pathways', label: '׳׳¡׳׳•׳׳™׳ ׳׳•׳—׳™׳™׳' },
        { to: '/case-studies', label: '׳׳§׳¨׳™׳ ׳§׳׳™׳ ׳™׳™׳' },
        { to: '/nobel-prizes', label: '׳₪׳¨׳¡׳™ ׳ ׳•׳‘׳' },
        { to: '/research-methods', label: '׳©׳™׳˜׳•׳× ׳׳—׳§׳¨' },
        { to: '/statistics', label: '׳׳¡׳₪׳¨׳™׳ ׳׳”׳׳׳™׳' },
      ]
    },
    {
      label: '׳‘׳¨׳™׳׳•׳×',
      items: [
        { to: '/wellness', label: '׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×' },
        { to: '/sleep', label: '׳©׳™׳ ׳”' },
        { to: '/nutrition', label: '׳×׳–׳•׳ ׳”' },
        { to: '/exercise', label: '׳›׳•׳©׳¨' },
        { to: '/stress', label: '׳׳—׳¥ ׳•׳—׳¨׳“׳”' },
        { to: '/meditation', label: '׳׳“׳™׳˜׳¦׳™׳”' },
      ]
    },
    {
      label: '׳—׳™׳“׳•׳',
      to: '/brain-quiz',
      highlight: false
    },
    {
      label: '׳×׳•׳›׳',
      items: [
        { to: '/blog', label: '׳‘׳׳•׳’' },
        { to: '/videos', label: '׳¡׳¨׳˜׳•׳ ׳™׳' },
      ]
    },
    {
      label: '׳›׳׳™׳',
      to: '/tools'
    },
    {
      label: '׳”׳•׳¨׳“׳”',
      to: '/download',
      highlight: true
    }
  ]

  const allSciencePages = [
    { to: '/memory', label: '׳–׳™׳›׳¨׳•׳' },
    { to: '/emotions', label: '׳¨׳’׳©׳•׳×' },
    { to: '/learning', label: '׳׳׳™׳“׳”' },
    { to: '/attention', label: '׳§׳©׳‘' },
    { to: '/language', label: '׳©׳₪׳”' },
    { to: '/decisions', label: '׳”׳—׳׳˜׳•׳×' },
    { to: '/perception', label: '׳—׳™׳©׳”' },
    { to: '/sensory', label: '׳—׳•׳©׳™׳' },
    { to: '/social', label: '׳—׳‘׳¨׳”' },
    { to: '/creativity', label: '׳™׳¦׳™׳¨׳×׳™׳•׳×' },
    { to: '/habits', label: '׳”׳¨׳’׳׳™׳' },
    { to: '/sleep', label: '׳©׳™׳ ׳”' },
    { to: '/nutrition', label: '׳×׳–׳•׳ ׳”' },
    { to: '/exercise', label: '׳›׳•׳©׳¨' },
    { to: '/stress', label: '׳׳—׳¥' },
    { to: '/meditation', label: '׳׳“׳™׳˜׳¦׳™׳”' },
    { to: '/gut', label: '׳¦׳™׳¨ ׳”׳׳¢׳™-׳׳•׳—' },
    { to: '/neurodiversity', label: '׳’׳™׳•׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™' },
    { to: '/disorders', label: '׳׳—׳׳•׳× ׳ ׳₪׳•׳¦׳•׳×' },
    { to: '/conditions', label: '׳×׳ ׳׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳' },
    { to: '/development', label: '׳”׳×׳₪׳×׳—׳•׳× ׳”׳׳•׳—' },
    { to: '/consciousness', label: '׳×׳•׳“׳¢׳”' },
    { to: '/technology', label: '׳˜׳›׳ ׳•׳׳•׳’׳™׳”' },
    { to: '/motor', label: '׳׳¢׳¨׳›׳× ׳×׳ ׳•׳¢׳”' },
    { to: '/reward', label: '׳׳¢׳¨׳›׳× ׳×׳’׳׳•׳' },
    { to: '/hormones', label: '׳”׳•׳¨׳׳•׳ ׳™׳' },
    { to: '/evolution', label: '׳׳‘׳•׳׳•׳¦׳™׳”' },
    { to: '/energy', label: '׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳×' },
    { to: '/dreams', label: '׳—׳׳•׳׳•׳×' },
    { to: '/time', label: '׳×׳₪׳™׳¡׳× ׳–׳׳' },
    { to: '/trauma', label: '׳˜׳¨׳׳•׳׳”' },
    { to: '/working-memory', label: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”' },
    { to: '/music', label: '׳׳•׳–׳™׳§׳”' },
    { to: '/flow', label: 'Flow' },
    { to: '/placebo', label: '׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•' },
    { to: '/metacognition', label: '׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”' },
    { to: '/myths', label: '׳׳™׳×׳•׳¡׳™׳' },
    { to: '/spatial', label: '׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™' },
    { to: '/wellness', label: '׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×' },
  ]

  return (
    <>
      <nav className="nav-bar">
        <NavLink to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
          <div className="nav-logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="navBrandGrad2" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2ec4b6"/>
                  <stop offset="1" stopColor="#a855f7"/>
                </linearGradient>
              </defs>
              <circle cx="20" cy="20" r="19" stroke="url(#navBrandGrad2)" strokeWidth="1.5" fill="none" opacity="0.25"/>
              <circle cx="20" cy="20" r="12" fill="url(#navBrandGrad2)" opacity="0.15"/>
              <path d="M20 8C20 8 14 14 14 20C14 26 20 32 20 32C20 32 26 26 26 20C26 14 20 8 20 8Z" fill="url(#navBrandGrad2)"/>
              <circle cx="20" cy="16" r="2.5" fill="#ffffff"/>
            </svg>
          </div>
          <span className="shimmer-text">׳“׳¢</span>
        </NavLink>

        <div className="nav-links">
          {navGroups.map((group, idx) => (
            group.items ? (
              <div
                key={group.label}
                className="nav-dropdown"
                ref={el => dropdownRefs.current[idx] = el}
              >
                <span
                  className={`nav-link nav-dropdown-trigger ${openDropdown === idx ? 'active' : ''}`}
                  onClick={() => setOpenDropdown(openDropdown === idx ? null : idx)}
                  style={{ cursor: 'pointer' }}
                >
                  {group.label}
                  <svg className="nav-dropdown-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {openDropdown === idx && (
                  <div className="nav-dropdown-menu" onClick={(e) => e.stopPropagation()}>
                    {group.items.map(item => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className="nav-dropdown-item"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={group.to}
                to={group.to}
                end={group.exact}
                className={({isActive}) => 'nav-link' + (isActive ? ' active' : '') + (group.highlight ? ' nav-link-highlight' : '')}
              >
                {group.label}
              </NavLink>
            )
          ))}
          {(isLoggedIn || userData) && userData?.points > 0 && (
            <div className="nav-badge nav-badge-level">
              <span className="nav-badge-icon">נ§ </span>
              L{Math.floor((userData.points ?? 0) / 100) + 1}
            </div>
          )}
          {userStats && userStats.streak >= 1 && (
            <div className="nav-badge nav-badge-streak">
              <span className="nav-badge-icon">נ”¥</span>
              {userStats.streak}
            </div>
          )}
          <NavLink to="/profile" className={({isActive}) => 'nav-link' + (isActive ? ' active' : '')}>
            {isLoggedIn || userData ? 'נ‘₪' : '׳”׳×׳—׳‘׳¨'}
          </NavLink>
        </div>

        <div className="nav-right">
          <button className="nav-lang magnetic-btn">EN</button>
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="׳×׳₪׳¨׳™׳˜">
            <span className={`hamburger ${mobileOpen ? 'open' : ''}`}>
              <span></span><span></span><span></span>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`mobile-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => { setMobileOpen(false); setMobileCategory(null) }}>
        <div className="mobile-nav-container" onClick={e => e.stopPropagation()}>
          <div className="mobile-nav-header">
            <span className="mobile-nav-title">׳×׳₪׳¨׳™׳˜</span>
            <button className="mobile-nav-close" onClick={() => { setMobileOpen(false); setMobileCategory(null) }}>ג•</button>
          </div>

          {mobileCategory === null ? (
            <div className="mobile-nav-categories">
              {navGroups.map(group => (
                <div key={group.label} className="mobile-nav-category-row">
                  {group.items ? (
                    <button
                      className="mobile-nav-category-btn"
                      onClick={() => setMobileCategory(group.label)}
                    >
                      <span>{group.label}</span>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M3 2L6 5L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                  ) : (
                    <NavLink
                      to={group.to}
                      end={group.exact}
                      className="mobile-nav-category-btn mobile-nav-direct"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{group.label}</span>
                    </NavLink>
                  )}
                </div>
              ))}
              <div className="mobile-nav-divider" />
              <NavLink to="/profile" className="mobile-nav-category-btn mobile-nav-direct" onClick={() => setMobileOpen(false)}>
                <span>{isLoggedIn || userData ? 'נ‘₪ ׳₪׳¨׳•׳₪׳™׳' : '׳”׳×׳—׳‘׳¨'}</span>
              </NavLink>
            </div>
          ) : (
            <div className="mobile-nav-subcategory">
              <button className="mobile-nav-back" onClick={() => setMobileCategory(null)}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span>׳—׳–׳•׳¨</span>
              </button>
              <div className="mobile-nav-divider" />
              {navGroups.find(g => g.label === mobileCategory)?.items?.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="mobile-nav-category-btn mobile-nav-direct"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
              {mobileCategory === '׳׳“׳¢' && (
                <>
                  <div className="mobile-nav-divider" />
                  <div className="mobile-nav-section-title">׳ ׳•׳©׳׳™׳ ׳ ׳•׳¡׳₪׳™׳</div>
                  {allSciencePages.map(item => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="mobile-nav-category-btn mobile-nav-direct mobile-nav-subtle"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function AppRoutes() {
  const [loaded, setLoaded] = useState(false)
  const [confettiActive, setConfettiActive] = useState(false)
  const [toast, setToast] = useState(null)
  const { enabled: audioEnabled, toggle: toggleAudio } = useAudio()
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('da_theme') || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('da_theme', theme) } catch {}
  }, [theme])

  useEffect(() => {
    const cHandler = () => setConfettiActive(true)
    const tHandler = (e) => {
      const { message, type, duration } = e.detail || {}
      setToast({ message: message || '׳”׳×׳¨׳׳”', type: type || 'info', duration: duration || 3000, id: Date.now() })
    }
    window.addEventListener('brain-confetti', cHandler)
    window.addEventListener('brain-toast', tHandler)
    return () => {
      window.removeEventListener('brain-confetti', cHandler)
      window.removeEventListener('brain-toast', tHandler)
    }
  }, [])

  useScrollReveal()
  useParticles()
  useScrollNavbar()
  useScrollProgress()
  useCardSpotlight()
  useCardTilt()
  useMagneticButton()
  useSpotlightTrack()
  useBackToTop()
  useMouseSpotlight()
  return (
    <HashRouter>
      <div>
        <a href="#main-content" className="skip-link">׳“׳׳’ ׳׳×׳•׳›׳</a>
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
        <div className="scroll-progress-bar" id="scrollProgress" />
        <div className="noise-overlay" aria-hidden="true" />
        <NeuralBackground />
        <CustomCursor />
        <ImmersiveClickRipple />
        <Navbar />
        <main id="main-content" className="main-content">
          <div className="page-wrapper">
          <PageTransition>
          <Suspense fallback={<div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}><div className="quantum-pulse" style={{ width: 60, height: 60 }} /><p style={{ color: 'var(--text-secondary)', fontSize: 14, letterSpacing: 1 }}>טוען משחק...</p></div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/games" element={<GamesHub />} />
            <Route path="/game/schulte" element={<GamePage />} />
            <Route path="/game/reaction" element={<ReactionGame />} />
            <Route path="/game/sequence" element={<SequenceGame />} />
            <Route path="/game/math" element={<QuickMathGame />} />
            <Route path="/game/stroop" element={<StroopGame />} />
            <Route path="/game/memory" element={<MemoryGame />} />
            <Route path="/game/pattern" element={<PatternGame />} />
            <Route path="/game/numbers" element={<NumberMemoryGame />} />
            <Route path="/game/typing" element={<TypingGame />} />
            <Route path="/game/grid" element={<GridRecallGame />} />
            <Route path="/game/color" element={<ColorMatchGame />} />
            <Route path="/game/aim" element={<AimTrainerGame />} />
            <Route path="/game/word" element={<WordScrambleGame />} />
            <Route path="/game/nback" element={<NBackGame />} />
            <Route path="/game/chimp" element={<ChimpTestGame />} />
            <Route path="/game/odd" element={<OddOneOutGame />} />
            <Route path="/game/focus" element={<FocusGridGame />} />
            <Route path="/game/reflex" element={<ReflexChallengeGame />} />
            <Route path="/game/speed" element={<SpeedMatchGame />} />
            <Route path="/game/tower" element={<TowerBuilderGame />} />
            <Route path="/game/shape" element={<ShapeShiftGame />} />
            <Route path="/game/path" element={<PathFinderGame />} />
            <Route path="/game/symbol" element={<SymbolMatchGame />} />
            <Route path="/game/target" element={<TargetPracticeGame />} />
            <Route path="/game/rush" element={<NumberRushGame />} />
            <Route path="/game/color-stroop" element={<ColorStroopGame />} />
            <Route path="/game/spatial" element={<SpatialMemoryGame />} />
            <Route path="/game/pattern-sequence" element={<PatternSequenceGame />} />
            <Route path="/game/verbal" element={<VerbalFluencyGame />} />
            <Route path="/game/chain" element={<MathChainGame />} />
            <Route path="/game/switch" element={<FlexibilitySwitchGame />} />
            <Route path="/game/rotation" element={<MentalRotationGame />} />
            <Route path="/game/pairs" element={<PairMemoryGame />} />
            <Route path="/game/simon" element={<SimonGame />} />
            <Route path="/game/trail" element={<TrailMakingGame />} />
            <Route path="/game/speed-calc" element={<SpeedCalcGame />} />
            <Route path="/game/word-search" element={<WordSearchGame />} />
            <Route path="/game/tower-of-london" element={<TowerOfLondonGame />} />
            <Route path="/game/:gameId" element={<MiniGamePage />} />
            <Route path="/science" element={<SciencePage />} />
            <Route path="/sleep" element={<SleepPage />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/exercise" element={<ExercisePage />} />
            <Route path="/memory" element={<MemoryPage />} />
            <Route path="/stress" element={<StressPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:postTitle" element={<BlogPostPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/forum/category/:categoryId" element={<ForumCategoryPage />} />
            <Route path="/forum/thread/:threadId" element={<ForumThreadPage />} />
            <Route path="/forum/new" element={<NewThreadPage />} />
            <Route path="/daily-wellness" element={<WellnessPage />} />
            <Route path="/daily-challenge" element={<DailyChallengePage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/multiplayer" element={<MultiplayerPage />} />
            <Route path="/subscription" element={<SubscriptionPage />} />
            <Route path="/training" element={<BrainTrainingPage />} />
            <Route path="/wellness" element={<BrainWellnessPage />} />
            <Route path="/wellness/sleep" element={<WellnessSleepPage />} />
            <Route path="/wellness/nutrition" element={<WellnessNutritionPage />} />
            <Route path="/wellness/mindfulness" element={<WellnessMindfulnessPage />} />
            <Route path="/wellness/fitness" element={<WellnessFitnessPage />} />
            <Route path="/wellness/prevention" element={<WellnessPreventionPage />} />
            <Route path="/tools" element={<BrainToolsPage />} />
            <Route path="/lab" element={<BrainLabPage />} />
            <Route path="/atlas" element={<BrainAtlasPage />} />
            <Route path="/deep-structures" element={<BrainDeepStructuresPage />} />
            <Route path="/cells" element={<BrainCellBiologyPage />} />
            <Route path="/spatial" element={<BrainSpatialNavigationPage />} />
            <Route path="/memory-science" element={<BrainMemoryPage />} />
            <Route path="/emotions" element={<BrainEmotionsPage />} />
            <Route path="/learning" element={<BrainLearningPage />} />
            <Route path="/disorders" element={<BrainDisordersPage />} />
            <Route path="/development" element={<BrainDevelopmentPage />} />
            <Route path="/consciousness" element={<BrainConsciousnessPage />} />
            <Route path="/technology" element={<BrainTechnologyPage />} />
            <Route path="/brain-sleep" element={<BrainSleepPage />} />
            <Route path="/brain-nutrition" element={<BrainNutritionPage />} />
            <Route path="/brain-exercise" element={<BrainExercisePage />} />
            <Route path="/brain-stress" element={<BrainStressPage />} />
            <Route path="/creativity" element={<BrainCreativityPage />} />
            <Route path="/attention" element={<BrainAttentionPage />} />
            <Route path="/language" element={<BrainLanguagePage />} />
            <Route path="/decisions" element={<BrainDecisionPage />} />
            <Route path="/habits" element={<BrainHabitsPage />} />
            <Route path="/perception" element={<BrainPerceptionPage />} />
            <Route path="/social" element={<BrainSocialPage />} />
            <Route path="/gut" element={<BrainGutPage />} />
            <Route path="/neurodiversity" element={<BrainNeurodiversityPage />} />
            <Route path="/myths" element={<BrainMythsPage />} />
            <Route path="/motor" element={<BrainMotorPage />} />
            <Route path="/reward" element={<BrainRewardPage />} />
            <Route path="/hormones" element={<BrainHormonesPage />} />
            <Route path="/evolution" element={<BrainEvolutionPage />} />
            <Route path="/synapse" element={<BrainSynapsePage />} />
            <Route path="/neuroplasticity" element={<BrainNeuroplasticityPage />} />
            <Route path="/eeg" element={<BrainEEGPage />} />
            <Route path="/energy" element={<BrainEnergyPage />} />
            <Route path="/dreams" element={<BrainDreamsPage />} />
            <Route path="/time" element={<BrainTimePage />} />
            <Route path="/trauma" element={<BrainTraumaPage />} />
            <Route path="/working-memory" element={<BrainWorkingMemoryPage />} />
            <Route path="/music" element={<BrainMusicPage />} />
            <Route path="/flow" element={<BrainFlowPage />} />
            <Route path="/placebo" element={<BrainPlaceboPage />} />
            <Route path="/metacognition" element={<BrainMetacognitionPage />} />
            <Route path="/neurotransmitters" element={<BrainNeurotransmittersPage />} />
            <Route path="/hemisphere" element={<BrainHemispherePage />} />
            <Route path="/meditation" element={<BrainMeditationPage />} />
            <Route path="/memory-types" element={<BrainMemoryTypesPage />} />
            <Route path="/anatomy" element={<BrainAnatomyPage />} />
            <Route path="/sensory" element={<BrainSensoryPage />} />
            <Route path="/conditions" element={<BrainConditionsPage />} />
            <Route path="/encyclopedia" element={<BrainEncyclopediaPage />} />
            <Route path="/brain-quiz" element={<BrainUltimateQuizPage />} />
            <Route path="/pathways" element={<BrainPathwaysPage />} />
            <Route path="/case-studies" element={<BrainCaseStudiesPage />} />
            <Route path="/nobel-prizes" element={<BrainNobelPrizesPage />} />
            <Route path="/research-methods" element={<BrainResearchMethodsPage />} />
            <Route path="/statistics" element={<BrainStatisticsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/download" element={<DownloadPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
          </PageTransition>
          </div>
        </main>
        <ScrollToTop />
        <NetworkStatus />
        <BrainOfflineBadge />
        <PWAInstallPrompt />
        <KeyboardShortcuts />
        <AICoachWidget />
        <Confetti active={confettiActive} onDone={() => setConfettiActive(false)} />
        {toast && (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => setToast(null)}
          />
        )}
        <Footer />
        <button
          className={`audio-toggle ${audioEnabled ? '' : 'muted'}`}
          onClick={toggleAudio}
          aria-label={audioEnabled ? '׳”׳©׳×׳§ ׳¦׳׳™׳׳™׳' : '׳”׳₪׳¢׳ ׳¦׳׳™׳׳™׳'}
          title={audioEnabled ? '׳”׳©׳×׳§ ׳¦׳׳™׳׳™׳' : '׳”׳₪׳¢׳ ׳¦׳׳™׳׳™׳'}
        >
          {audioEnabled ? 'נ”' : 'נ”‡'}
        </button>
        <button
          style={{
            position: 'fixed', bottom: 24, right: 24, zIndex: 100,
            width: 48, height: 48, borderRadius: '50%', border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--text)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            fontSize: 20, backdropFilter: 'blur(12px)', boxShadow: 'var(--shadow-md)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? '׳׳¦׳‘ ׳‘׳”׳™׳¨' : '׳׳¦׳‘ ׳›׳”׳”'}
          title={theme === 'dark' ? '׳׳¦׳‘ ׳‘׳”׳™׳¨' : '׳׳¦׳‘ ׳›׳”׳”'}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {theme === 'dark' ? 'ג˜€ן¸' : 'נ™'}
        </button>
      </div>
    </HashRouter>
  )
}

const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID || ''

function App() {
  return (
    <UserProvider>
      {PAYPAL_CLIENT_ID ? (
        <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: 'ILS' }}>
          <AppRoutes />
        </PayPalScriptProvider>
      ) : (
        <AppRoutes />
      )}
    </UserProvider>
  )
}

export default App

