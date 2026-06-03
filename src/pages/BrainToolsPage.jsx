import { useEffect } from 'react'
import { toolsSection1, toolsSection2, toolsSection3, toolsSection4, toolsSection5, toolsSection6, toolsSection7, toolsSection8, toolsSection9, toolsSection10, toolsSection11, toolsSection12, toolsSection13, toolsSection14, toolsSection15, toolsSection16, toolsSection17, toolsSection18, toolsSection19, toolsSection20, toolsSection21, toolsSection22, toolsSection23, toolsSection24, toolsSection25, toolsSection26, toolsSection27, toolsSection28, toolsSection29, toolsSection30, toolsSection31, toolsSection32, toolsSection33, toolsSection34, toolsSection35, toolsSection36, toolsSection37, toolsSection38, toolsSection39, toolsSection40, toolsSection41, toolsSection42, toolsSection43, toolsSection44, toolsSection45, toolsSection46, toolsSection47, toolsSection48, toolsSection49, toolsSection50, toolsSection51, toolsSection52, toolsSection53, toolsSection54, toolsSection55, toolsSection56, toolsSection57, toolsSection58, toolsSection59, toolsSection60, toolsSection61, toolsSection62, toolsSection63, toolsSection64, toolsSection65, toolsSection66, toolsSection67, toolsSection68, toolsSection69, toolsSection70, toolsSection71, toolsSection72, toolsSection73, toolsSection74, toolsSection75, toolsSection76, toolsSection77, toolsSection78, toolsSection79, toolsSection80, toolsSection81, toolsSection82, toolsSection83, toolsSection84, toolsSection85, toolsSection86, toolsSection87, toolsSection88, toolsSection89, toolsSection90, toolsSection91, toolsSection92, toolsSection93, toolsSection94, toolsSection95, toolsSection96, toolsSection97, toolsSection98 } from '../data/brainToolsData'
import { BrainMiniChallenge, BrainDailyQuests, BrainStreakCalendar, BrainWeeklyTournament, BrainPerformanceChart, BrainTipOfTheDay, BrainStatsOverview, BrainPomodoro, BrainPomodoroTimer, BrainWordOfTheDay, BrainProgressRing, BrainNotificationBell, BrainQuickMathDrill, BrainChallengeCountdown, BrainEyeBreak, BrainTypingSpeed, BrainDailyQuote, BrainLocalLeaderboard, BrainEnergyLevel, BrainFocusMode, FocusTimer, BrainGoalTracker, ProgressChart, BrainTrendIndicator, BrainStatsCounter, BrainComparison, BrainBrainHealthScore, BrainDreamJournal, BrainTip, BrainChronotype, BrainCognitiveLoad, BrainAchievementWall, BrainRegionBadge, BrainPathwayUnlock, BrainHabitStack, BrainMorningRoutine, BrainFlowStateTimer, BrainNeuroHackCard, BrainMemoryPalaceBuilder, BrainSpeedReadingTrainer, GameOfTheDay, DailyChallenge, BrainGameRecommender, BrainCognitiveBias, BrainEmotionWheel, BrainNootropicStack, BrainSleepDebt, BrainSleepQuality, BrainChunking, BrainSpacedRepetition, BrainInterleaving, BrainDailyInsight } from './brainToolsImports'

import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'
import NeuralBackground from '../components/NeuralBackground'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function BrainToolsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const gridItem = (title, desc, Component) => (
    <TiltCard className="card spotlight-track hover-lift" style={{ padding: 20, borderRadius: 16 }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>{desc}</p>
      <Component />
    </TiltCard>
  )

  return (
    <div>
      <NeuralBackground />
      <KeyboardShortcuts />
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳›׳׳™׳ ׳™׳•׳׳™׳™׳</div>
        <GlowText text="׳׳¨׳’׳ ׳׳× ׳”׳™׳•׳" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳‘׳—׳›׳׳”</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳˜׳™׳™׳׳¨׳™׳, ׳׳¢׳§׳‘׳™׳, ׳™׳•׳׳ ׳™׳ ׳•׳›׳׳™׳ ׳©׳™׳¢׳–׳¨׳• ׳׳ ׳׳©׳׳•׳¨ ׳¢׳ ׳©׳’׳¨׳” ׳׳•׳₪׳˜׳™׳׳׳™׳× ׳׳׳•׳—.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/dashboard" className="hero-cta">׳׳“׳©׳‘׳•׳¨׳“ ׳©׳׳™ ג</Link>
        </div>
      </section>

      {/* DAILY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳•׳׳™</div>
          <h2 className="section-headline">׳”׳×׳—׳ ׳›׳ ׳™׳•׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳׳×׳’׳¨׳™׳ ׳™׳•׳׳™׳™׳, ׳׳©׳™׳׳•׳× ׳•׳˜׳™׳₪׳™׳ ׳׳”׳×׳—׳׳” ׳׳•׳¦׳׳—׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳©׳—׳§ ׳”׳™׳•׳', '׳׳©׳—׳§ ׳׳•׳׳׳¥ ׳׳”׳™׳•׳.', GameOfTheDay)}
          {gridItem('׳׳×׳’׳¨ ׳™׳•׳׳™', '׳׳×׳’׳¨ ׳—׳“׳© ׳›׳ ׳™׳•׳.', DailyChallenge)}
          {gridItem('׳׳×׳’׳¨ ׳–׳¢׳™׳¨', '׳׳×׳’׳¨ ׳§׳¦׳¨ ׳׳©׳™׳₪׳•׳¨ ׳׳”׳™׳¨.', BrainMiniChallenge)}
          {gridItem('׳׳©׳™׳׳•׳× ׳™׳•׳׳™׳•׳×', '׳”׳©׳׳ ׳׳©׳™׳׳•׳× ׳•׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳×.', BrainDailyQuests)}
          {gridItem('׳˜׳™׳₪ ׳™׳•׳׳™', '׳˜׳™׳₪ ׳§׳¦׳¨ ׳׳©׳™׳₪׳•׳¨ ׳”׳׳•׳—.', BrainTipOfTheDay)}
          {gridItem('׳¦׳™׳˜׳•׳˜ ׳™׳•׳׳™', '׳”׳©׳¨׳׳” ׳׳™׳•׳.', BrainDailyQuote)}
          {gridItem('׳׳™׳׳× ׳”׳™׳•׳', '׳”׳¨׳—׳‘ ׳׳× ׳”׳׳•׳¦׳¨ ׳”׳׳™׳׳•׳׳™.', BrainWordOfTheDay)}
          {gridItem('׳˜׳™׳₪ ׳—׳›׳', '׳˜׳™׳₪ ׳§׳¦׳¨ ׳׳›׳ ׳™׳•׳.', BrainTip)}
          {gridItem('׳×׳•׳‘׳ ׳” ׳™׳•׳׳™׳×', '׳§׳‘׳ ׳×׳•׳‘׳ ׳” ׳׳•׳—׳™׳× ׳™׳•׳׳™׳×.', BrainDailyInsight)}
        </div>
      </section>

      {/* TIMERS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳™׳™׳׳¨׳™׳</div>
          <h2 className="section-headline">׳ ׳™׳”׳•׳ ׳–׳׳ ׳׳•׳—׳™</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳–׳׳ ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳׳׳™׳§׳¡׳•׳ ׳”׳₪׳•׳§׳•׳¡ ׳•׳”׳׳ ׳•׳—׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳˜׳™׳™׳׳¨ ׳₪׳•׳§׳•׳¡', 'Pomodoro ׳׳•׳×׳׳ ׳׳׳™׳׳•׳ ׳׳•׳—׳™.', FocusTimer)}
          {gridItem('׳₪׳•׳׳•׳“׳•׳¨׳• ׳׳•׳—׳™', '25 ׳“׳§׳•׳× ׳¨׳™׳›׳•׳– + ׳׳ ׳•׳—׳”.', BrainPomodoroTimer)}
          {gridItem('׳₪׳•׳׳•׳“׳•׳¨׳•', '׳˜׳™׳™׳׳¨ ׳₪׳•׳׳•׳“׳•׳¨׳• ׳§׳׳׳¡׳™.', BrainPomodoro)}
          {gridItem('׳˜׳™׳™׳׳¨ ׳–׳¨׳™׳׳”', '׳”׳×׳—׳ ׳׳¦׳‘ ׳–׳¨׳™׳׳” ׳׳׳™׳×׳™.', BrainFlowStateTimer)}
          {gridItem('׳¡׳₪׳™׳¨׳” ׳׳׳—׳•׳¨', '׳¡׳₪׳™׳¨׳” ׳׳׳—׳•׳¨ ׳׳׳×׳’׳¨ ׳”׳‘׳.', BrainChallengeCountdown)}
          {gridItem('׳”׳₪׳¡׳§׳× ׳¢׳™׳ ׳™׳™׳', '׳×׳–׳›׳•׳¨׳•׳× ׳׳”׳₪׳¡׳§׳•׳× ׳׳׳¡׳.', BrainEyeBreak)}
        </div>
      </section>

      {/* TRACKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳§׳‘</div>
          <h2 className="section-headline">׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳”׳×׳§׳“׳׳•׳×</h2>
          <p className="section-lead">׳¨׳׳” ׳׳™׳₪׳” ׳׳×׳” ׳¢׳•׳׳“ ׳•׳׳” ׳¦׳¨׳™׳ ׳׳©׳₪׳¨.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳•׳— ׳©׳ ׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳¨׳¦׳£ ׳”׳™׳•׳׳™.', BrainStreakCalendar)}
          {gridItem('׳˜׳•׳¨׳ ׳™׳¨ ׳©׳‘׳•׳¢׳™', '׳”׳×׳׳•׳“׳“ ׳¢׳ ׳¢׳¦׳׳ ׳”׳©׳‘׳•׳¢.', BrainWeeklyTournament)}
          {gridItem('׳’׳¨׳£ ׳‘׳™׳¦׳•׳¢׳™׳', '׳¨׳׳” ׳׳× ׳”׳©׳™׳₪׳•׳¨ ׳׳׳•׳¨׳ ׳–׳׳.', BrainPerformanceChart)}
          {gridItem('׳¡׳˜׳˜׳™׳¡׳˜׳™׳§׳•׳×', '׳¡׳§׳™׳¨׳” ׳›׳׳׳™׳× ׳©׳ ׳”׳₪׳¢׳™׳׳•׳×.', BrainStatsOverview)}
          {gridItem('׳׳’׳׳•׳×', '׳”׳׳ ׳׳×׳” ׳׳©׳×׳₪׳¨ ׳׳• ׳™׳•׳¨׳“?', BrainTrendIndicator)}
          {gridItem('׳¡׳₪׳™׳¨׳× ׳ ׳×׳•׳ ׳™׳', '׳׳¡׳₪׳¨׳™׳ ׳¢׳ ׳”׳₪׳¢׳™׳׳•׳× ׳©׳׳.', BrainStatsCounter)}
          {gridItem('׳”׳©׳•׳•׳׳”', '׳”׳©׳•׳•׳” ׳‘׳™׳¦׳•׳¢׳™׳ ׳׳׳•׳¨׳ ׳–׳׳.', BrainComparison)}
          {gridItem('׳˜׳‘׳׳” ׳׳§׳•׳׳™׳×', '׳”׳©׳•׳•׳” ׳‘׳™׳¦׳•׳¢׳™׳ ׳׳•׳ ׳¢׳¦׳׳.', BrainLocalLeaderboard)}
          {gridItem('׳¦׳™׳•׳ ׳‘׳¨׳™׳׳•׳×', '׳”׳¢׳¨׳ ׳׳× ׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ׳©׳׳.', BrainBrainHealthScore)}
          {gridItem('׳¢׳•׳׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', '׳”׳׳ ׳”׳׳•׳— ׳©׳׳ ׳¢׳׳•׳¡?', BrainCognitiveLoad)}
          {gridItem('׳›׳¨׳•׳ ׳•׳˜׳™׳₪', '׳’׳׳” ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳׳.', BrainChronotype)}
          {gridItem('׳¨׳׳× ׳׳ ׳¨׳’׳™׳”', '׳‘׳“׳•׳§ ׳׳× ׳¨׳׳× ׳”׳׳ ׳¨׳’׳™׳” ׳©׳׳.', BrainEnergyLevel)}
          {gridItem('׳˜׳‘׳¢׳× ׳”׳×׳§׳“׳׳•׳×', '׳¨׳׳” ׳׳× ׳”׳”׳×׳§׳“׳׳•׳× ׳‘׳¦׳•׳¨׳” ׳•׳™׳–׳•׳׳׳™׳×.', BrainProgressRing)}
          {gridItem('׳”׳×׳¨׳׳•׳×', '׳§׳‘׳ ׳×׳–׳›׳•׳¨׳•׳× ׳—׳›׳׳•׳×.', BrainNotificationBell)}
        </div>
      </section>

      {/* GOALS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¢׳“׳™׳</div>
          <h2 className="section-headline">׳”׳’׳“׳¨ ׳•׳”׳©׳’</h2>
          <p className="section-lead">׳›׳•׳•׳ ׳׳× ׳”׳׳•׳— ׳©׳׳ ׳׳׳˜׳¨׳•׳× ׳‘׳¨׳•׳¨׳•׳× ׳•׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳”׳×׳§׳“׳׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳¢׳§׳‘ ׳™׳¢׳“׳™׳', '׳”׳’׳“׳¨ ׳•׳”׳©׳’ ׳™׳¢׳“׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳.', BrainGoalTracker)}
          {gridItem('׳’׳¨׳£ ׳”׳×׳§׳“׳׳•׳×', '׳¨׳׳” ׳׳× ׳”׳©׳™׳₪׳•׳¨ ׳׳׳•׳¨׳ ׳–׳׳.', ProgressChart)}
          {gridItem('׳§׳™׳¨ ׳”׳™׳©׳’׳™׳', '׳”׳”׳™׳©׳’׳™׳ ׳©׳¦׳‘׳¨׳×.', BrainAchievementWall)}
          {gridItem('׳₪׳×׳™׳—׳× ׳׳¡׳׳•׳׳™׳', '׳₪׳×׳— ׳™׳›׳•׳׳•׳× ׳—׳“׳©׳•׳×.', BrainPathwayUnlock)}
          {gridItem('׳×׳’׳™ ׳׳–׳•׳¨׳™׳', '׳׳™׳–׳” ׳׳–׳•׳¨׳™ ׳׳•׳— ׳₪׳¢׳™׳׳™׳.', BrainRegionBadge)}
        </div>
      </section>

      {/* ROUTINES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳•׳×</div>
          <h2 className="section-headline">׳‘׳ ׳” ׳©׳’׳¨׳” ׳׳ ׳¦׳—׳×</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳‘׳ ׳™׳™׳× ׳”׳¨׳’׳׳™׳ ׳•׳©׳׳™׳¨׳” ׳¢׳ ׳©׳’׳¨׳” ׳™׳•׳׳™׳× ׳׳•׳₪׳˜׳™׳׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳©׳¨׳©׳•׳¨ ׳”׳¨׳’׳׳™׳', '׳©׳¨׳©׳¨ ׳”׳¨׳’׳׳™׳ ׳׳©׳’׳¨׳” ׳׳—׳×.', BrainHabitStack)}
          {gridItem('׳©׳’׳¨׳× ׳‘׳•׳§׳¨', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳©׳’׳¨׳× ׳”׳‘׳•׳§׳¨ ׳”׳׳™׳“׳™׳׳׳™׳×.', BrainMorningRoutine)}
          {gridItem('׳™׳•׳׳ ׳—׳׳•׳׳•׳×', '׳×׳¢׳“ ׳—׳׳•׳׳•׳× ׳•׳×׳•׳‘׳ ׳•׳×.', BrainDreamJournal)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳”׳׳§', '׳˜׳™׳₪ ׳—׳›׳ ׳׳›׳ ׳™׳•׳.', BrainNeuroHackCard)}
          {gridItem('׳‘׳ ׳™׳™׳× ׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳', '׳‘׳ ׳” ׳•׳–׳›׳•׳¨ ׳׳× ׳”׳׳¨׳׳•׳ ׳©׳׳.', BrainMemoryPalaceBuilder)}
          {gridItem('׳׳™׳׳•׳ ׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳”', '׳§׳¨׳ ׳‘׳׳”׳™׳¨׳•׳×.', BrainSpeedReadingTrainer)}
          {gridItem('׳×׳¨׳’׳™׳ ׳—׳©׳‘׳•׳ ׳׳”׳™׳¨', '׳×׳¨׳’׳•׳ ׳—׳©׳‘׳•׳ ׳™׳•׳׳™.', BrainQuickMathDrill)}
          {gridItem('׳׳”׳™׳¨׳•׳× ׳”׳§׳׳“׳”', '׳‘׳“׳•׳§ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳”׳§׳׳“׳”.', BrainTypingSpeed)}
          {gridItem('׳׳¦׳‘ ׳¨׳™׳›׳•׳–', '׳”׳™׳›׳ ׳¡ ׳׳׳¦׳‘ ׳¢׳‘׳•׳“׳” ׳׳•׳©׳׳.', BrainFocusMode)}
          {gridItem('׳׳•׳׳׳¥ ׳׳©׳—׳§׳™׳', '׳§׳‘׳ ׳”׳׳׳¦׳•׳× ׳׳•׳×׳׳׳•׳× ׳׳™׳©׳™׳×.', BrainGameRecommender)}
        </div>
      </section>

      {/* LEARNING & MEMORY TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳™׳“׳” ׳•׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳›׳׳™׳ ׳׳׳™׳“׳” ׳׳“׳¢׳™׳×</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳׳׳™׳“׳” ׳׳•׳›׳—׳•׳× ׳׳—׳§׳¨׳™׳× ג€” ׳¦'׳׳ ׳§׳™׳ ׳’, ׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳× ׳•׳¢׳¨׳‘׳•׳‘ ׳ ׳•׳©׳׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳¦\'׳׳ ׳§׳™׳ ׳’', '׳§׳‘׳¥ ׳׳™׳“׳¢ ׳׳§׳‘׳•׳¦׳•׳× ׳§׳˜׳ ׳•׳×.', BrainChunking)}
          {gridItem('׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳×', '׳—׳–׳•׳¨ ׳‘׳₪׳¨׳§׳™ ׳–׳׳ ׳’׳“׳׳™׳.', BrainSpacedRepetition)}
          {gridItem('׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳×', '׳¢׳¨׳‘׳‘ ׳ ׳•׳©׳׳™׳ ׳׳—׳™׳–׳•׳§.', BrainInterleaving)}
        </div>
      </section>

      {/* SELF DISCOVERY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳›׳¨׳” ׳¢׳¦׳׳™׳×</div>
          <h2 className="section-headline">׳’׳׳” ׳׳× ׳¢׳¦׳׳</h2>
          <p className="section-lead">׳‘׳“׳•׳§ ׳”׳˜׳™׳•׳×, ׳¨׳’׳©׳•׳× ׳•׳×׳•׳¡׳₪׳™׳ ׳©׳׳׳₪׳™׳™׳ ׳™׳ ׳׳× ׳”׳׳•׳— ׳©׳׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', '׳׳׳“ ׳׳–׳”׳•׳× ׳”׳˜׳™׳•׳× ׳׳—׳©׳‘׳”.', BrainCognitiveBias)}
          {gridItem('׳’׳׳’׳ ׳¨׳’׳©׳•׳×', '׳—׳§׳•׳¨ ׳׳× ׳׳₪׳× ׳”׳¨׳’׳©׳•׳× ׳©׳׳.', BrainEmotionWheel)}
          {gridItem('׳—׳•׳‘ ׳©׳™׳ ׳”', '׳‘׳“׳•׳§ ׳׳ ׳”׳׳•׳— ׳©׳׳ ׳׳—׳¡׳™׳¨ ׳©׳™׳ ׳”.', BrainSleepDebt)}
          {gridItem('׳׳™׳›׳•׳× ׳©׳™׳ ׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳׳™׳›׳•׳× ׳”׳׳ ׳•׳—׳”.', BrainSleepQuality)}
          {gridItem('׳¢׳¨׳™׳׳× ׳ ׳•׳˜׳¨׳•׳₪׳™׳', '׳‘׳ ׳” ׳©׳™׳׳•׳‘ ׳×׳•׳¡׳₪׳™׳ ׳׳™׳©׳™.', BrainNootropicStack)}
        </div>
      </section>

      {/* PRODUCTIVITY SCIENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳₪׳•׳§׳•׳¡</div>
          <h2 className="section-headline">׳׳׳” ׳”׳›׳׳™׳ ׳”׳׳׳” ׳¢׳•׳‘׳“׳™׳</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳•׳ ׳•׳™׳¨׳•׳׳•׳’׳™ ׳׳ ׳™׳”׳•׳ ׳–׳׳ ׳׳₪׳§׳˜׳™׳‘׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>ג±ן¸</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳₪׳§׳˜ ׳–׳™׳™׳’׳¨׳ ׳™׳§</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳׳©׳™׳׳•׳× ׳©׳׳ ׳”׳•׳©׳׳׳• ׳ ׳©׳׳¨׳•׳× ׳‘׳–׳™׳›׳¨׳•׳ ׳•׳×׳•׳₪׳¡׳•׳× ׳׳©׳׳‘׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳. ׳›׳×׳™׳‘׳× ׳¨׳©׳™׳׳× ׳׳©׳™׳׳•׳×
                ׳•׳¡׳’׳™׳¨׳×׳ ׳׳©׳—׳¨׳¨׳× ׳׳× ׳”׳׳•׳— ׳•׳׳׳₪׳©׳¨׳× ׳¨׳™׳›׳•׳– ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳‘׳׳©׳™׳׳” ׳”׳ ׳•׳›׳—׳™׳×.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ…</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳˜׳›׳ ׳™׳§׳× Pomodoro</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                25 ׳“׳§׳•׳× ׳¨׳™׳›׳•׳– + 5 ׳“׳§׳•׳× ׳׳ ׳•׳—׳” ׳׳×׳׳™׳׳•׳× ׳׳¦׳™׳§׳׳•׳¡ ׳”׳§׳¦׳¨ ׳©׳ ׳”׳§׳©׳‘. ׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳”׳×׳׳§׳“
                ׳©׳¢׳•׳× ׳¨׳‘׳•׳× ג€” ׳”׳₪׳¡׳§׳•׳× ׳§׳¦׳¨׳•׳× ׳׳©׳׳¨׳•׳× ׳׳× ׳”׳׳ ׳¨׳’׳™׳” ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ“</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳₪׳§׳˜ ׳”׳׳¢׳§׳‘</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳₪׳©׳•׳˜ ׳׳“׳™׳“׳× ׳”׳×׳§׳“׳׳•׳× ׳׳’׳‘׳™׳¨׳” ׳‘׳™׳¦׳•׳¢׳™׳ ׳‘-30%. ׳›׳©׳׳×׳” ׳¨׳•׳׳” ׳׳× ׳”׳ ׳×׳•׳ ׳™׳ ׳©׳׳,
                ׳”׳׳•׳— ׳׳•׳₪׳¢׳ ׳׳׳¦׳‘ "׳׳©׳—׳§" ׳•׳׳—׳₪׳© ׳©׳™׳₪׳•׳¨ ׳׳×׳׳™׳“.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ§©</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳¦'׳׳ ׳§׳™׳ ׳’ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳׳•׳’׳‘׳ ׳-4+/-1 ׳₪׳¨׳™׳˜׳™׳. ׳§׳™׳‘׳•׳¥ ׳׳™׳“׳¢ ׳׳™׳—׳™׳“׳•׳× ׳’׳“׳•׳׳•׳× ׳™׳•׳×׳¨ (chunks)
                ׳׳׳₪׳©׳¨ ׳׳׳—׳¡׳ ׳™׳•׳×׳¨ ׳׳™׳“׳¢ ׳•׳׳©׳׳•׳£ ׳׳•׳×׳• ׳‘׳׳”׳™׳¨׳•׳×.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ”„</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳—׳–׳¨׳” ׳‘׳₪׳¨׳§׳™ ׳–׳׳ ׳’׳“׳׳™׳ (spaced repetition) ׳™׳¢׳™׳׳” ׳₪׳™ 2-3 ׳׳—׳–׳¨׳” ׳¨׳¦׳•׳₪׳”.
                ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳–׳׳ "׳׳¢׳›׳" ׳›׳“׳™ ׳׳”׳¢׳‘׳™׳¨ ׳׳™׳“׳¢ ׳׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ”€</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳¢׳¨׳‘׳•׳‘ ׳ ׳•׳©׳׳™׳ (interleaving) ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨׳™׳ ׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳”׳©׳•׳ ׳™׳.
                ׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳× ׳׳©׳₪׳¨׳× ׳”׳¢׳‘׳¨׳” ׳•׳–׳™׳›׳¨׳•׳ ׳™׳•׳×׳¨ ׳׳׳׳™׳“׳” ׳—׳¡׳•׳׳”.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳¦׳‘ ׳–׳¨׳™׳׳”</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳›׳©׳”׳׳×׳’׳¨ ׳×׳•׳׳ ׳׳× ׳”׳™׳›׳•׳׳× ג€” ׳”-PFC ׳׳•׳©׳‘׳× ׳—׳׳§׳™׳×, ׳׳™׳ ׳׳•׳“׳¢׳•׳× ׳׳–׳׳,
                ׳•׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳‘׳©׳™׳׳. ׳–׳”׳• ׳׳¦׳‘ ׳”׳¨׳™׳›׳•׳– ׳”׳›׳™ ׳—׳–׳§.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTIVITY MATRIX */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳˜׳¨׳™׳¦׳× ׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳¥ ׳׳× ׳”׳™׳•׳ ׳¢׳ ׳׳™׳–׳•׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳₪׳¢׳ ׳׳₪׳™ ׳׳—׳–׳•׳¨׳™ ׳”׳׳ ׳¨׳’׳™׳” ׳”׳׳•׳—׳™׳× ׳©׳׳ ג€” ׳׳ ׳ ׳’׳“׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {toolsSection1.map((slot) => (
              <div key={slot.time} className="card hover-lift" style={{ padding: 20, borderRadius: 16, borderRight: `4px solid ${slot.color}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: slot.color, marginBottom: 8 }}>{slot.time}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{slot.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{slot.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOL COMPARISON */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳©׳•׳•׳׳× ׳›׳׳™׳</div>
          <h2 className="section-headline">׳׳™׳–׳” ׳›׳׳™ ׳׳×׳׳™׳ ׳׳?</h2>
          <p className="section-lead">׳‘׳—׳¨ ׳׳× ׳”׳›׳׳™ ׳”׳ ׳›׳•׳ ׳׳₪׳™ ׳”׳׳¦׳‘ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection2.map((item) => (
              <div key={item.situation} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>׳׳¦׳‘: {item.situation}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY HACKS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳׳§׳™׳ ׳™׳•׳׳™׳™׳</div>
          <h2 className="section-headline">׳˜׳¨׳™׳§׳™׳ ׳©׳—׳•׳¡׳›׳™׳ ׳–׳׳ ׳•׳׳•׳—</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳׳™׳•׳ ׳™׳•׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {toolsSection3.map((item) => (
            <div key={item.hack} className="card hover-lift" style={{ display: 'flex', gap: 16, padding: 18, borderRadius: 12, marginBottom: 12, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', marginTop: 8 }}></div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{item.hack}</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GLOSSARY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳׳•׳ ׳—׳™׳</div>
          <h2 className="section-headline">׳׳•׳ ׳—׳™ ׳׳•׳— ׳©׳›׳“׳׳™ ׳׳”׳›׳™׳¨</h2>
          <p className="section-lead">׳׳™׳׳•׳ ׳§׳¦׳¨ ׳©׳ ׳”׳׳•׳©׳’׳™׳ ׳”׳—׳©׳•׳‘׳™׳ ׳‘׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {toolsSection4.map((item) => (
            <div key={item.term} className="card hover-lift" style={{ padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>{item.term}</h4>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.def}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOCUS TECHNIQUES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳™׳§׳•׳× ׳¨׳™׳›׳•׳–</div>
          <h2 className="section-headline">׳”׳×׳¢׳׳§ ׳׳׳ ׳”׳₪׳¨׳¢׳•׳×</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳׳•׳›׳—׳•׳× ׳׳¨׳™׳›׳•׳– ׳¢׳׳•׳§ ׳•׳׳¨׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection5.map((item) => (
              <div key={item.title} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DECISION FRAMEWORKS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¡׳’׳¨׳•׳× ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×</div>
          <h2 className="section-headline">׳×׳—׳©׳•׳‘ ׳ ׳›׳•׳ ג€” ׳”׳—׳׳˜ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳׳•׳›׳—׳•׳× ׳׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳׳™׳˜׳‘׳™׳•׳× ׳¢׳ ׳₪׳—׳•׳× ׳”׳˜׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection6.map((f) => (
              <div key={f.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{f.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{f.desc}</p>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>׳׳×׳׳™׳ ׳: {f.use}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTE TAKING SYSTEMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳˜׳•׳× ׳¨׳™׳©׳•׳</div>
          <h2 className="section-headline">׳›׳×׳•׳‘ ׳›׳“׳™ ׳׳–׳›׳•׳¨</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳¨׳™׳©׳•׳ ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳©׳׳©׳₪׳¨׳•׳× ׳”׳‘׳ ׳” ׳•׳©׳׳™׳¨׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection7.map((n) => (
              <div key={n.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{n.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{n.desc}</p>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>׳”׳›׳™ ׳˜׳•׳‘ ׳: {n.best}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL MINIMALISM */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(107,114,128,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳™׳׳׳™׳–׳ ׳“׳™׳’׳™׳˜׳׳™</div>
          <h2 className="section-headline">׳₪׳—׳•׳× ׳¨׳¢׳© ג€” ׳™׳•׳×׳¨ ׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳©׳׳ ׳’׳•׳ ׳‘׳•׳× ׳§׳©׳‘. ׳”׳ ׳” ׳׳™׳ ׳׳§׳—׳× ׳׳•׳×׳• ׳‘׳—׳–׳¨׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection8.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>{item.rule}</h3>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 12, background: item.impact === '׳’׳‘׳•׳”' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)', color: item.impact === '׳’׳‘׳•׳”' ? '#ef4444' : '#f59e0b', fontWeight: 600 }}>{item.impact}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSPACE SETUP */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳‘׳™׳‘׳× ׳¢׳‘׳•׳“׳”</div>
          <h2 className="section-headline">׳¢׳™׳¦׳•׳‘ ׳”׳׳¨׳—׳‘ ׳”׳׳•׳—׳™ ׳©׳׳</h2>
          <p className="section-lead">׳”׳¡׳‘׳™׳‘׳” ׳”׳₪׳™׳–׳™׳× ׳׳©׳₪׳™׳¢׳” ׳™׳•׳×׳¨ ׳¢׳ ׳”׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳× ׳׳׳©׳¨ ׳”׳›׳™׳©׳•׳¨׳™׳ ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection9.map((w) => (
              <div key={w.item} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{w.item}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{w.tip}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>׳׳׳”: {w.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK RECOMMENDATIONS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳₪׳¨׳™׳ ׳׳•׳׳׳¦׳™׳</div>
          <h2 className="section-headline">׳§׳¨׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘ ׳˜׳•׳‘ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">6 ׳¡׳₪׳¨׳™׳ ׳©׳™׳©׳ ׳• ׳׳× ׳”׳“׳¨׳ ׳©׳‘׳” ׳׳×׳” ׳׳‘׳™׳ ׳׳× ׳”׳׳•׳— ׳•׳”׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳× ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection10.map((book) => (
              <div key={book.title} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>{book.title}</h3>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 12, background: 'rgba(139,92,246,0.15)', color: '#8b5cf6', fontWeight: 600 }}>{book.topic}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>גן¸ {book.author}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{book.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP STACK */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳¨׳™׳׳× ׳׳₪׳׳™׳§׳¦׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳›׳׳™׳ ׳”׳“׳™׳’׳™׳˜׳׳™׳™׳ ׳©׳׳ ׳™ ׳׳©׳×׳׳© ׳‘׳”׳</h2>
          <p className="section-lead">׳¢׳¨׳™׳׳× ׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳׳™׳ ׳™׳׳׳™׳× ׳©׳׳›׳¡׳” ׳׳× ׳›׳ ׳”׳¦׳¨׳›׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection11.map((s) => (
              <div key={s.cat} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{s.cat}</h3>
                <div style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{s.apps}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNICATION & MEETINGS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳§׳©׳•׳¨׳× ׳•׳™׳©׳™׳‘׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳×׳§׳©׳•׳¨׳× ׳‘׳¨׳•׳¨׳”</h2>
          <p className="section-lead">׳›׳׳׳™ ׳׳•׳—׳™׳™׳ ׳׳×׳§׳©׳•׳¨׳× ׳׳₪׳§׳˜׳™׳‘׳™׳× ׳•׳׳™׳©׳™׳‘׳•׳× ׳©׳׳›׳‘׳“׳•׳× ׳§׳©׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection12.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMAIL MANAGEMENT */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳™׳”׳•׳ ׳׳™׳™׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳׳׳•׳¨ ׳׳”׳™׳•׳× ׳×׳™׳‘׳× ׳“׳•׳׳¨</h2>
          <p className="section-lead">Inbox Zero ׳”׳•׳ ׳׳ ׳׳™׳×׳•׳¡ ג€” ׳–׳• ׳׳¡׳˜׳¨׳˜׳’׳™׳” ׳׳•׳—׳™׳×. ׳”׳ ׳” ׳׳™׳ ׳׳¢׳©׳•׳× ׳׳× ׳–׳”.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {toolsSection13.map((item) => (
            <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>{item.step}</h4>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>{item.desc}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>נ§  {item.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CREATIVITY TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳ ׳׳™׳¦׳™׳¨׳×׳™׳•׳×</div>
          <h2 className="section-headline">׳©׳—׳¨׳¨ ׳׳× ׳”׳׳•׳— ׳”׳™׳•׳¦׳¨</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳•׳›׳—׳•׳× ׳׳™׳¦׳™׳¨׳×׳™׳•׳× ׳׳•׳‘׳™׳׳” ג€” ׳׳ ׳¨׳§ "׳—׳›׳” ׳׳¨׳¢׳™׳•׳".</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection14.map((item) => (
              <div key={item.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MANAGEMENT */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳™׳”׳•׳ ׳₪׳¨׳•׳™׳§׳˜׳™׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳×׳›׳ ׳ ׳‘׳׳™ ׳׳—׳¥ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳׳ ׳™׳”׳•׳ ׳₪׳¨׳•׳™׳§׳˜׳™׳ ׳©׳׳›׳‘׳“׳•׳× ׳׳× ׳׳’׳‘׳׳•׳× ׳”׳¢׳•׳׳“ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳©׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection15.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED READING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳”</div>
          <h2 className="section-headline">׳§׳¨׳ ׳™׳•׳×׳¨ ג€” ׳”׳‘׳ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳” ׳™׳•׳×׳¨ ׳׳‘׳׳™ ׳׳׳‘׳“ ׳”׳‘׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection16.map((item) => (
              <div key={item.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <div style={{ fontSize: 12, padding: '4px 10px', borderRadius: 12, background: 'rgba(34,197,94,0.15)', color: '#22c55e', display: 'inline-block', fontWeight: 600 }}>{item.gain}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEGOTIATION TACTICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳§׳˜׳™׳§׳•׳× ׳׳©׳ ׳•׳׳×׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳©׳ ׳•׳׳×׳</h2>
          <p className="section-lead">׳”׳‘׳ ׳× ׳”׳׳•׳— ׳©׳ ׳”׳¦׳“ ׳”׳©׳ ׳™ ג€” ׳•׳©׳׳ ג€” ׳׳©׳ ׳” ׳׳× ׳”׳×׳•׳¦׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection17.map((item) => (
              <div key={item.tactic} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tactic}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING BETTER */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳×׳™׳‘׳” ׳˜׳•׳‘׳” ׳™׳•׳×׳¨</div>
          <h2 className="section-headline">׳›׳×׳•׳‘ ׳›׳“׳™ ׳©׳׳•׳— ׳׳—׳¨ ׳™׳‘׳™׳</h2>
          <p className="section-lead">׳›׳׳׳™ ׳׳•׳—׳™׳™׳ ׳׳›׳×׳™׳‘׳” ׳‘׳¨׳•׳¨׳” ׳©׳׳•׳¢׳‘׳¨׳× ג€” ׳׳ ׳¨׳§ ׳ ׳§׳¨׳׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection18.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL DECISIONS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳—׳׳˜׳•׳× ׳›׳¡׳₪׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳‘׳ ׳•׳™ ׳׳›׳¡׳£</h2>
          <p className="section-lead">׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳©׳׳•׳‘׳™׳׳•׳× ׳׳”׳—׳׳˜׳•׳× ׳›׳¡׳₪׳™׳•׳× ׳¨׳¢׳•׳× ג€” ׳•׳׳™׳ ׳׳”׳×׳’׳‘׳¨ ׳¢׳׳™׳”׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection19.map((item) => (
              <div key={item.bias} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.bias}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SPEAKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳ ׳”׳§׳”׳</h2>
          <p className="section-lead">׳”׳˜׳™׳₪׳•׳ ׳‘׳׳•׳— ׳©׳׳ ׳›׳“׳™ ׳׳”׳×׳’׳‘׳¨ ׳¢׳ ׳₪׳—׳“ ׳§׳”׳ ׳•׳׳“׳‘׳¨ ׳‘׳‘׳™׳˜׳—׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection20.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING HOW TO LEARN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳׳™׳“׳” ׳›׳™׳¦׳“ ׳׳׳׳•׳“</div>
          <h2 className="section-headline">Meta-Learning ג€” ׳׳׳“ ׳׳× ׳”׳׳•׳— ׳©׳׳</h2>
          <p className="section-lead">׳׳™׳ ׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳™׳“׳¢? ׳”׳ ׳” ׳˜׳›׳ ׳™׳§׳•׳× ׳׳•׳›׳—׳•׳× ׳׳׳׳™׳“׳” ׳׳₪׳§׳˜׳™׳‘׳™׳× ׳‘׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection21.map((item) => (
              <div key={item.technique} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.technique}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECOND BRAIN / ZETTELKASTEN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳©׳ ׳™</div>
          <h2 className="section-headline">Zettelkasten ג€” ׳׳•׳— ׳—׳•׳¥-׳’׳•׳₪׳™</h2>
          <p className="section-lead">׳‘׳ ׳” ׳׳¢׳¨׳›׳× ׳—׳©׳™׳‘׳” ׳—׳™׳¦׳•׳ ׳™׳×. ׳”׳׳•׳— ׳ ׳•׳¢׳“ ׳׳™׳¦׳•׳¨ ׳¨׳¢׳™׳•׳ ׳•׳× ג€” ׳׳ ׳׳׳—׳¡׳ ׳׳•׳×׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection22.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIME PERCEPTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳₪׳™׳¡׳× ׳–׳׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳׳•׳“׳“ ׳–׳׳ ג€” ׳”׳•׳ ׳—׳•׳•׳” ׳׳•׳×׳•</h2>
          <p className="section-lead">׳׳׳” ׳”׳–׳׳ ׳¢׳•׳‘׳¨ ׳׳”׳¨ ׳›׳©׳׳×׳” ׳ ׳”׳ ׳” ׳•׳׳׳˜ ׳›׳©׳׳×׳” ׳¡׳•׳‘׳? ׳•׳”׳׳ ׳׳₪׳©׳¨ ׳׳©׳׳•׳˜ ׳‘׳–׳”?</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection23.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INFORMATION DIET */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳˜׳× ׳׳™׳“׳¢</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳–׳§׳•׳§ ׳׳“׳™׳׳˜׳× ׳׳™׳“׳¢</h2>
          <p className="section-lead">׳¢׳•׳“׳£ ׳׳™׳“׳¢ = ׳¢׳™׳™׳₪׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×. ׳”׳ ׳” ׳׳™׳ ׳׳¦׳¨׳•׳ ׳׳™׳“׳¢ ׳‘׳—׳•׳›׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection24.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HABIT BUILDING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳‘׳ ׳™׳™׳× ׳”׳¨׳’׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳”׳¨׳’׳׳™׳ ג€” ׳×׳ ׳׳• ׳׳× ׳”׳ ׳›׳•׳ ׳™׳</h2>
          <p className="section-lead">׳”׳¨׳’׳׳™׳ ׳׳ ׳ ׳•׳¦׳¨׳™׳ ׳‘׳›׳•׳— ׳¨׳¦׳•׳. ׳”׳ ׳ ׳•׳¦׳¨׳™׳ ׳¢"׳™ ׳¢׳™׳¦׳•׳‘ ׳”׳¡׳‘׳™׳‘׳” ׳•׳”׳׳•׳—. ׳”׳ ׳” ׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection25.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DECISION MAKING TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳™ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳˜׳•׳‘ ׳‘׳‘׳—׳™׳¨׳•׳× ג€” ׳¢׳–׳¨׳• ׳׳•</h2>
          <p className="section-lead">׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳׳§׳׳§׳׳•׳× ׳”׳—׳׳˜׳•׳×. ׳”׳ ׳” ׳›׳׳™׳ ׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳˜׳•׳‘׳•׳× ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection26.map((item) => (
              <div key={item.tool} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM SOLVING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳‘׳¢׳™׳•׳× ג€” ׳׳ ׳™׳•׳“׳¢׳™׳ ׳׳™׳ ׳׳’׳©׳×</h2>
          <p className="section-lead">׳׳¡׳’׳¨׳•׳× ׳—׳©׳™׳‘׳” ׳׳•׳›׳—׳•׳× ׳׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× ׳׳•׳¨׳›׳‘׳•׳× ׳‘׳“׳¨׳ ׳©׳׳›׳‘׳“׳× ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection27.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM DYNAMICS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳‘׳•׳“׳× ׳¦׳•׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¢׳•׳‘׳“ ׳׳‘׳“. ׳”׳ ׳” ׳׳™׳ ׳׳”׳₪׳¢׳™׳ ׳׳× ׳”׳׳•׳— ׳”׳§׳‘׳•׳¦׳×׳™ ׳‘׳¦׳•׳¨׳” ׳׳™׳˜׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection28.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM SOLVING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳‘׳¢׳™׳•׳× ג€” ׳׳ ׳™׳•׳“׳¢׳™׳ ׳׳™׳ ׳׳’׳©׳×</h2>
          <p className="section-lead">׳׳¡׳’׳¨׳•׳× ׳—׳©׳™׳‘׳” ׳׳•׳›׳—׳•׳× ׳׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× ׳׳•׳¨׳›׳‘׳•׳× ׳‘׳“׳¨׳ ׳©׳׳›׳‘׳“׳× ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection29.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM DYNAMICS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳‘׳•׳“׳× ׳¦׳•׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¢׳•׳‘׳“ ׳׳‘׳“. ׳”׳ ׳” ׳׳™׳ ׳׳”׳₪׳¢׳™׳ ׳׳× ׳”׳׳•׳— ׳”׳§׳‘׳•׳¦׳×׳™ ׳‘׳¦׳•׳¨׳” ׳׳™׳˜׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection30.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRESS RESILIENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳•׳¡׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳™׳ ׳׳”׳×׳׳•׳“׳“ ׳¢׳ ׳׳—׳¥ ׳‘׳׳™ ׳׳©׳‘׳•׳¨ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳“׳¢׳™׳•׳× ׳׳”׳₪׳—׳×׳× ׳”׳©׳₪׳¢׳× ׳”׳׳—׳¥ ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection31.map((item) => (
              <div key={item.tool} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIVITY BOOST */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳™׳“׳•׳“ ׳™׳¦׳™׳¨׳×׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳™׳¦׳™׳¨׳×׳™</h2>
          <p className="section-lead">׳™׳¦׳™׳¨׳×׳™׳•׳× ׳”׳™׳ ׳׳ ׳›׳™׳©׳¨׳•׳ ג€” ׳”׳™׳ ׳׳¦׳‘ ׳׳•׳—׳™ ׳©׳ ׳™׳×׳ ׳׳׳™׳׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection32.map((item) => (
              <div key={item.hack} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.hack}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL TOOLS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳ ׳“׳™׳’׳™׳˜׳׳™׳™׳</div>
          <h2 className="section-headline">׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳©׳׳›׳‘׳“׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳•׳›׳׳™׳ ׳©׳¢׳•׳–׳¨׳™׳ ׳׳—׳©׳•׳‘, ׳׳׳׳•׳“ ׳•׳׳¢׳‘׳•׳“ ׳‘׳¦׳•׳¨׳” ׳—׳›׳׳” ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection33.map((item) => (
              <div key={item.tool} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EFFECTIVE READING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳¨׳™׳׳” ׳׳₪׳§׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳§׳•׳¨׳ ג€” ׳”׳•׳ ׳׳₪׳¢׳ ׳—</h2>
          <p className="section-lead">׳׳™׳ ׳׳§׳¨׳•׳ ׳›׳ ׳©׳”׳׳•׳— ׳™׳©׳׳•׳¨, ׳™׳‘׳™׳ ׳•׳™׳©׳×׳׳© ׳‘׳׳™׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection34.map((item) => (
              <div key={item.technique} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.technique}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING FOR THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳×׳™׳‘׳” ׳›׳—׳©׳™׳‘׳”</div>
          <h2 className="section-headline">׳›׳×׳•׳‘ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳—׳•׳©׳‘ ׳‘׳§׳•׳₪׳¡׳ ג€” ׳”׳•׳ ׳—׳•׳©׳‘ ׳¢׳ ׳”׳ ׳™׳™׳¨. ׳›׳×׳™׳‘׳” = ׳—׳©׳™׳‘׳” ׳׳•׳’׳“׳¨׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection35.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY TECHNIQUES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳™׳§׳•׳× ׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳–׳›׳•׳¨ ׳”׳›׳</h2>
          <p className="section-lead">׳”׳–׳™׳›׳¨׳•׳ ׳׳ ׳§׳‘׳•׳¢ ג€” ׳”׳•׳ ׳׳™׳•׳׳ ׳•׳× ׳©׳ ׳™׳×׳ ׳× ׳׳׳™׳׳•׳. ׳”׳ ׳” ׳”׳˜׳›׳ ׳™׳§׳•׳× ׳”׳›׳™ ׳׳₪׳§׳˜׳™׳‘׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection36.map((item) => (
              <div key={item.tech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DECISION JOURNALING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳™׳•׳׳ ׳”׳—׳׳˜׳•׳×</div>
          <h2 className="section-headline">׳×׳¢׳“ ׳›׳“׳™ ׳׳©׳₪׳¨</h2>
          <p className="section-lead">׳¨׳•׳‘ ׳”׳—׳׳˜׳•׳×׳™׳ ׳• ׳ ׳¢׳©׳•׳× ׳‘׳׳™ ׳׳—׳©׳‘׳” ג€” ׳•׳ ׳©׳›׳—׳•׳×. ׳™׳•׳׳ ׳”׳—׳׳˜׳•׳× ׳׳©׳ ׳” ׳׳× ׳–׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection37.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP WORK */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳‘׳•׳“׳” ׳¢׳׳•׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳¢׳•׳׳§ ג€” ׳׳ ׳¨׳•׳—׳‘</h2>
          <p className="section-lead">Cal Newport Deep Work. ׳׳™׳ ׳׳™׳¦׳•׳¨ ׳¢׳•׳׳§ ׳‘׳™׳•׳ ׳©׳׳׳ ׳‘׳”׳₪׳¨׳¢׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection38.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSPACE FOR BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳‘׳™׳‘׳× ׳¢׳‘׳•׳“׳”</div>
          <h2 className="section-headline">׳”׳¡׳‘׳™׳‘׳” ׳©׳׳›׳‘׳“׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¢׳•׳‘׳“ ׳‘׳•׳•׳׳§׳•׳. ׳¡׳‘׳™׳‘׳× ׳”׳¢׳‘׳•׳“׳” ׳׳©׳₪׳™׳¢׳” ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection39.map((item) => (
              <div key={item.rule} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rule}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMALISM FOR BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳™׳׳׳™׳–׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳₪׳—׳•׳× = ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳׳™׳ ׳™׳׳׳™׳–׳ ׳׳ ׳¨׳§ ׳׳¡׳×׳˜׳™ ג€” ׳”׳•׳ ׳›׳׳™ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. ׳₪׳—׳•׳× ׳”׳—׳׳˜׳•׳× = ׳™׳•׳×׳¨ ׳§׳©׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection40.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTAL MODELS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳</div>
          <h2 className="section-headline">׳¢׳“׳©׳•׳× ׳׳—׳©׳™׳‘׳”</h2>
          <p className="section-lead">׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳ ׳”׳ ׳›׳׳™ ׳—׳©׳™׳‘׳” ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳׳•׳— ׳׳¢׳‘׳“ ׳׳•׳¨׳›׳‘׳•׳× ׳‘׳¦׳•׳¨׳” ׳₪׳©׳•׳˜׳” ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection41.map((item) => (
              <div key={item.model} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.model}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳׳¡׳˜׳¨׳˜׳’׳™׳×</div>
          <h2 className="section-headline">׳׳¨׳׳•׳× ׳׳× ׳”׳׳©׳—׳§ ׳›׳•׳׳•</h2>
          <p className="section-lead">׳—׳©׳™׳‘׳” ׳׳¡׳˜׳¨׳˜׳’׳™׳× ׳”׳™׳ ׳”׳™׳›׳•׳׳× ׳׳—׳©׳•׳‘ ׳׳¢׳‘׳¨ ׳׳׳” ׳©׳׳•׳ ׳”׳¢׳™׳ ׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection42.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* AI BRAIN COACH */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳׳׳ ׳׳•׳—׳™ AI</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳ + ׳‘׳™׳ ׳” ׳׳׳׳›׳•׳×׳™׳×</h2>
          <p className="section-lead">׳׳™׳ AI ׳™׳›׳•׳׳” ׳׳©׳׳© ׳›׳׳׳׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳™׳©׳™ ג€” ׳•׳׳” ׳׳©׳׳•׳¨ ׳׳׳ ׳” ׳‘׳׳¨׳—׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection43.map((item) => (
              <div key={item.use} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.use}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE ASSESSMENT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳¢׳¨׳›׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳‘׳“׳•׳§ ׳׳× ׳”׳׳•׳— ג€” ׳׳“׳¢׳™׳×</h2>
          <p className="section-lead">׳׳‘׳—׳ ׳™׳ ׳•׳©׳§׳׳•׳׳™׳ ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳”׳¢׳¨׳™׳ ׳׳× ׳׳¦׳‘ ׳”׳׳•׳— ׳‘׳׳•׳₪׳ ׳׳•׳‘׳™׳™׳§׳˜׳™׳‘׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection44.map((item) => (
              <div key={item.test} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.test}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN JOURNAL */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳™׳•׳׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳›׳×׳•׳‘ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳™׳•׳׳ ׳׳•׳—׳™ ׳׳ ׳¨׳§ ׳׳×׳¢׳“ ג€” ׳”׳•׳ ׳›׳׳™ ׳—׳©׳™׳‘׳”. ׳”׳ ׳” ׳׳™׳ ׳׳‘׳ ׳•׳× ׳׳—׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection45.map((item) => (
              <div key={item.entry} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.entry}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING PLANNER */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳×׳›׳ ׳ ׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳×׳›׳ ׳ ׳›׳“׳™ ׳׳–׳›׳•׳¨</h2>
          <p className="section-lead">׳׳×׳›׳ ׳ ׳׳׳™׳“׳” ׳׳‘׳•׳¡׳¡ ׳׳—׳§׳¨ ג€” ׳׳ ׳¨׳©׳™׳׳× ׳׳©׳™׳׳•׳×, ׳׳׳ ׳׳¢׳¨׳›׳× ׳—׳›׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection46.map((item) => (
              <div key={item.plan} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.plan}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTAL MATH TOOLS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳ ׳׳—׳©׳‘׳•׳ ׳׳ ׳˜׳׳™</div>
          <h2 className="section-headline">׳—׳©׳‘ ׳׳”׳¨ ג€” ׳‘׳׳™ ׳׳—׳©׳‘׳•׳</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳—׳©׳‘׳•׳ ׳׳ ׳˜׳׳™ ׳©׳׳—׳–׳§׳•׳× ׳׳× ׳”-working memory ׳•׳”׳‘׳™׳˜׳—׳•׳ ׳”׳׳¡׳₪׳¨׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection47.map((item) => (
              <div key={item.trick} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.trick}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING SYSTEMS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳•׳× ׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳׳׳“ ׳׳™׳ ׳׳׳׳•׳“</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳‘׳ ׳¢׳ ׳׳“׳¨׳™׳. ׳”׳ ׳” ׳׳¢׳¨׳›׳•׳× ׳׳•׳›׳—׳•׳× ׳©׳׳ ׳¦׳׳•׳× ׳׳× ׳”׳׳•׳₪׳ ׳©׳‘׳• ׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳™׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection48.map((item) => (
              <div key={item.sys} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.sys}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTE-TAKING SYSTEMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳•׳× ׳¨׳™׳©׳•׳</div>
          <h2 className="section-headline">׳¨׳©׳•׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳§׳™׳—׳× ׳”׳¢׳¨׳•׳× ׳”׳™׳ ׳׳ ׳×׳™׳¢׳•׳“ ג€” ׳–׳” ׳—׳©׳™׳‘׳”. ׳”׳ ׳” ׳׳¢׳¨׳›׳•׳× ׳©׳׳ ׳¦׳׳•׳× ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection49.map((item) => (
              <div key={item.sys} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.sys}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNICATION SKILLS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳™׳©׳•׳¨׳™ ׳×׳§׳©׳•׳¨׳×</div>
          <h2 className="section-headline">׳“׳‘׳¨ ׳›׳ ׳©׳”׳׳•׳— ׳™׳§׳©׳™׳‘</h2>
          <p className="section-lead">׳×׳§׳©׳•׳¨׳× ׳׳₪׳§׳˜׳™׳‘׳™׳× ׳”׳™׳ ׳׳ ׳¨׳§ ׳׳™׳׳™׳ ג€” ׳–׳” ׳”׳‘׳ ׳× ׳׳•׳— ׳”׳׳“׳ ׳׳•׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection50.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEGOTIATION & PERSUASION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳§׳•׳— ׳•׳©׳›׳ ׳•׳¢</div>
          <h2 className="section-headline">׳”׳‘׳ ׳׳× ׳”׳׳•׳— ׳©׳ ׳”׳¦׳“ ׳”׳©׳ ׳™</h2>
          <p className="section-lead">׳׳™׳§׳•׳— ׳”׳•׳ ׳׳ ׳׳׳—׳׳” ג€” ׳–׳” ׳׳©׳—׳§ ׳©׳™׳×׳•׳₪׳™. ׳”׳ ׳” ׳׳™׳ ׳”׳׳•׳— ׳׳—׳׳™׳˜ ׳׳”׳¡׳›׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection51.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HABIT BUILDING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳‘׳ ׳™׳™׳× ׳”׳¨׳’׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳”׳¨׳’׳׳™׳ ג€” ׳×׳ ׳׳• ׳׳× ׳”׳ ׳›׳•׳ ׳™׳</h2>
          <p className="section-lead">40% ׳׳”׳׳¢׳©׳™׳ ׳”׳™׳•׳׳™׳•׳׳™׳™׳ ׳©׳׳ ׳• ׳”׳ ׳”׳¨׳’׳׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳™׳. ׳”׳ ׳” ׳׳™׳ ׳׳‘׳ ׳•׳× ׳—׳›׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection52.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOAL SETTING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳‘׳™׳¢׳× ׳׳˜׳¨׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳˜׳¨׳•׳× ג€” ׳׳ ׳™׳•׳“׳¢׳™׳ ׳׳™׳ ׳׳§׳‘׳•׳¢</h2>
          <p className="section-lead">׳׳˜׳¨׳•׳× ׳׳ ׳׳•׳’׳“׳¨׳•׳× = ׳”׳׳•׳— ׳׳ ׳׳‘׳™׳ ׳׳” ׳׳¢׳©׳•׳×. ׳”׳ ׳” ׳׳™׳ ׳׳×׳× ׳׳• directions ׳‘׳¨׳•׳¨׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection53.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE ERGONOMICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¨׳’׳•׳ ׳•׳׳™׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳¡׳“׳¨ ׳׳× ׳”׳¡׳‘׳™׳‘׳” ׳›׳ ׳©׳”׳׳•׳— ׳™׳¢׳‘׳•׳“ ׳‘׳׳™׳˜׳‘׳•</h2>
          <p className="section-lead">׳”׳¡׳‘׳™׳‘׳” ׳”׳₪׳™׳–׳™׳× ׳׳©׳₪׳™׳¢׳” ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”. ׳¢׳™׳¦׳•׳‘ ׳ ׳›׳•׳ = ׳׳•׳— ׳—׳–׳§ ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection54.map((item) => (
              <div key={item.tool} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN APPS DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳׳•׳—</div>
          <h2 className="section-headline">׳›׳׳™׳ ׳“׳™׳’׳™׳˜׳׳™׳™׳ ׳©׳׳©׳ ׳™׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳–׳” ׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳‘׳׳׳× ׳¢׳•׳‘׳“׳•׳×? ׳•׳׳™׳–׳” ׳₪׳©׳•׳˜ ׳׳‘׳–׳‘׳–׳•׳× ׳–׳׳?</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection55.map((item) => (
              <div key={item.app} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.app}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THINKING FRAMEWORKS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¡׳’׳¨׳•׳× ׳—׳©׳™׳‘׳”</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳ ׳›׳•׳ ג€” ׳׳ ׳¨׳§ ׳׳”׳¨</h2>
          <p className="section-lead">׳׳¡׳’׳¨׳•׳× ׳—׳©׳™׳‘׳” ׳”׳ "׳׳׳’׳•׳¨׳™׳×׳׳™׳" ׳׳׳•׳—. ׳”׳ ׳׳•׳ ׳¢׳•׳× ׳˜׳¢׳•׳™׳•׳× ׳•׳׳׳™׳¦׳•׳× ׳”׳—׳׳˜׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection56.map((item) => (
              <div key={item.frame} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.frame}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INFORMATION DIET */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳˜׳× ׳׳™׳“׳¢</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳•׳¨׳ ׳׳™׳“׳¢ ג€” ׳׳‘׳ ׳׳ ׳›׳ ׳׳™׳“׳¢ ׳©׳•׳•׳”</h2>
          <p className="section-lead">Junk information = junk cognition. ׳”׳ ׳” ׳׳™׳ "׳׳׳›׳•׳" ׳׳™׳“׳¢ ׳‘׳¨׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection57.map((item) => (
              <div key={item.diet} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.diet}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN HACKS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳׳§׳™׳ ׳׳•׳—׳™׳™׳</div>
          <h2 className="section-headline">׳˜׳™׳₪׳™׳ ׳§׳¦׳¨׳™׳ ׳©׳¢׳•׳‘׳“׳™׳ ׳׳™׳“</h2>
          <p className="section-lead">׳”׳׳§׳™׳ ׳§׳˜׳ ׳™׳ ׳©׳׳ ׳¦׳׳™׳ ׳׳× ׳”׳׳•׳₪׳ ׳©׳‘׳• ׳”׳׳•׳— ׳¢׳•׳‘׳“ ג€” ׳׳¨׳•׳‘ ׳׳¨׳¢׳”, ׳׳ ׳’׳ ׳׳˜׳•׳‘׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection58.map((item) => (
              <div key={item.hack} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.hack}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIME MANAGEMENT */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳™׳”׳•׳ ׳–׳׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳•׳”׳–׳׳ ג€” ׳׳ ׳™׳—׳¡׳™׳ ׳˜׳•׳‘׳™׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳׳‘׳™׳ ׳–׳׳. ׳”׳•׳ ׳׳‘׳™׳ ׳¢׳›׳©׳™׳•. ׳”׳ ׳” ׳׳™׳ ׳׳ ׳”׳ ׳–׳׳ ׳׳׳¨׳•׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection59.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOPAMINE FASTING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳•׳ ׳“׳•׳₪׳׳™׳</div>
          <h2 className="section-headline">׳”׳₪׳—׳× ׳¢׳™׳¨׳•׳¨ ג€” ׳”׳—׳–׳¨ ׳¨׳’׳™׳©׳•׳×</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳×׳¨׳’׳ ׳׳¢׳™׳¨׳•׳¨ ׳’׳‘׳•׳”. ׳¦׳•׳ ׳“׳•׳₪׳׳™׳ = ׳׳׳₪׳¡ ׳׳× ׳”׳׳¢׳¨׳›׳× ׳•׳׳©׳—׳–׳¨ ׳¨׳’׳™׳©׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection60.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DECISION-MAKING FRAMEWORKS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¡׳’׳¨׳•׳× ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×</div>
          <h2 className="section-headline">׳”׳—׳׳˜ ׳—׳›׳ ג€” ׳׳ ׳׳”׳™׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳˜׳”. ׳׳¡׳’׳¨׳•׳× ׳”׳—׳׳˜׳•׳× ׳׳ ׳˜׳¨׳׳•׳× ׳”׳˜׳™׳•׳× ׳•׳׳•׳‘׳™׳׳•׳× ׳׳‘׳—׳™׳¨׳•׳× ׳˜׳•׳‘׳•׳× ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection61.map((item) => (
              <div key={item.framework} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.framework}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* READING FOR LEARNING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳¨׳™׳׳” ׳׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳§׳¨׳ ׳›׳ ׳©׳”׳׳•׳— ׳™׳–׳›׳•׳¨</h2>
          <p className="section-lead">׳§׳¨׳™׳׳” ׳₪׳¡׳™׳‘׳™׳× = ׳‘׳–׳‘׳•׳– ׳–׳׳. ׳”׳ ׳” ׳׳™׳ ׳׳§׳¨׳•׳ ׳›׳ ׳©׳”׳׳•׳— ׳™׳¢׳‘׳“, ׳™׳–׳›׳•׳¨, ׳•׳™׳©׳×׳׳©.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection62.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING FOR THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳×׳™׳‘׳” ׳׳—׳©׳™׳‘׳”</div>
          <h2 className="section-headline">׳›׳×׳•׳‘ ׳›׳“׳™ ׳׳—׳©׳•׳‘ ג€” ׳׳ ׳¨׳§ ׳׳×׳¢׳“</h2>
          <p className="section-lead">׳›׳×׳™׳‘׳” ׳”׳™׳ ׳׳ ׳¨׳§ ׳‘׳™׳˜׳•׳™ ג€” ׳”׳™׳ ׳›׳׳™ ׳—׳©׳™׳‘׳”. ׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳›׳©׳”׳•׳ ׳›׳•׳×׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection63.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SPEAKING TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳ ׳׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳</div>
          <h2 className="section-headline">׳“׳‘׳¨ ׳›׳ ׳©׳”׳׳•׳— ׳©׳ ׳”׳§׳”׳ ׳™׳§׳©׳™׳‘</h2>
          <p className="section-lead">׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳ ׳”׳•׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ג€” ׳׳ ׳¨׳§ ׳׳, ׳’׳ ׳׳§׳”׳. ׳”׳ ׳” ׳׳™׳ ׳׳¢׳¦׳‘ ׳׳× ׳”׳׳¡׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection64.map((item) => (
              <div key={item.tool} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tool}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIVITY TECHNIQUES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳™׳§׳•׳× ׳™׳¦׳™׳¨׳×׳™׳•׳×</div>
          <h2 className="section-headline">׳׳׳¥ ׳׳× ׳”׳׳•׳— ׳׳™׳¦׳•׳¨</h2>
          <p className="section-lead">׳™׳¦׳™׳¨׳×׳™׳•׳× ׳”׳™׳ ׳׳ "׳›׳™׳©׳¨׳•׳" ג€” ׳”׳™׳ ׳׳™׳•׳׳ ׳•׳× ׳©׳ ׳™׳×׳ ׳× ׳׳׳™׳׳•׳. ׳”׳ ׳” ׳˜׳›׳ ׳™׳§׳•׳× ׳׳•׳›׳—׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection65.map((item) => (
              <div key={item.tech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRITICAL THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳‘׳™׳§׳•׳¨׳×׳™׳×</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ג€” ׳׳ ׳×׳׳׳™׳ ׳׳›׳ ׳“׳‘׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳”׳‘ shortcuts. ׳—׳©׳™׳‘׳” ׳‘׳™׳§׳•׳¨׳×׳™׳× ׳”׳™׳ ׳”׳׳™׳׳•׳ ׳©׳׳׳׳“ ׳׳•׳×׳• ׳׳ ׳׳§׳—׳× ׳§׳™׳¦׳•׳¨׳™ ׳“׳¨׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection66.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SYSTEMS THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳× ׳׳¢׳¨׳›׳•׳×</div>
          <h2 className="section-headline">׳¨׳׳” ׳׳× ׳›׳ ׳”׳×׳׳•׳ ׳”</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳₪׳¨׳§ ׳׳׳¨׳›׳™׳‘׳™׳. ׳—׳©׳™׳‘׳× ׳׳¢׳¨׳›׳•׳× ׳׳׳׳“׳× ׳׳•׳×׳• ׳׳¨׳׳•׳× ׳—׳™׳‘׳•׳¨׳™׳, ׳׳•׳׳׳•׳× ׳׳©׳•׳‘, ׳•׳×׳•׳¦׳׳•׳× ׳‘׳׳×׳™ ׳¦׳₪׳•׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection67.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRST PRINCIPLES THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳× ׳¢׳§׳¨׳•׳ ׳•׳× ׳¨׳׳©׳•׳ ׳™׳</div>
          <h2 className="section-headline">׳”׳×׳₪׳¨׳§ ׳¢׳“ ׳”׳‘׳¡׳™׳¡ ג€” ׳•׳‘׳ ׳” ׳׳—׳“׳©</h2>
          <p className="section-lead">׳׳׳•׳ ׳׳׳¡׳§ ׳׳©׳×׳׳© ׳‘׳–׳”. ׳׳ ׳׳—׳§׳•׳× ג€” ׳׳”׳‘׳™׳ ׳׳× ׳”׳‘׳¡׳™׳¡ ׳•׳׳”׳׳¦׳™׳ ׳׳—׳“׳©.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection68.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GETTING THINGS DONE (GTD) */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">GTD ג€” ׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳•׳¦׳ ׳”׳›׳ ׳׳”׳¨׳׳©</h2>
          <p className="section-lead">David Allen ג€” ׳”׳׳•׳— ׳׳ ׳׳™׳•׳¢׳“ ׳׳׳—׳¡׳•׳, ׳׳׳ ׳׳¢׳™׳‘׳•׳“. ׳”׳•׳¦׳ ׳׳©׳™׳׳•׳× ׳׳”׳¨׳׳© = ׳—׳•׳₪׳© ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection69.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳—׳–׳•׳×׳™׳×</div>
          <h2 className="section-headline">׳¦׳™׳™׳¨ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳”׳׳•׳— ׳¢׳•׳‘׳“ 60% ׳׳”׳§׳׳˜ ׳”׳•׳•׳™׳–׳•׳׳׳™. ׳—׳©׳™׳‘׳” ׳—׳–׳•׳×׳™׳× ׳׳©׳—׳¨׳¨׳× ׳™׳›׳•׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳©׳׳™׳׳™׳ ׳׳ ׳™׳›׳•׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection70.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTAL MODELS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳₪׳•׳× ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳ = ׳›׳׳™ ׳—׳©׳™׳‘׳” ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳”׳‘׳™׳ ׳׳× ׳”׳¢׳•׳׳. ׳›׳›׳ ׳©׳™׳© ׳™׳•׳×׳¨ ג€” ׳”׳—׳©׳™׳‘׳” ׳¢׳׳•׳§׳” ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection71.map((item) => (
              <div key={item.model} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.model}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRUCTURED PROBLEM SOLVING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× ׳׳•׳‘׳ ׳”</div>
          <h2 className="section-headline">׳׳׳¥ ׳׳× ׳”׳׳•׳— ׳׳₪׳×׳•׳¨ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳§׳₪׳•׳¥ ׳׳₪׳×׳¨׳•׳ ׳•׳×. ׳׳¡׳’׳¨׳•׳× ׳׳•׳‘׳ ׳•׳× ׳׳׳׳¦׳•׳× ׳׳•׳×׳• ׳׳”׳‘׳™׳ ׳§׳•׳“׳, ׳׳₪׳×׳•׳¨ ׳׳—׳¨ ׳›׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection72.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP WORK */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¢׳‘׳•׳“׳” ׳¢׳׳•׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳¨׳™׳›׳•׳– ג€” ׳׳ ׳¨׳§ "׳–׳׳"</h2>
          <p className="section-lead">Cal Newport ג€” ׳¢׳‘׳•׳“׳” ׳¢׳׳•׳§׳” = ׳”׳™׳›׳•׳׳× ׳׳”׳×׳׳§׳“ ׳׳׳ ׳”׳¡׳—׳” ׳‘׳׳©׳™׳׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳×׳•׳‘׳¢׳ ׳™׳×. ׳”׳׳₪׳×׳— ׳׳™׳¦׳™׳¨׳× ׳¢׳¨׳ ׳‘׳¢׳•׳׳ ׳¨׳•׳¢׳©.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection73.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEGOTIATION PSYCHOLOGY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳” ׳©׳ ׳׳©׳ ׳•׳׳×׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳•"׳</h2>
          <p className="section-lead">׳׳©׳ ׳•׳׳×׳ ׳”׳•׳ ׳§׳¨׳‘ ׳׳•׳—׳™. ׳׳™ ׳©׳׳‘׳™׳ ׳׳× ׳”׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳” ג€” ׳׳ ׳¦׳—. ׳”׳ ׳” ׳׳” ׳”׳׳“׳¢ ׳׳•׳׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection74.map((item) => (
              <div key={item.tactic} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tactic}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳× ׳¢׳™׳¦׳•׳‘</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳›׳׳• ׳׳¢׳¦׳‘ ג€” ׳₪׳×׳•׳¨ ׳›׳׳• ׳׳“׳¢׳</h2>
          <p className="section-lead">Design thinking = ׳—׳©׳™׳‘׳” ׳׳ ׳•׳©׳™׳×-׳׳¨׳›׳–׳™׳×. ׳”׳‘׳ ׳× ׳”׳׳©׳×׳׳© ג†’ ׳”׳’׳“׳¨׳× ׳”׳‘׳¢׳™׳” ג†’ ׳™׳¦׳™׳¨׳× ׳¨׳¢׳™׳•׳ ׳•׳× ג†’ ׳‘׳“׳™׳§׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection75.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORYTELLING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳˜׳•׳¨׳™׳˜׳׳™׳ ׳’</div>
          <h2 className="section-headline">׳¡׳₪׳¨ ׳¡׳™׳₪׳•׳¨׳™׳ ג€” ׳”׳׳•׳— ׳™׳–׳›׳•׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳–׳•׳›׳¨ ׳¢׳•׳‘׳“׳•׳× ג€” ׳”׳•׳ ׳–׳•׳›׳¨ ׳¡׳™׳₪׳•׳¨׳™׳. ׳¡׳˜׳•׳¨׳™׳˜׳׳™׳ ׳’ = ׳›׳׳™ ׳—׳©׳™׳‘׳”, ׳×׳§׳©׳•׳¨׳×, ׳•׳–׳™׳›׳¨׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection76.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMOTIONAL INTELLIGENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳×</div>
          <h2 className="section-headline">IQ ׳§׳•׳‘׳¢ ׳׳§׳•׳ ג€” EQ ׳§׳•׳‘׳¢ ׳’׳•׳‘׳”</h2>
          <p className="section-lead">׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳× = ׳”׳™׳›׳•׳׳× ׳׳”׳‘׳™׳ ׳•׳׳ ׳”׳ ׳¨׳’׳©׳•׳× ג€” ׳©׳׳ ׳•׳©׳ ׳׳—׳¨׳™׳. ׳–׳”׳• ׳”׳›׳™׳©׳•׳¨ ׳”׳—׳©׳•׳‘ ׳‘׳™׳•׳×׳¨ ׳׳׳ ׳”׳™׳’׳•׳× ׳•׳׳™׳—׳¡׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection77.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE LISTENING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳׳–׳ ׳” ׳׳§׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳¨׳•׳‘ ׳”׳׳ ׳©׳™׳ ׳׳§׳©׳™׳‘׳™׳ ׳›׳“׳™ ׳׳¢׳ ׳•׳× ג€” ׳׳ ׳›׳“׳™ ׳׳”׳‘׳™׳</h2>
          <p className="section-lead">׳”׳׳–׳ ׳” ׳׳§׳˜׳™׳‘׳™׳× = ׳׳—׳“ ׳”׳›׳׳™׳ ׳”׳—׳–׳§׳™׳ ׳‘׳™׳•׳×׳¨ ׳׳§׳©׳¨, ׳׳©׳ ׳•׳׳×׳, ׳•׳׳ ׳”׳™׳’׳•׳×. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳”׳׳–׳™׳ ג€” ׳׳ ׳¨׳§ ׳׳©׳׳•׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection78.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFLICT RESOLUTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳×׳¨׳•׳ ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳</div>
          <h2 className="section-headline">׳׳”׳™׳׳—׳ ׳¢׳ ׳”׳׳™׳ ׳˜׳¨׳¡ ג€” ׳׳ ׳¢׳ ׳”׳¢׳׳“׳”</h2>
          <p className="section-lead">׳§׳•׳ ׳₪׳׳™׳§׳˜ = ׳‘׳׳×׳™ ׳ ׳׳ ׳¢. ׳׳‘׳ ׳”׳×׳•׳¦׳׳” = ׳׳. ׳₪׳™׳©׳¨ & Ury ג€” ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ win-win ׳׳ ׳™׳•׳“׳¢׳™׳ ׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection79.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SPEAKING MASTERY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳‘׳•׳¨ ׳‘׳₪׳ ׳™ ׳§׳”׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳₪׳•׳—׳“ ׳׳”׳§׳”׳ ג€” ׳×׳׳׳“ ׳׳•׳×׳• ׳©׳׳</h2>
          <p className="section-lead">Glossophobia = ׳”׳₪׳•׳‘׳™׳” ׳”׳ ׳₪׳•׳¦׳” ׳‘׳™׳•׳×׳¨. ׳׳‘׳ ׳”׳™׳ ׳ ׳™׳×׳ ׳× ׳׳˜׳™׳₪׳•׳. ׳”׳ ׳” ׳”׳׳“׳¢ ׳©׳ ׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection80.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFLICT RESOLUTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳×׳¨׳•׳ ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳</div>
          <h2 className="section-headline">׳׳”׳™׳׳—׳ ׳¢׳ ׳”׳׳™׳ ׳˜׳¨׳¡ ג€” ׳׳ ׳¢׳ ׳”׳¢׳׳“׳”</h2>
          <p className="section-lead">׳§׳•׳ ׳₪׳׳™׳§׳˜ = ׳‘׳׳×׳™ ׳ ׳׳ ׳¢. ׳׳‘׳ ׳”׳×׳•׳¦׳׳” = ׳׳. ׳₪׳™׳©׳¨ & Ury ג€” ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ win-win ׳׳ ׳™׳•׳“׳¢׳™׳ ׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection81.map((item) => (
              <div key={item.step} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.step}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SPEAKING MASTERY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳‘׳•׳¨ ׳‘׳₪׳ ׳™ ׳§׳”׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳₪׳•׳—׳“ ׳׳”׳§׳”׳ ג€” ׳×׳׳׳“ ׳׳•׳×׳• ׳©׳׳</h2>
          <p className="section-lead">Glossophobia = ׳”׳₪׳•׳‘׳™׳” ׳”׳ ׳₪׳•׳¦׳” ׳‘׳™׳•׳×׳¨. ׳׳‘׳ ׳”׳™׳ ׳ ׳™׳×׳ ׳× ׳׳˜׳™׳₪׳•׳. ׳”׳ ׳” ׳”׳׳“׳¢ ׳©׳ ׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection82.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING & JOURNALING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳×׳™׳‘׳” ׳•׳™׳•׳׳ ׳׳•׳×</div>
          <h2 className="section-headline">׳›׳×׳™׳‘׳” = ׳—׳©׳™׳‘׳” ׳¢׳ ׳”׳ ׳™׳™׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳—׳•׳©׳‘ ׳•׳׳– ׳›׳•׳×׳‘ ג€” ׳”׳•׳ ׳—׳•׳©׳‘ ׳“׳¨׳ ׳”׳›׳×׳™׳‘׳”. ׳›׳×׳™׳‘׳” = ׳”׳›׳׳™ ׳”׳›׳™ ׳—׳–׳§ ׳׳‘׳”׳™׳¨׳•׳× ׳׳—׳©׳‘׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection83.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHING & EXPLAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳“ ׳•׳”׳¡׳‘׳¨׳”</div>
          <h2 className="section-headline">׳׳™ ׳©׳׳•׳׳“ ג€” ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘ ׳›׳©׳”׳•׳ ׳׳׳׳“</h2>
          <p className="section-lead">׳׳₪׳§׳˜ ׳”-protege: ׳׳™ ׳©׳׳׳׳“ ׳׳—׳¨׳™׳ ג€” ׳׳•׳׳“ ׳™׳•׳×׳¨. ׳”׳”׳›׳ ׳” ׳׳”׳¡׳‘׳¨׳” = ׳”׳׳׳™׳“׳” ׳”׳¢׳׳•׳§׳” ׳‘׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection84.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DECISION JOURNALING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳™׳•׳׳ ׳”׳—׳׳˜׳•׳×</div>
          <h2 className="section-headline">׳×׳¢׳“ ׳”׳—׳׳˜׳•׳× ג€” ׳”׳׳•׳— ׳׳©׳§׳¨ ׳׳¢׳¦׳׳•</h2>
          <p className="section-lead">׳”׳׳•׳— ׳–׳•׳›׳¨ ׳”׳—׳׳˜׳•׳× ׳˜׳•׳‘׳•׳× ׳•׳©׳•׳›׳— ׳¨׳¢׳•׳×. ׳™׳•׳׳ ׳”׳—׳׳˜׳•׳× = ׳“׳¨׳ ׳׳׳׳•׳“ ׳׳”׳׳—׳™׳¨׳™׳ ׳”׳׳׳™׳×׳™׳™׳ ׳©׳ ׳”׳˜׳¢׳•׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection85.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECOND BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳©׳ ׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™ = ׳׳ ׳˜׳•׳‘ ׳׳–׳›׳•׳¨. ׳×׳‘׳ ׳” ׳׳¢׳¨׳›׳× ׳—׳™׳¦׳•׳ ׳™׳×.</h2>
          <p className="section-lead">׳׳•׳— ׳©׳ ׳™ = ׳׳¢׳¨׳›׳× ׳—׳™׳¦׳•׳ ׳™׳× ׳׳׳›׳™׳“׳× ׳¨׳¢׳™׳•׳ ׳•׳×, ׳—׳™׳‘׳•׳¨ ׳‘׳™׳ ׳™׳”׳, ׳•׳™׳¦׳™׳¨׳× ׳™׳“׳¢ ׳—׳“׳©. Tiago Forte ג€” PARA ׳•-Zettelkasten.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection86.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM DYNAMICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳™׳ ׳׳™׳§׳” ׳§׳‘׳•׳¦׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳§׳‘׳•׳¦׳” ג‰  ׳”׳׳•׳— ׳׳‘׳“</h2>
          <p className="section-lead">׳¢׳‘׳•׳“׳× ׳¦׳•׳•׳× = ׳׳ ׳¨׳§ ׳¡׳›׳•׳ ׳׳™׳ ׳“׳™׳‘׳™׳“׳•׳׳׳™׳. ׳“׳™׳ ׳׳™׳§׳” ׳§׳‘׳•׳¦׳×׳™׳× ׳™׳›׳•׳׳” ׳׳”׳¨׳•׳¡ ׳׳• ׳׳”׳¢׳׳•׳× ׳׳× ׳”׳‘׳™׳¦׳•׳¢׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection87.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRST PRINCIPLES THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳× ׳¢׳§׳¨׳•׳ ׳•׳× ׳¨׳׳©׳•׳ ׳™׳™׳</div>
          <h2 className="section-headline">׳׳ ׳×׳—׳§׳” ג€” ׳—׳–׳•׳¨ ׳׳׳§׳•׳¨</h2>
          <p className="section-lead">First principles = ׳׳₪׳¨׳§ ׳‘׳¢׳™׳” ׳׳—׳׳§׳™׳ ׳”׳‘׳¡׳™׳¡׳™׳™׳ ׳‘׳™׳•׳×׳¨ ׳•׳׳‘׳ ׳•׳× ׳׳—׳“׳©. ׳׳™׳׳•׳ ׳׳׳¡׳§ ג€” ׳”׳›׳׳™ ׳”׳׳•׳׳˜׳™׳׳˜׳™׳‘׳™ ׳׳—׳“׳©׳ ׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection88.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMALISM & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(148,163,184,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳™׳׳׳™׳–׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳₪׳—׳•׳× = ׳™׳•׳×׳¨. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳¨׳™׳§׳•׳×.</h2>
          <p className="section-lead">׳׳™׳ ׳™׳׳׳™׳–׳ ׳׳ ׳¨׳§ ׳׳¡׳×׳˜׳™ ג€” ׳”׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. ׳₪׳—׳•׳× ׳₪׳¨׳™׳˜׳™׳ = ׳₪׳—׳•׳× ׳¢׳•׳׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ = ׳™׳•׳×׳¨ ׳§׳©׳‘ ׳׳׳” ׳©׳—׳©׳•׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection89.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GTD ג€” GETTING THINGS DONE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">GTD ג€” ׳¡׳™׳•׳ ׳׳©׳™׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳–׳›׳•׳¨ ׳•׳׳—׳©׳•׳‘ ׳‘׳•-׳–׳׳ ׳™׳×</h2>
          <p className="section-lead">David Allen ג€” GTD = ׳׳¢׳¨׳›׳× ׳©׳׳•׳¦׳™׳׳” ׳׳× ׳”׳›׳ ׳׳”׳¨׳׳©. ׳”׳׳•׳— = ׳׳—׳©׳™׳‘׳”, ׳׳ ׳׳׳—׳¡׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection90.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HABITS & ROUTINES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(249,115,22,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳¨׳’׳׳™׳ ׳•׳©׳’׳¨׳•׳×</div>
          <h2 className="section-headline">40% ׳׳”׳™׳•׳ = ׳”׳¨׳’׳׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳™׳. ׳‘׳ ׳” ׳׳•׳×׳ ׳ ׳›׳•׳.</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳•׳˜׳•׳׳¦׳™׳”. ׳”׳¨׳’׳׳™׳ ׳—׳•׳¡׳›׳™׳ ׳׳ ׳¨׳’׳™׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×. ׳”׳׳₪׳×׳— = ׳׳×׳›׳ ׳× ׳׳× ׳”׳”׳¨׳’׳׳™׳ ׳”׳ ׳›׳•׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection91.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOAL SETTING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳‘׳™׳¢׳× ׳׳˜׳¨׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳˜׳¨׳•׳× ׳‘׳¨׳•׳¨׳•׳× ג€” ׳׳‘׳ ׳׳ ׳™׳•׳×׳¨ ׳׳“׳™</h2>
          <p className="section-lead">׳׳˜׳¨׳•׳× = ׳׳¡׳’׳¨׳× ׳׳׳•׳—. ׳׳‘׳ ׳™׳•׳×׳¨ ׳׳“׳™ ׳׳˜׳¨׳•׳× = ׳₪׳™׳–׳•׳¨ ׳§׳©׳‘, ׳¢׳•׳׳¡, ׳•׳₪׳¨׳₪׳§׳¦׳™׳•׳ ׳™׳–׳ ׳׳•׳©׳×׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection92.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳•׳™׳–׳•׳׳׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳×׳׳•׳ ׳•׳× ג€” ׳׳ ׳¨׳§ ׳׳™׳׳™׳</h2>
          <p className="section-lead">50% ׳׳”׳׳•׳— ׳׳¢׳•׳¨׳‘ ׳‘׳¨׳׳™׳™׳”. ׳—׳©׳™׳‘׳” ׳•׳™׳–׳•׳׳׳™׳× = ׳¢׳•׳¦׳׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳ ׳׳ ׳•׳¦׳׳×. ׳׳₪׳•׳× ׳׳—׳©׳‘׳”, ׳¡׳§׳™׳¦׳•׳×, ׳“׳™׳׳’׳¨׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection93.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTE TAKING SYSTEMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳•׳× ׳¨׳™׳©׳•׳</div>
          <h2 className="section-headline">׳׳›׳×׳•׳‘ = ׳׳—׳©׳•׳‘. ׳׳‘׳ ׳׳™׳ ׳׳›׳×׳•׳‘ ׳ ׳›׳•׳?</h2>
          <p className="section-lead">Zettelkasten, Cornell, Obsidian ג€” ׳׳¢׳¨׳›׳•׳× ׳¨׳™׳©׳•׳ ׳׳©׳ ׳•׳× ׳׳™׳ ׳”׳׳•׳— ׳©׳•׳׳¨, ׳׳—׳‘׳¨, ׳•׳™׳•׳¦׳¨ ׳™׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection94.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEGOTIATION & PERSUASION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳©׳ ׳•׳׳×׳ ׳•׳©׳›׳ ׳•׳¢</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳§׳— ׳”׳—׳׳˜׳•׳× ג€” ׳׳׳“ ׳׳”׳©׳₪׳™׳¢</h2>
          <p className="section-lead">׳׳©׳ ׳•׳׳×׳ = ׳׳ ׳˜׳§׳˜׳™׳§׳•׳× ׳׳ ׳™׳₪׳•׳׳˜׳™׳‘׳™׳•׳×. ׳–׳” ׳”׳‘׳ ׳× ׳׳™׳ ׳”׳׳•׳— ׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳•׳©׳™׳׳•׳© ׳‘׳–׳” ׳ win-win.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection95.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SYSTEMS THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳׳¢׳¨׳›׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳¡׳™׳‘׳” ׳•׳×׳•׳¦׳׳”. ׳”׳¢׳•׳׳ = ׳׳¢׳¨׳›׳•׳× ׳׳•׳¨׳›׳‘׳•׳×.</h2>
          <p className="section-lead">Systems thinking = ׳׳¨׳׳•׳× ׳׳× ׳”׳›׳׳, ׳׳ ׳¨׳§ ׳׳× ׳”׳—׳׳§. ׳׳•׳׳׳•׳× ׳׳©׳•׳‘, ׳¢׳™׳›׳•׳‘׳™׳, ׳׳₪׳§׳˜׳™׳ ׳׳-׳¦׳₪׳•׳™׳™׳. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳™׳׳•׳ ׳׳–׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection96.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRITICAL THINKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳‘׳” ׳‘׳™׳§׳•׳¨׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳”׳׳׳™׳. ׳׳׳“ ׳׳©׳׳•׳ ׳©׳׳׳•׳×.</h2>
          <p className="section-lead">Critical thinking = ׳׳ ׳׳”׳™׳•׳× ׳¦׳™׳ ׳™. ׳–׳” ׳׳‘׳—׳•׳ ׳¨׳׳™׳•׳×, ׳׳–׳”׳•׳× ׳”׳˜׳™׳•׳×, ׳•׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ג€” ׳׳ ׳¨׳’׳©׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection97.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING HOW TO LEARN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳׳•׳“ ׳׳™׳ ׳׳׳׳•׳“</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳™׳•׳“׳¢ ׳׳׳׳•׳“ ג€” ׳׳ ׳׳×׳” ׳™׳•׳“׳¢ ׳׳™׳ ׳׳׳׳“ ׳׳•׳×׳•</h2>
          <p className="section-lead">Barbara Oakley ג€” Learning How to Learn. ׳”׳§׳•׳¨׳¡ ׳”׳₪׳•׳₪׳•׳׳¨׳™ ׳‘׳™׳•׳×׳¨ ׳‘-Coursera. ׳׳“׳¢ ׳”׳׳׳™׳“׳” = ׳¢׳•׳¦׳׳” ׳׳׳™׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {toolsSection98.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default BrainToolsPage

