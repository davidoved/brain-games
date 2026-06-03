import { useEffect, lazy, Suspense } from 'react'
import { wellnessSection1, wellnessSection2, wellnessSection3, wellnessSection4, wellnessSection5, wellnessSection6, wellnessSection7, wellnessSection8, wellnessSection9, wellnessSection10, wellnessSection11, wellnessSection12, wellnessSection13, wellnessSection14, wellnessSection15, wellnessSection16, wellnessSection17, wellnessSection18, wellnessSection19, wellnessSection20, wellnessSection21, wellnessSection22, wellnessSection23, wellnessSection24, wellnessSection25, wellnessSection26, wellnessSection27, wellnessSection28, wellnessSection29, wellnessSection30, wellnessSection31, wellnessSection32, wellnessSection33, wellnessSection34, wellnessSection35, wellnessSection36, wellnessSection37, wellnessSection38, wellnessSection39, wellnessSection40, wellnessSection41, wellnessSection42, wellnessSection43, wellnessSection44, wellnessSection45, wellnessSection46, wellnessSection47, wellnessSection48, wellnessSection49, wellnessSection50, wellnessSection51, wellnessSection52, wellnessSection53, wellnessSection54, wellnessSection55, wellnessSection56, wellnessSection57, wellnessSection58, wellnessSection59, wellnessSection60, wellnessSection61, wellnessSection62, wellnessSection63, wellnessSection64, wellnessSection65, wellnessSection66, wellnessSection67, wellnessSection68, wellnessSection69, wellnessSection70, wellnessSection71, wellnessSection72, wellnessSection73, wellnessSection74, wellnessSection75, wellnessSection76, wellnessSection77, wellnessSection78, wellnessSection79, wellnessSection80, wellnessSection81, wellnessSection82, wellnessSection83, wellnessSection84, wellnessSection85, wellnessSection86, wellnessSection87, wellnessSection88, wellnessSection89, wellnessSection90, wellnessSection91, wellnessSection92, wellnessSection93, wellnessSection94, wellnessSection95, wellnessSection96, wellnessSection97, wellnessSection98, wellnessSection99 } from '../data/brainWellnessData'
import { BrainSessionEnergy, BrainHabitTracker, BrainMoodTracker, BrainBreathingGuide, BrainHydration, BrainAffirmations, BrainSleepDebt, BrainFocusEnvironment, BrainNutritionQuiz, BrainStressRelief, BrainGratitudeJournal, BrainDopamineDetox, BrainMindfulnessTimer, BrainSleepQuality, BrainSleepCalculator, BrainHydrationReminder, BrainSoundscape, BrainStretchReminder, BrainTaskSwitch, BrainBlueLight, BrainStudyPlanner, BrainFocusScore, BrainCaffeineTracker, BrainSleepOptimization, BrainNeuroBalance, BrainNutritionBrain, BrainFoodGuide, BrainOxygenation, BrainStressResponse, BrainBinauralBeats, BrainSensoryIntegration, BrainNeuroFitness, ExerciseBrainBoost, BrainCognitiveReserve, BrainNeuroGen, StressBrainImpact, BrainVitaminTracker, BrainNootropicGuide, BrainScreenTime, BrainAmbientNoise, BrainFocusMode, BrainPostureCheck, BrainEyeBreak, BrainMeditationTimer, BrainMusicTherapy, BrainStrokeRecovery, BrainNeurodegeneration, BrainChildDevelopment, BrainLucidDreaming, BrainResilience, SleepBrainBenefits, BrainMeditationEEG, BrainFocusMusic, BrainHabitLoop, BrainSleepStages, BrainStressHormones, BrainBDNF, BrainNeurogenesisFactors, BrainCognitiveReserveBuilding, BrainNutrientPathways, BrainBloodBrainBarrier, BrainVagusNerve, BrainCognitiveAging, BrainDementiaPrevention, BrainGlymphaticSystem, BrainNeuroinflammation } from './brainWellnessImports'

import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'
import NeuralBackground from '../components/NeuralBackground'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function BrainWellnessPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</div>
        <GlowText text="׳˜׳₪׳ ׳‘׳׳•׳—" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳›׳׳• ׳‘׳’׳•׳£</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳©׳™׳ ׳”, ׳×׳–׳•׳ ׳”, ׳׳“׳™׳˜׳¦׳™׳”, ׳ ׳©׳™׳׳” ׳•׳›׳•׳©׳¨ ג€” ׳›׳ ׳”׳›׳׳™׳ ׳׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳× ׳׳™׳˜׳‘׳™׳× ׳‘׳׳§׳•׳ ׳׳—׳“.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/sleep" className="hero-cta" style={{ marginLeft: 12 }}>׳׳“׳¨׳™׳ ׳©׳™׳ ׳”</Link>
          <Link to="/nutrition" className="hero-cta" style={{ marginLeft: 12 }}>׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×</Link>
          <Link to="/exercise" className="hero-cta" style={{ marginLeft: 12 }}>׳›׳•׳©׳¨ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™</Link>
        </div>
      </section>

      {/* SLEEP */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ 7-9 ׳©׳¢׳•׳×</h2>
          <p className="section-lead">׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳©׳™׳ ׳”, ׳—׳©׳‘ ׳׳—׳“׳© ׳׳× ׳”׳©׳¢׳•׳×, ׳•׳©׳₪׳¨ ׳׳× ׳׳™׳›׳•׳× ׳”׳׳ ׳•׳—׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳—׳•׳‘ ׳©׳™׳ ׳”', '׳”׳׳•׳— ׳¦׳¨׳™׳ 7-9 ׳©׳¢׳•׳× ׳›׳“׳™ ׳׳”׳×׳—׳“׳©.', BrainSleepDebt)}
          {gridItem('׳׳™׳›׳•׳× ׳©׳™׳ ׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳©׳׳.', BrainSleepQuality)}
          {gridItem('׳׳—׳©׳‘׳•׳ ׳©׳™׳ ׳”', '׳—׳©׳‘ ׳׳× ׳–׳׳ ׳™ ׳”׳©׳™׳ ׳” ׳”׳׳™׳“׳™׳׳׳™׳™׳.', BrainSleepCalculator)}
          {gridItem('׳׳•׳₪׳˜׳™׳׳™׳–׳¦׳™׳™׳× ׳©׳™׳ ׳”', '׳©׳₪׳¨ ׳׳× ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳©׳׳.', BrainSleepOptimization)}
          {gridItem('׳©׳׳‘׳™ ׳©׳™׳ ׳”', '׳”׳‘׳ ׳׳× ׳׳—׳–׳•׳¨׳™ ׳”׳©׳™׳ ׳” REM ׳•׳¢׳׳•׳§׳”.', BrainSleepStages)}
          {gridItem('׳׳¢׳¨׳›׳× ׳’׳׳™׳׳₪׳˜׳™׳×', '׳ ׳™׳§׳•׳™ ׳”׳׳•׳— ׳‘׳©׳™׳ ׳”.', BrainGlymphaticSystem)}
        </div>
      </section>

      {/* NUTRITION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳”</div>
          <h2 className="section-headline">׳׳–׳•׳ ׳׳׳•׳— ׳‘׳¨׳™׳</h2>
          <p className="section-lead">׳‘׳“׳•׳§ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳, ׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳•׳™׳˜׳׳™׳ ׳™׳ ׳•׳‘׳ ׳” ׳×׳₪׳¨׳™׳˜ ׳×׳•׳׳ ׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳‘׳•׳—׳ ׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', '׳›׳׳” ׳׳×׳” ׳™׳•׳“׳¢ ׳¢׳ ׳׳” ׳©׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳׳›׳•׳?', BrainNutritionQuiz)}
          {gridItem('׳׳–׳•׳ ׳׳׳•׳—', '׳׳–׳•׳ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—.', BrainFoodGuide)}
          {gridItem('׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', '׳׳–׳•׳ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—.', BrainNutritionBrain)}
          {gridItem('׳•׳™׳˜׳׳™׳ ׳™׳ ׳׳׳•׳—', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳×׳–׳•׳ ׳” ׳×׳•׳׳›׳×.', BrainVitaminTracker)}
          {gridItem('׳׳“׳¨׳™׳ ׳ ׳•׳˜׳¨׳•׳₪׳™׳', '׳×׳–׳•׳ ׳” ׳׳×׳׳™׳›׳” ׳׳•׳—׳™׳×.', BrainNootropicGuide)}
          {gridItem('׳›׳£ ׳§׳₪׳”', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳¦׳¨׳™׳›׳× ׳§׳₪׳׳™׳.', BrainCaffeineTracker)}
          {gridItem('׳׳¡׳׳•׳׳™ ׳—׳•׳׳¨׳™׳ ׳׳–׳™׳ ׳™׳', '׳׳™׳ ׳׳–׳•׳ ׳׳’׳™׳¢ ׳׳׳•׳—.', BrainNutrientPathways)}
        </div>
      </section>

      {/* MINDFULNESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳™׳ ׳“׳₪׳•׳׳ ׳¡</div>
          <h2 className="section-headline">׳¨׳’׳™׳¢׳” ׳•׳¨׳™׳›׳•׳–</h2>
          <p className="section-lead">׳׳“׳™׳˜׳¦׳™׳”, ׳ ׳©׳™׳׳” ׳׳•׳“׳¨׳›׳× ׳•׳¦׳׳™׳׳™׳ ׳׳©׳§׳˜ ׳׳ ׳˜׳׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳™׳™׳ ׳“׳₪׳•׳׳ ׳¡', '׳׳“׳™׳˜׳¦׳™׳” ׳׳•׳“׳¨׳›׳× ׳¢׳ ׳׳—׳•׳•׳ ׳ ׳©׳™׳׳”.', BrainMindfulnessTimer)}
          {gridItem('׳ ׳©׳™׳׳” ׳׳•׳“׳¨׳›׳×', '׳×׳¨׳’׳™׳׳™ ׳ ׳©׳™׳׳” ׳׳”׳•׳¨׳“׳× ׳§׳•׳¨׳˜׳™׳–׳•׳.', BrainBreathingGuide)}
          {gridItem('׳׳“׳™׳˜׳¦׳™׳”', '׳˜׳™׳™׳׳¨ ׳׳“׳™׳˜׳¦׳™׳” ׳׳•׳“׳¨׳.', BrainMeditationTimer)}
          {gridItem('׳ ׳•׳£ ׳§׳•׳׳™', '׳’׳©׳, ׳™׳, ׳™׳¢׳¨, ׳׳“׳™׳˜׳¦׳™׳”.', BrainSoundscape)}
          {gridItem('׳¨׳¢׳© ׳¡׳‘׳™׳‘׳×׳™', '׳¨׳¢׳© ׳׳‘׳ ׳•׳¦׳׳™׳׳™׳ ׳׳¨׳™׳›׳•׳–.', BrainAmbientNoise)}
          {gridItem('׳¦׳׳™׳׳™׳ ׳‘׳™׳ ׳׳•׳¨׳׳™׳™׳', '׳×׳“׳¨׳™׳ ׳©׳׳¡׳ ׳›׳¨׳ ׳™׳ ׳’׳׳™ ׳׳•׳—.', BrainBinauralBeats)}
          {gridItem('׳”׳¨׳₪׳™׳” ׳׳•׳—׳™׳×', '׳×׳¨׳’׳™׳׳™ ׳ ׳©׳™׳׳” ׳׳”׳•׳¨׳“׳× ׳§׳•׳¨׳˜׳™׳–׳•׳.', BrainStressRelief)}
          {gridItem('׳×׳’׳•׳‘׳× ׳׳—׳¥', '׳”׳₪׳—׳× ׳׳—׳¥ ׳¢׳ ׳ ׳©׳™׳׳•׳×.', BrainStressResponse)}
          {gridItem('׳׳“׳™׳˜׳¦׳™׳” EEG', '׳¦׳₪׳” ׳‘׳’׳׳™ ׳”׳׳•׳— ׳‘׳׳”׳׳ ׳׳“׳™׳˜׳¦׳™׳”.', BrainMeditationEEG)}
          {gridItem('׳׳•׳–׳™׳§׳× ׳¨׳™׳›׳•׳–', '׳¦׳׳™׳׳™׳ ׳׳§׳©׳‘ ׳׳•׳’׳‘׳¨.', BrainFocusMusic)}
          {gridItem('׳”׳•׳¨׳׳•׳ ׳™ ׳׳—׳¥', '׳”׳‘׳ ׳׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳“׳¨׳ ׳׳™׳.', BrainStressHormones)}
        </div>
      </section>

      {/* DAILY HABITS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳¨׳’׳׳™׳ ׳™׳•׳׳™׳™׳</div>
          <h2 className="section-headline">׳©׳’׳¨׳” ׳×׳•׳׳›׳× ׳׳•׳—</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳‘׳ ׳™׳™׳× ׳”׳¨׳’׳׳™׳ ׳™׳•׳׳™׳™׳ ׳©׳׳—׳–׳§׳™׳ ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳ ׳¨׳’׳™׳” ׳™׳•׳׳™׳×', '׳‘׳“׳•׳§ ׳׳× ׳¨׳׳× ׳”׳׳ ׳¨׳’׳™׳” ׳©׳׳.', BrainSessionEnergy)}
          {gridItem('׳׳¢׳§׳‘ ׳”׳¨׳’׳׳™׳', '׳‘׳ ׳” ׳”׳¨׳’׳׳™׳ ׳©׳׳—׳–׳§׳™׳ ׳׳× ׳”׳׳•׳—.', BrainHabitTracker)}
          {gridItem('׳׳¦׳‘ ׳¨׳•׳—', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳׳¦׳‘ ׳”׳¨׳•׳—׳™ ׳©׳׳.', BrainMoodTracker)}
          {gridItem('׳”׳©׳§׳™׳”', '׳”׳׳•׳— ׳”׳•׳ 75% ׳׳™׳ ג€” ׳×׳–׳›׳•׳¨׳•׳× ׳׳”׳©׳§׳™׳”.', BrainHydration)}
          {gridItem('׳×׳–׳›׳•׳¨׳× ׳”׳©׳§׳™׳”', '׳×׳–׳›׳•׳¨׳•׳× ׳׳©׳×׳•׳× ׳׳™׳.', BrainHydrationReminder)}
          {gridItem('׳׳₪׳•׳¨׳׳¦׳™׳•׳×', '׳—׳™׳–׳•׳§׳™׳ ׳—׳™׳•׳‘׳™׳™׳ ׳׳™׳•׳.', BrainAffirmations)}
          {gridItem('׳™׳•׳׳ ׳”׳›׳¨׳× ׳×׳•׳“׳”', '׳×׳¨׳’׳ ׳”׳›׳¨׳× ׳×׳•׳“׳” ׳›׳ ׳™׳•׳.', BrainGratitudeJournal)}
          {gridItem('׳“׳˜׳•׳§׳¡ ׳“׳•׳₪׳׳™׳', '׳”׳₪׳¡׳§׳” ׳׳’׳™׳¨׳•׳™ ׳™׳×׳¨.', BrainDopamineDetox)}
          {gridItem('׳׳×׳™׳—׳•׳×', '׳×׳–׳›׳•׳¨׳•׳× ׳׳©׳—׳¨׳•׳¨ ׳׳×׳— ׳₪׳™׳–׳™.', BrainStretchReminder)}
          {gridItem('׳׳©׳™׳׳•׳×', '׳¨׳©׳™׳׳× ׳׳©׳™׳׳•׳× ׳¢׳ ׳׳¦׳‘ ׳¨׳™׳›׳•׳–.', BrainTaskSwitch)}
          {gridItem('׳׳•׳¨ ׳›׳—׳•׳', '׳”׳’׳ ׳¢׳ ׳”׳׳•׳— ׳׳₪׳ ׳™ ׳׳•׳¨ ׳›׳—׳•׳.', BrainBlueLight)}
          {gridItem('׳׳×׳›׳ ׳ ׳׳™׳׳•׳“׳™׳', '׳×׳‘׳ ׳™׳•׳× Pomodoro ׳׳ ׳™׳”׳•׳ ׳–׳׳.', BrainStudyPlanner)}
          {gridItem('׳¦׳™׳•׳ ׳¨׳™׳›׳•׳–', '׳׳¢׳§׳‘ ׳׳™׳©׳™ ׳¢׳ ׳’׳¨׳£ ׳©׳‘׳•׳¢׳™.', BrainFocusScore)}
          {gridItem('׳–׳׳ ׳׳¡׳', '׳ ׳™׳”׳•׳ ׳–׳׳ ׳׳•׳ ׳”׳׳¡׳.', BrainScreenTime)}
          {gridItem('׳‘׳“׳™׳§׳× ׳™׳¦׳™׳‘׳”', '׳×׳–׳›׳•׳¨׳× ׳׳™׳©׳™׳‘׳” ׳ ׳›׳•׳ ׳”.', BrainPostureCheck)}
          {gridItem('׳”׳₪׳¡׳§׳× ׳¢׳™׳ ׳™׳™׳', '׳×׳–׳›׳•׳¨׳•׳× ׳׳”׳₪׳¡׳§׳•׳× ׳׳׳¡׳.', BrainEyeBreak)}
          {gridItem('׳׳¦׳‘ ׳¨׳™׳›׳•׳–', '׳”׳™׳›׳ ׳¡ ׳׳׳¦׳‘ ׳¢׳‘׳•׳“׳” ׳׳•׳©׳׳.', BrainFocusMode)}
          {gridItem('׳¡׳‘׳™׳‘׳× ׳¨׳™׳›׳•׳–', '׳‘׳ ׳” ׳׳× ׳”׳׳¨׳—׳‘ ׳”׳׳•׳©׳׳.', BrainFocusEnvironment)}
          {gridItem('׳׳¢׳’׳ ׳”׳”׳¨׳’׳׳™׳', '׳”׳‘׳ ׳׳™׳ ׳”׳¨׳’׳׳™׳ ׳ ׳•׳¦׳¨׳™׳ ׳‘׳׳•׳—.', BrainHabitLoop)}
        </div>
      </section>

      {/* FITNESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳•׳©׳¨</div>
          <h2 className="section-headline">׳’׳•׳£ ׳‘׳¨׳™׳ = ׳׳•׳— ׳‘׳¨׳™׳</h2>
          <p className="section-lead">׳×׳¨׳’׳™׳׳™׳ ׳©׳׳—׳‘׳¨׳™׳ ׳’׳•׳£ ׳•׳׳•׳—, ׳׳™׳–׳•׳ ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳›׳•׳©׳¨ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™', '׳×׳¨׳’׳™׳׳™׳ ׳©׳׳—׳‘׳¨׳™׳ ׳’׳•׳£ ׳•׳׳•׳—.', BrainNeuroFitness)}
          {gridItem('׳׳™׳׳•׳ ׳׳•׳—׳™', '׳“׳—׳™׳₪׳× ׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳× ׳׳¡׳₪׳•׳¨׳˜.', ExerciseBrainBoost)}
          {gridItem('׳׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™', '׳×׳¨׳’׳™׳׳™׳ ׳׳׳™׳–׳•׳ ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.', BrainNeuroBalance)}
          {gridItem('׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', '׳‘׳ ׳” ׳¢׳×׳•׳“׳” ׳ ׳’׳“ ׳“׳׳ ׳¦׳™׳”.', BrainCognitiveReserve)}
          {gridItem('׳‘׳ ׳™׳™׳× ׳¢׳×׳•׳“׳”', '׳׳™׳ ׳׳‘׳ ׳•׳× ׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', BrainCognitiveReserveBuilding)}
          {gridItem('׳ ׳™׳•׳¨׳•׳’׳ ׳–׳”', '׳’׳•׳¨׳׳™׳ ׳©׳׳¢׳•׳“׳“׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.', BrainNeuroGen)}
          {gridItem('BDNF', '׳’׳•׳¨׳ ׳”׳’׳“׳™׳׳” ׳©׳ ׳”׳׳•׳—.', BrainBDNF)}
          {gridItem('׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”', '׳׳” ׳׳¢׳•׳“׳“ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.', BrainNeurogenesisFactors)}
          {gridItem('׳׳—׳¡׳•׳ ׳“׳-׳׳•׳—', '׳”׳׳’׳ ׳©׳ ׳”׳׳•׳—.', BrainBloodBrainBarrier)}
          {gridItem('׳”׳©׳₪׳¢׳× ׳׳—׳¥', '׳׳™׳ ׳׳—׳¥ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳׳•׳—.', StressBrainImpact)}
          {gridItem('׳—׳׳¦׳•׳ ׳׳•׳—׳™', '׳ ׳©׳™׳׳•׳× ׳©׳׳—׳׳¦׳ ׳•׳× ׳׳× ׳”׳׳•׳—.', BrainOxygenation)}
          {gridItem('׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳—׳•׳©׳™׳×', '׳—׳§׳•׳¨ ׳׳× ׳”׳—׳׳©׳× ׳”׳—׳•׳©׳™׳.', BrainSensoryIntegration)}
        </div>
      </section>

      {/* RECOVERY & PREVENTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳§׳•׳ ׳•׳׳ ׳™׳¢׳”</div>
          <h2 className="section-headline">׳”׳’׳ ׳¢׳ ׳”׳׳•׳— ׳׳׳•׳¨׳ ׳–׳׳</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳”׳×׳׳•׳“׳“׳•׳× ׳¢׳ ׳©׳‘׳¥ ׳׳•׳—׳™, ׳׳ ׳™׳¢׳× ׳ ׳™׳•׳•׳ ׳׳•׳—׳™ ׳•׳”׳‘׳ ׳× ׳”׳©׳™׳ ׳” ׳›׳›׳׳™ ׳¨׳™׳₪׳•׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳©׳™׳§׳•׳ ׳׳׳—׳¨ ׳©׳‘׳¥', '׳×׳¨׳’׳™׳׳™׳ ׳׳©׳™׳§׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.', BrainStrokeRecovery)}
          {gridItem('׳׳ ׳™׳¢׳× ׳ ׳™׳•׳•׳', '׳’׳•׳¨׳׳™׳ ׳©׳׳׳˜׳™׳ ׳ ׳™׳•׳•׳ ׳׳•׳—׳™.', BrainNeurodegeneration)}
          {gridItem('׳“׳׳§׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×', '׳”׳‘׳ ׳“׳׳§׳•׳× ׳‘׳׳¢׳¨׳›׳× ׳”׳¢׳¦׳‘׳™׳.', BrainNeuroinflammation)}
          {gridItem('׳™׳×׳¨׳•׳ ׳•׳× ׳©׳™׳ ׳”', '׳׳׳” ׳”׳׳•׳— ׳–׳§׳•׳§ ׳׳׳ ׳•׳—׳” ׳׳™׳›׳•׳×׳™׳×.', SleepBrainBenefits)}
          {gridItem('׳¢׳¦׳‘ ׳”׳×׳¨׳“׳׳”', '׳”׳¢׳¦׳‘ ׳”-10 ׳•׳”׳§׳©׳¨ ׳׳¨׳•׳’׳¢.', BrainVagusNerve)}
          {gridItem('׳”׳–׳“׳§׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', '׳׳™׳ ׳”׳׳•׳— ׳׳×׳‘׳’׳¨.', BrainDementiaPrevention)}
          {gridItem('הזדקנות קוגניטיבית', 'איך המוח מתבגר.', BrainCognitiveAging)}
          {gridItem('׳—׳•׳¡׳ ׳׳•׳—׳™', '׳‘׳ ׳” ׳¢׳׳™׳“׳•׳× ׳ ׳₪׳©׳™׳×.', BrainResilience)}
        </div>
      </section>

      {/* MUSIC & THERAPY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳–׳™׳§׳” ׳•׳×׳¨׳₪׳™׳”</div>
          <h2 className="section-headline">׳¨׳₪׳•׳׳” ׳“׳¨׳ ׳”׳¦׳׳™׳׳™׳</h2>
          <p className="section-lead">׳׳•׳–׳™׳§׳” ׳•׳×׳¨׳₪׳™׳” ׳›׳“׳¨׳›׳™׳ ׳׳¨׳™׳₪׳•׳™ ׳׳•׳—׳™ ׳•׳©׳™׳₪׳•׳¨ ׳”׳¨׳•׳•׳—׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳×׳¨׳₪׳™׳” ׳׳•׳–׳™׳§׳׳™׳×', '׳¨׳™׳₪׳•׳™ ׳“׳¨׳ ׳¦׳׳™׳׳™׳ ׳•׳׳ ׳’׳™׳ ׳•׳×.', BrainMusicTherapy)}
          {gridItem('׳—׳׳•׳׳•׳× ׳¦׳׳•׳׳™׳', '׳׳׳“ ׳׳©׳׳•׳˜ ׳‘׳—׳׳•׳׳•׳× ׳©׳׳.', BrainLucidDreaming)}
          {gridItem('׳”׳×׳₪׳×׳—׳•׳× ׳™׳׳“׳™׳', '׳׳™׳ ׳”׳׳•׳— ׳׳×׳₪׳×׳— ׳‘׳’׳™׳ ׳¦׳¢׳™׳¨.', BrainChildDevelopment)}
        </div>
      </section>

      {/* BRAIN HEALTH SCIENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳‘׳¨׳™׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳˜׳™׳₪׳•׳ ׳›׳׳• ׳”׳’׳•׳£</h2>
          <p className="section-lead">׳׳” ׳©׳׳•׳¢׳™׳ ׳׳׳‘ ג€” ׳׳•׳¢׳™׳ ׳’׳ ׳׳׳•׳—. ׳”׳׳“׳¢ ׳׳¡׳‘׳™׳¨ ׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ›¡ן¸</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>BBB ג€” ׳׳—׳¡׳•׳ ׳”׳“׳-׳׳•׳—</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳׳—׳¡׳•׳ ׳”׳“׳-׳׳•׳— ׳׳’׳ ׳¢׳ ׳”׳׳•׳— ׳׳¨׳¢׳׳™׳ ׳•׳—׳•׳׳¨׳™׳ ׳׳–׳™׳§׳™׳. ׳×׳–׳•׳ ׳” ׳¢׳×׳™׳¨׳× ׳ ׳•׳’׳“׳™ ׳—׳׳¦׳•׳,
                ׳©׳•׳׳ ׳™׳ ׳‘׳¨׳™׳׳™׳ ׳•׳©׳™׳ ׳” ׳׳¡׳₪׳§׳× ׳×׳•׳׳›׳™׳ ׳‘׳׳—׳¡׳•׳ ׳•׳©׳•׳׳¨׳™׳ ׳¢׳׳™׳• ׳×׳§׳™׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ§¬</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>BDNF ג€” ׳’׳•׳¨׳ ׳”׳’׳“׳™׳׳”</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Brain-Derived Neurotrophic Factor ׳”׳•׳ "׳”׳•׳¨׳׳•׳ ׳”׳’׳“׳™׳׳” ׳©׳ ׳”׳׳•׳—". ׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™,
                ׳¦׳•׳ ׳‘׳™׳-׳×׳¨׳•׳׳×׳™ ׳•׳׳׳™׳“׳” ׳—׳“׳©׳” ׳׳¢׳׳™׳ ׳׳× ׳¨׳׳•׳× ׳”-BDNF ׳•׳׳¢׳•׳“׳“׳™׳ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ˜´</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳¢׳¨׳›׳× ׳” Glymphatic</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳‘׳׳”׳׳ ׳©׳™׳ ׳”, ׳”׳׳•׳— ׳׳₪׳¢׳™׳ ׳׳¢׳¨׳›׳× ׳ ׳™׳§׳•׳™ ׳©׳׳¡׳™׳¨׳” ׳¨׳¢׳׳™׳ ג€” ׳›׳•׳׳ ׳‘׳˜׳-׳¢׳׳™׳׳•׳׳™׳“,
                ׳”׳—׳•׳׳¨ ׳”׳׳§׳•׳©׳¨ ׳-Alzheimer. ׳׳׳ ׳©׳™׳ ׳” ׳׳¡׳₪׳§׳×, ׳”׳₪׳¡׳•׳׳× ׳ ׳¦׳‘׳¨׳×.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נƒ</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳•׳˜׳•׳₪׳׳’׳™׳” ׳׳•׳—׳™׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳”׳׳•׳— ׳׳ ׳§׳” ׳×׳׳™׳ ׳₪׳’׳•׳׳™׳ ׳‘׳×׳”׳׳™׳ ׳©׳ "׳׳›׳™׳׳” ׳¢׳¦׳׳™׳×". ׳¦׳•׳, ׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ׳•׳©׳™׳ ׳”
                ׳׳¢׳•׳“׳“׳™׳ ׳׳•׳˜׳•׳₪׳׳’׳™׳” ג€” ׳×׳”׳׳™׳ ׳—׳™׳•׳ ׳™ ׳׳׳ ׳™׳¢׳× ׳ ׳™׳•׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ”¥</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳“׳׳§׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳“׳׳§׳× ׳׳•׳—׳™׳× ׳›׳¨׳•׳ ׳™׳× ׳׳§׳•׳©׳¨׳× ׳׳“׳׳ ׳¦׳™׳”, ׳“׳™׳›׳׳•׳ ׳•׳—׳¨׳“׳”. ׳×׳–׳•׳ ׳” ׳׳ ׳˜׳™-׳“׳׳§׳×׳™׳×,
                ׳©׳™׳ ׳” ׳׳¡׳₪׳§׳× ׳•׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ׳׳₪׳—׳™׳×׳™׳ ׳“׳׳§׳× ׳•׳׳’׳ ׳™׳ ׳¢׳ ׳”׳׳•׳—.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ§ </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Cognitive Reserve ׳”׳•׳ "׳¨׳–׳¨׳‘׳”" ׳©׳ ׳§׳©׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳©׳ ׳‘׳ ׳×׳” ׳׳׳•׳¨׳ ׳”׳—׳™׳™׳.
                ׳—׳™׳ ׳•׳, ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳•׳₪׳¢׳™׳׳•׳× ׳—׳‘׳¨׳×׳™׳× ׳׳’׳“׳™׳׳™׳ ׳׳× ׳”׳¢׳×׳•׳“׳” ׳•׳׳׳˜׳™׳ ׳“׳׳ ׳¦׳™׳”.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>ג¡</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳¢׳¦׳‘ ׳”׳×׳¨׳“׳׳”</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳”׳¢׳¦׳‘ ׳”-10 ׳׳—׳‘׳¨ ׳׳× ׳”׳׳•׳— ׳׳’׳•׳£ ׳•׳׳•׳•׳¡׳× ׳¨׳’׳©, ׳׳—׳¥ ׳•׳“׳׳§׳×. ׳ ׳©׳™׳׳” ׳¢׳׳•׳§׳”,
                ׳׳“׳™׳˜׳¦׳™׳” ׳•׳©׳™׳¨׳” ׳¢׳ ׳”׳‘׳˜׳ ׳׳₪׳¢׳™׳׳™׳ ׳׳× ׳”׳¢׳¦׳‘ ׳•׳׳•׳¨׳™׳“׳™׳ ׳§׳•׳¨׳˜׳™׳–׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ±</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳₪׳™׳׳• ׳׳¦׳ ׳׳‘׳•׳’׳¨׳™׳. ׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™,
                ׳׳׳™׳“׳” ׳—׳“׳©׳”, ׳¡׳‘׳™׳‘׳” ׳¢׳©׳™׳¨׳” ׳•׳¦׳•׳ ׳׳¢׳•׳“׳“׳™׳ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳•׳׳—׳–׳§׳™׳ ׳׳× ׳”׳–׳™׳›׳¨׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ’§</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳”׳™׳“׳¨׳¦׳™׳” ׳׳•׳—׳™׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳”׳׳•׳— ׳”׳•׳ 75% ׳׳™׳. ׳™׳¨׳™׳“׳” ׳©׳ 2% ׳‘׳ ׳•׳–׳׳™׳ = ׳™׳¨׳™׳“׳” ׳©׳ 15% ׳‘׳§׳©׳‘.
                ׳”׳™׳“׳¨׳¦׳™׳” ׳ ׳›׳•׳ ׳” ׳—׳™׳•׳ ׳™׳× ׳׳”׳¢׳‘׳¨׳× ׳׳•׳×׳•׳× ׳¢׳¦׳‘׳™׳™׳, ׳¨׳™׳›׳•׳– ׳•׳–׳™׳›׳¨׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ™</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳׳˜׳•׳ ׳™׳ ׳•׳׳׳˜׳•׳ ׳™׳</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳׳׳˜׳•׳ ׳™׳ ׳”׳•׳ ׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳” ׳©׳׳•׳•׳¡׳× ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™. ׳׳•׳¨ ׳›׳—׳•׳ ׳׳“׳›׳ ׳׳׳˜׳•׳ ׳™׳,
                ׳׳•׳¨ ׳׳“׳•׳ ׳׳. ׳©׳™׳ ׳” ׳—׳©׳•׳‘׳” ׳׳–׳™׳›׳¨׳•׳, ׳¨׳™׳₪׳•׳™ ׳•׳׳ ׳™׳¢׳× ׳“׳׳ ׳¦׳™׳”.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ§¬</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳₪׳™׳’׳ ׳˜׳™׳§׳” ׳׳•׳—׳™׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳—׳•׳•׳™׳•׳× ׳•׳×׳–׳•׳ ׳” ׳™׳›׳•׳׳™׳ ׳׳”׳©׳₪׳™׳¢ ׳¢׳ ׳”׳‘׳™׳˜׳•׳™ ׳”׳’׳ ׳™ ׳‘׳׳•׳—. ׳×׳–׳•׳ ׳”, ׳׳™׳׳•׳ ׳•׳׳—׳¥
                "׳׳“׳׳™׳§׳™׳ ׳•׳׳›׳‘׳™׳" ׳’׳ ׳™׳ ג€” ׳׳” ׳©׳׳©׳₪׳™׳¢ ׳¢׳ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳•׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DAILY CHECKLIST */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦'׳§׳׳™׳¡׳˜ ׳™׳•׳׳™</div>
          <h2 className="section-headline">׳”׳׳ ׳˜׳™׳₪׳׳× ׳‘׳׳•׳— ׳”׳™׳•׳?</h2>
          <p className="section-lead">7 ׳₪׳¢׳•׳׳•׳× ׳₪׳©׳•׳˜׳•׳× ׳©׳׳—׳–׳§׳•׳× ׳׳× ׳”׳׳•׳— ׳›׳ ׳™׳•׳.</p>
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {wellnessSection1.map((item) => (
            <div key={item.text} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, marginBottom: 12, transition: 'all 0.3s ease' }}>
              <div style={{ fontSize: 24 }}>{item.icon}</div>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 500 }}>{item.text}</span>
              <div style={{ width: 24, height: 24, borderRadius: 6, border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: '#fff' }}></div>
            </div>
          ))}
        </div>
      </section>

      {/* NUTRITION COMPARISON */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳©׳•׳•׳׳× ׳׳–׳•׳</div>
          <h2 className="section-headline">׳׳” ׳›׳“׳׳™ ׳׳׳›׳•׳ ׳׳׳•׳—?</h2>
          <p className="section-lead">׳“׳™׳¨׳•׳’ ׳׳–׳•׳ ׳׳₪׳™ ׳¢׳¨׳ ׳×׳–׳•׳ ׳×׳™ ׳׳•׳—׳™.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {wellnessSection2.map((item) => (
            <div key={item.food} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 14, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ minWidth: 36, height: 36, borderRadius: '50%', background: item.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>{item.score}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{item.food}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.why}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SLEEP TIPS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳™׳₪׳™׳ ׳׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳ ׳–׳§׳•׳§ ׳׳׳ ׳•׳—׳”</h2>
          <p className="section-lead">׳׳™׳ ׳׳™׳©׳•׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨ ג€” ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳©׳™׳ ׳” ׳׳™׳›׳•׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            <div className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>נ¡ן¸</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳׳•׳—׳™׳×</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳¦׳ ׳•׳— ׳‘-1ֲ°C ׳›׳“׳™ ׳׳”׳™׳¨׳“׳. ׳—׳“׳¨ ׳§׳¨׳™׳¨ (18-20ֲ°C) ׳׳§׳ ׳¢׳ ׳”׳©׳™׳ ׳”.</p>
            </div>
            <div className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>נ“µ</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>׳׳•׳¨ ׳›׳—׳•׳</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳¡׳›׳™׳ ׳“׳™׳›׳׳• ׳׳× ׳”׳׳׳˜׳•׳ ׳™׳ ׳‘-50%. ׳›׳‘׳” ׳׳¡׳›׳™׳ ׳©׳¢׳” ׳׳₪׳ ׳™ ׳©׳™׳ ׳”.</p>
            </div>
            <div className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>ג°</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>׳§׳•׳ ׳¡׳™׳¡׳˜׳ ׳˜׳™׳•׳×</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳›׳•׳•׳¥ ׳•׳׳§׳•׳ ׳‘׳׳•׳×׳” ׳©׳¢׳” ג€” ׳’׳ ׳‘׳¡׳•׳£ ׳©׳‘׳•׳¢. ׳–׳” ׳׳¡׳ ׳›׳¨׳ ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™.</p>
            </div>
            <div className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>נµ</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>׳§׳₪׳׳™׳ ׳׳•׳§׳“׳</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳—׳¦׳™׳× ׳”׳—׳™׳™׳ ׳©׳ ׳§׳₪׳׳™׳ ׳”׳™׳ 5-6 ׳©׳¢׳•׳×. ׳׳ ׳×׳©׳×׳” ׳׳—׳¨׳™ 14:00.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STRESS MANAGEMENT */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳™׳”׳•׳ ׳׳—׳¥</div>
          <h2 className="section-headline">׳”׳•׳¨׳“ ׳׳× ׳”׳§׳•׳¨׳˜׳™׳–׳•׳</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳•׳›׳—׳•׳× ׳׳“׳¢׳™׳× ׳׳”׳•׳¨׳“׳× ׳׳—׳¥ ׳׳•׳—׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection3.map((item) => (
              <div key={item.title} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN FOOD RECIPES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳×׳›׳•׳ ׳™׳ ׳׳•׳—׳™׳™׳</div>
          <h2 className="section-headline">׳׳›׳ ׳׳׳•׳— ג€” ׳×׳”׳ ׳”</h2>
          <p className="section-lead">3 ׳׳×׳›׳•׳ ׳™׳ ׳₪׳©׳•׳˜׳™׳ ׳•׳¢׳©׳™׳¨׳™׳ ׳‘׳—׳•׳׳¨׳™׳ ׳׳–׳™׳ ׳™׳ ׳׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ¥—</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>׳¡׳׳˜ ׳׳•׳—׳™</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳×׳¨׳“, ׳׳‘׳•׳§׳“׳•, ׳׳’׳•׳–׳™׳, ׳–׳¨׳¢׳™ chia, ׳©׳׳ ׳–׳™׳×, ׳׳™׳׳•׳. ׳¢׳©׳™׳¨ ׳‘׳₪׳•׳׳׳˜, ׳׳•׳׳’׳” 3, ׳•׳™׳˜׳׳™׳ E.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>׳“׳’ ׳¡׳׳׳•׳ ׳¦׳׳•׳™</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳¡׳׳׳•׳, ׳‘׳¨׳•׳§׳•׳׳™, ׳©׳•׳, ׳׳™׳׳•׳. DHA ׳‘׳•׳ ׳” ׳׳™׳׳׳™׳, ׳‘׳¨׳•׳§׳•׳׳™ ׳׳¡׳₪׳§ ׳›׳•׳׳™׳ ׳׳–׳™׳›׳¨׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ«</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>׳¡׳׳•׳×׳™ ׳‘׳¨׳™׳׳•׳×</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳₪׳™׳¨׳•׳× ׳™׳¢׳¨, ׳‘׳ ׳ ׳”, ׳–׳¨׳¢׳™ chia, ׳—׳׳‘ ׳©׳§׳“׳™׳, ׳§׳§׳׳• ׳׳¨׳™׳¨. ׳׳ ׳˜׳™-׳׳•׳§׳¡׳™׳“׳ ׳˜׳™׳ ׳©׳׳’׳ ׳™׳ ׳¢׳ ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MORNING ROUTINE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳× ׳‘׳•׳§׳¨ ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳”׳×׳—׳ ׳׳× ׳”׳™׳•׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">30 ׳“׳§׳•׳× ׳¨׳׳©׳•׳ ׳•׳× ׳©׳§׳•׳‘׳¢׳•׳× ׳׳× ׳”׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳× ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {wellnessSection4.map((step, idx) => (
            <div key={step.time} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ minWidth: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>
                {idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 2 }}>{step.time}</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{step.action}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{step.why}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPLEMENTS GUIDE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳•׳¡׳₪׳™ ׳×׳–׳•׳ ׳”</div>
          <h2 className="section-headline">׳׳” ׳‘׳׳׳× ׳¢׳•׳‘׳“?</h2>
          <p className="section-lead">׳¡׳§׳™׳¨׳” ׳׳“׳¢׳™׳× ׳©׳ ׳×׳•׳¡׳₪׳™׳ ׳¢׳ ׳¨׳׳™׳•׳× ׳׳׳©׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection5.map((sup) => (
              <div key={sup.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>{sup.name}</h3>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 12, background: sup.evidence === '׳—׳–׳§׳”' ? 'rgba(34,197,94,0.2)' : 'rgba(245,158,11,0.2)', color: sup.evidence === '׳—׳–׳§׳”' ? '#22c55e' : '#f59e0b', fontWeight: 600 }}>{sup.evidence}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{sup.effect}</p>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>׳׳™׳ ׳•׳: {sup.dose}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENING ROUTINE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳× ׳¢׳¨׳‘ ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳¡׳™׳™׳ ׳׳× ׳”׳™׳•׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳©׳¢׳” ׳׳—׳× ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ׳©׳§׳•׳‘׳¢׳× ׳׳× ׳׳™׳›׳•׳× ׳”׳׳•׳— ׳©׳ ׳׳—׳¨.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {wellnessSection6.map((step, idx) => (
            <div key={step.time} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ minWidth: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>
                {idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#6366f1', marginBottom: 2 }}>{step.time}</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{step.action}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{step.why}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL WELLNESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳™׳׳•׳× ׳—׳‘׳¨׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ ׳—׳‘׳¨׳×׳™</h2>
          <p className="section-lead">׳§׳©׳¨׳™׳ ׳—׳‘׳¨׳×׳™׳™׳ ׳”׳ ׳•׳™׳˜׳׳™׳ ׳׳׳•׳— ג€” ׳‘׳׳™ ׳§׳©׳¨ ׳׳׳” ׳©׳׳›׳׳× ׳”׳™׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection7.map((item) => (
              <div key={item.title} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYDRATION DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳“׳¨׳¦׳™׳” ׳׳¢׳׳™׳§׳”</div>
          <h2 className="section-headline">׳׳™׳ = ׳“׳׳§ ׳׳׳•׳—</h2>
          <p className="section-lead">75% ׳׳”׳׳•׳— ׳”׳•׳ ׳׳™׳. ׳₪׳™׳’׳•׳¨ ׳©׳ 2% ׳₪׳•׳’׳¢ ׳‘׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳ ׳•׳׳¦׳‘ ׳¨׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection8.map((item) => (
              <div key={item.stat} className="card glass-card" style={{ padding: 20, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{item.icon}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>{item.stat}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.effect}</p>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 20, padding: 20, borderRadius: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>נ’¡ ׳˜׳™׳₪׳™׳ ׳׳׳™׳׳•׳ ׳׳•׳₪׳˜׳™׳׳׳™</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              {wellnessSection9.map((t) => (
                <div key={t.tip} style={{ background: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{t.tip}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{t.why}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BREATHING TECHNIQUES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳™׳§׳•׳× ׳ ׳©׳™׳׳”</div>
          <h2 className="section-headline">׳©׳׳•׳˜ ׳‘׳׳•׳— ׳“׳¨׳ ׳”׳ ׳©׳™׳׳”</h2>
          <p className="section-lead">׳”׳¢׳¦׳‘ ׳”׳×׳¨׳“׳׳” (Vagus Nerve) ׳׳—׳‘׳¨ ׳‘׳™׳ ׳ ׳©׳™׳׳” ׳׳׳¦׳‘ ׳¨׳•׳— ג€” ׳”׳ ׳” ׳׳™׳ ׳׳”׳©׳×׳׳© ׳‘׳–׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection10.map((b) => (
              <div key={b.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{b.name}</h3>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{b.pattern}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{b.effect}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL & JET LAG */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳¡׳™׳¢׳•׳× ׳•׳’'׳˜ ׳׳’</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳¢׳‘׳¨ ׳׳–׳•׳¨׳™ ׳–׳׳</h2>
          <p className="section-lead">׳˜׳™׳₪׳™׳ ׳׳“׳¢׳™׳™׳ ׳׳”׳×׳׳•׳©׳©׳•׳× ׳׳”׳™׳¨׳” ׳׳’'׳˜ ׳׳’ ׳•׳׳©׳׳™׳¨׳” ׳¢׳ ׳§׳©׳‘ ׳‘׳ ׳¡׳™׳¢׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection11.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUT-BRAIN DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳”׳׳¢׳™׳™׳-׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳¢׳™׳™׳ ׳”׳ ׳”׳׳•׳— ׳”׳©׳ ׳™</h2>
          <p className="section-lead">500 ׳׳™׳׳™׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳¢׳™׳™׳. 90% ׳׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳׳™׳•׳¦׳¨ ׳©׳. ׳”׳ ׳” ׳׳׳” ׳–׳” ׳׳©׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection12.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MICRONUTRIENTS FOR BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳§׳¨׳•׳ ׳•׳˜׳¨׳™׳™׳ ׳˜׳™׳ ׳׳׳•׳—</div>
          <h2 className="section-headline">׳”׳•׳•׳™׳˜׳׳™׳ ׳™׳ ׳©׳‘׳׳׳× ׳׳©׳₪׳™׳¢׳™׳</h2>
          <p className="section-lead">׳׳ ׳¨׳§ ׳׳•׳׳’׳” 3 ג€” ׳”׳ ׳” 6 ׳׳™׳§׳¨׳•׳ ׳•׳˜׳¨׳™׳™׳ ׳˜׳™׳ ׳§׳¨׳™׳˜׳™׳™׳ ׳©׳¨׳•׳‘ ׳”׳׳ ׳©׳™׳ ׳—׳¡׳¨׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection13.map((item) => (
              <div key={item.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{item.name}</h3>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{item.role}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EYE-BRAIN HEALTH */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳™׳׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¢׳™׳ ׳”׳™׳ ׳”׳—׳׳•׳ ׳׳׳•׳—</h2>
          <p className="section-lead">30% ׳׳”׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳§׳“׳© ׳׳¨׳׳™׳™׳”. ׳˜׳™׳₪׳•׳— ׳”׳¢׳™׳ ׳™׳™׳ = ׳˜׳™׳₪׳•׳— ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection14.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HORMONES & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳›׳™׳׳™׳” ׳©׳׳ ׳”׳׳× ׳׳× ׳”׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">׳”׳•׳¨׳׳•׳ ׳™׳ ׳׳ ׳¨׳§ ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳”׳’׳•׳£ ג€” ׳”׳ ׳׳©׳ ׳™׳ ׳׳× ׳”׳׳•׳₪׳ ׳©׳‘׳• ׳”׳׳•׳— ׳—׳•׳©׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection15.map((h) => (
              <div key={h.hormone} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{h.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{h.hormone}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{h.effect}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… ׳׳™׳–׳•׳: {h.balance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEASONAL WELLNESS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳™׳׳•׳× ׳¢׳•׳ ׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳¢׳ ׳”׳¢׳•׳ ׳•׳×</h2>
          <p className="section-lead">SAD, ׳©׳™׳ ׳•׳™׳•׳× ׳‘׳׳•׳¨, ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳” ג€” ׳”׳›׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection16.map((item) => (
              <div key={item.season} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{item.season}</h3>
                <p style={{ fontSize: 13, color: '#ef4444', marginBottom: 6 }}>{item.issue}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGING PREVENTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳™׳¢׳× ׳”׳–׳“׳§׳ ׳•׳× ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳”׳©׳׳¨ ׳¦׳¢׳™׳¨ ׳‘׳׳•׳—</h2>
          <p className="section-lead">6 ׳“׳‘׳¨׳™׳ ׳©׳׳•׳›׳—׳™׳ ׳׳“׳¢׳™׳× ׳׳׳ ׳•׳¢ ׳”׳–׳“׳§׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection17.map((item) => (
              <div key={item.action} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.action}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.effect}</p>
                <p style={{ fontSize: 12, color: '#22c55e', fontWeight: 600 }}>ג… {item.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANTI-INFLAMMATORY DIET */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳˜׳” ׳ ׳•׳’׳“׳× ׳“׳׳§׳×</div>
          <h2 className="section-headline">׳׳›׳ ׳ ׳›׳•׳ ג€” ׳”׳₪׳—׳× ׳“׳׳§׳× ׳׳•׳—׳™׳×</h2>
          <p className="section-lead">׳“׳׳§׳× ׳›׳¨׳•׳ ׳™׳× = ׳׳•׳— ׳›׳¨׳•׳ ׳™. ׳”׳׳–׳•׳ ׳”׳•׳ ׳”׳×׳¨׳•׳₪׳” ׳”׳¨׳׳©׳•׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection18.map((item) => (
              <div key={item.eat} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.eat}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POSTURE & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¦׳™׳‘׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳¢׳׳•׳“ ׳™׳©׳¨ ג€” ׳—׳©׳•׳‘ ׳™׳•׳×׳¨ ׳׳׳” ׳©׳—׳•׳©׳‘׳™׳</h2>
          <p className="section-lead">׳”׳¢׳׳•׳“ ׳”׳©׳“׳¨׳” ׳•׳”׳׳•׳— ׳׳—׳•׳‘׳¨׳™׳. ׳™׳¦׳™׳‘׳” ׳’׳¨׳•׳¢׳” = ׳׳•׳— ׳’׳¨׳•׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection19.map((item) => (
              <div key={item.issue} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.issue}</h3>
                <p style={{ fontSize: 13, color: '#ef4444', lineHeight: 1.6, marginBottom: 6 }}>{item.brain}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOISE & BRAIN HEALTH */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¨׳¢׳© ׳•׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳”׳¨׳¢׳© ׳©׳׳×׳” ׳׳ ׳©׳•׳׳¢ ג€” ׳”׳•׳¨׳¡ ׳׳•׳×׳</h2>
          <p className="section-lead">׳¨׳¢׳© ׳›׳¨׳•׳ ׳™, ׳’׳ ׳‘׳¨׳׳•׳× ׳ ׳׳•׳›׳•׳×, ׳₪׳•׳’׳¢ ׳‘׳§׳©׳‘, ׳‘׳–׳™׳›׳¨׳•׳, ׳•׳‘׳׳¦׳‘ ׳”׳¨׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection20.map((item) => (
              <div key={item.level} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.level}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.effect}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERMITTENT FASTING DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳•׳ ׳׳¨׳•׳•׳— ׳¢׳׳•׳§</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¨׳¢׳‘ ג€” ׳•׳”׳•׳ ׳׳•׳”׳‘ ׳׳× ׳–׳”</h2>
          <p className="section-lead">IF ׳׳ ׳¨׳§ ׳׳™׳¨׳™׳“׳” ׳‘׳׳©׳§׳. ׳”׳•׳ ׳׳©׳ ׳” ׳׳× ׳”׳›׳™׳׳™׳” ׳”׳׳•׳—׳™׳× ׳‘׳“׳¨׳›׳™׳ ׳׳₪׳×׳™׳¢׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection21.map((item) => (
              <div key={item.protocol} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.protocol}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEARING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳™׳¢׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳©׳׳¢ = ׳׳•׳—</h2>
          <p className="section-lead">׳™׳¨׳™׳“׳× ׳©׳׳™׳¢׳” ׳”׳™׳ ׳’׳•׳¨׳ ׳¡׳™׳›׳•׳ ׳׳¡׳₪׳¨ 1 ׳׳“׳׳ ׳¦׳™׳” ׳©׳׳₪׳©׳¨ ׳׳׳ ׳•׳¢. ׳”׳ ׳” ׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection22.map((item) => (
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

      {/* LIGHT THERAPY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳׳•׳¨׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳•׳¨ = ׳׳¦׳‘ ׳¨׳•׳— = ׳§׳•׳’׳ ׳™׳¦׳™׳”</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳’׳™׳‘ ׳׳׳•׳¨ ׳‘׳“׳¨׳›׳™׳ ׳׳“׳”׳™׳׳•׳×. ׳”׳ ׳” ׳׳™׳ ׳׳ ׳¦׳ ׳׳× ׳–׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection23.map((item) => (
              <div key={item.type} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.type}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.effect}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POWER NAPPING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳ ׳•׳׳•׳× ׳§׳¦׳¨׳•׳×</div>
          <h2 className="section-headline">20 ׳“׳§׳•׳× = ׳׳•׳— ׳—׳“׳©</h2>
          <p className="section-lead">׳×׳ ׳•׳׳” ׳ ׳›׳•׳ ׳” ׳׳—׳“׳©׳× ׳׳× ׳”׳׳•׳—. ׳×׳ ׳•׳׳” ׳׳ ׳ ׳›׳•׳ ׳” = groggy. ׳”׳ ׳” ׳”׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection24.map((item) => (
              <div key={item.nap} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.nap}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOUCH & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳’׳¢ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳™׳“׳™׳™׳ ׳©׳׳¨׳₪׳׳•׳×</h2>
          <p className="section-lead">׳׳’׳¢ ׳”׳•׳ ׳׳ ׳¨׳§ ׳ ׳¢׳™׳ ג€” ׳”׳•׳ ׳©׳™׳ ׳•׳™ ׳׳•׳—׳™ ׳׳׳™׳×׳™. ׳”׳ ׳” ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳”׳™׳“׳™׳™׳ ׳¢׳ ׳”׳’׳•׳£.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection25.map((item) => (
              <div key={item.touch} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.touch}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OLFACTORY BRAIN HEALTH */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳•׳© ׳”׳¨׳™׳— ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳£ ׳”׳•׳ ׳“׳¨׳ ׳׳׳•׳—</h2>
          <p className="section-lead">׳™׳¨׳™׳“׳” ׳‘׳¨׳™׳— ׳”׳™׳ ׳¡׳™׳׳ ׳׳•׳§׳“׳ ׳׳“׳׳ ׳¦׳™׳”. ׳”׳ ׳” ׳׳™׳ ׳׳©׳׳•׳¨ ׳¢׳ ׳—׳•׳© ׳”׳¨׳™׳— ג€” ׳•׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection26.map((item) => (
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

      {/* HEART-BRAIN CONNECTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳‘ ׳•׳”׳׳•׳— ג€” ׳©׳ ׳™ ׳׳™׳‘׳¨׳™׳, ׳׳¢׳¨׳›׳× ׳׳—׳×</h2>
          <p className="section-lead">׳‘׳¨׳™׳׳•׳× ׳”׳׳‘ = ׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—. 20% ׳׳”׳—׳׳¦׳ ׳©׳׳’׳™׳¢ ׳׳׳•׳— ׳׳’׳™׳¢ ׳“׳¨׳ ׳”׳׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection27.map((item) => (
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

      {/* OLFACTORY BRAIN HEALTH */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳•׳© ׳”׳¨׳™׳— ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳£ ׳”׳•׳ ׳“׳¨׳ ׳׳׳•׳—</h2>
          <p className="section-lead">׳™׳¨׳™׳“׳” ׳‘׳¨׳™׳— ׳”׳™׳ ׳¡׳™׳׳ ׳׳•׳§׳“׳ ׳׳“׳׳ ׳¦׳™׳”. ׳”׳ ׳” ׳׳™׳ ׳׳©׳׳•׳¨ ׳¢׳ ׳—׳•׳© ׳”׳¨׳™׳— ג€” ׳•׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection28.map((item) => (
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

      {/* HEART-BRAIN CONNECTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳‘ ׳•׳”׳׳•׳— ג€” ׳©׳ ׳™ ׳׳™׳‘׳¨׳™׳, ׳׳¢׳¨׳›׳× ׳׳—׳×</h2>
          <p className="section-lead">׳‘׳¨׳™׳׳•׳× ׳”׳׳‘ = ׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—. 20% ׳׳”׳—׳׳¦׳ ׳©׳׳’׳™׳¢ ׳׳׳•׳— ׳׳’׳™׳¢ ׳“׳¨׳ ׳”׳׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection29.map((item) => (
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

      {/* SUPPLEMENTS FOR BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳•׳¡׳₪׳™ ׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳ ׳×׳•׳¡׳₪׳™׳ ׳¢׳•׳–׳¨׳™׳?</h2>
          <p className="section-lead">׳׳” ׳”׳׳“׳¢ ׳׳•׳׳¨ ׳¢׳ ׳×׳•׳¡׳₪׳™׳ ׳׳§׳•׳’׳ ׳™׳¦׳™׳” ג€” ׳•׳׳” ׳׳ ׳©׳•׳•׳” ׳׳× ׳”׳›׳¡׳£.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection30.map((item) => (
              <div key={item.supp} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.supp}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.effect}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLEEP ARCHITECTURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳×׳” ׳™׳©׳?</h2>
          <p className="section-lead">׳”׳©׳™׳ ׳” ׳”׳™׳ ׳׳ ׳¨׳§ "׳›׳™׳‘׳•׳™". ׳”׳™׳ ׳׳§׳˜׳™׳‘׳¦׳™׳” ׳׳•׳¨׳›׳‘׳× ׳©׳ ׳“׳¨׳©׳× ׳׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection31.map((item) => (
              <div key={item.stage} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.stage}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.what}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN FOODS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳–׳•׳ ׳׳׳•׳—</div>
          <h2 className="section-headline">׳׳” ׳׳׳›׳•׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘ ׳˜׳•׳‘ ׳™׳•׳×׳¨?</h2>
          <p className="section-lead">׳¨׳©׳™׳׳× ׳׳–׳•׳ ׳•׳× ׳׳•׳›׳—׳™׳ ׳׳“׳¢׳™׳× ׳©׳׳¢׳׳™׳ ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳–׳™׳›׳¨׳•׳ ׳•׳§׳©׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection32.map((item) => (
              <div key={item.food} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.food}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.why}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYDRATION & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ 75% ׳׳™׳</h2>
          <p className="section-lead">׳׳™׳‘׳•׳“ ׳ ׳•׳–׳׳™׳ ׳§׳˜׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳‘׳׳•׳₪׳ ׳“׳¨׳׳˜׳™. ׳”׳ ׳” ׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection33.map((item) => (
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

      {/* GUT-BRAIN AXIS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳”׳׳¢׳™-׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳¢׳™ ׳”׳©׳ ׳™</h2>
          <p className="section-lead">90% ׳׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳ ׳•׳¦׳¨ ׳‘׳׳¢׳™׳™׳. ׳”׳׳¢׳™ ׳”׳•׳ ׳׳ ׳¨׳§ ׳¢׳™׳›׳•׳ ג€” ׳”׳•׳ ׳—׳׳§ ׳׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection34.map((item) => (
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

      {/* ENVIRONMENTAL TOXINS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳¢׳׳™׳ ׳¡׳‘׳™׳‘׳×׳™׳™׳</div>
          <h2 className="section-headline">׳׳” ׳©׳׳×׳” ׳׳ ׳¨׳•׳׳” ג€” ׳”׳•׳¨׳¡ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳—׳•׳׳¨׳™׳ ׳›׳™׳׳™׳™׳ ׳‘׳¡׳‘׳™׳‘׳” ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳”׳׳•׳—. ׳”׳ ׳” ׳׳” ׳׳“׳¢׳× ׳•׳׳™׳ ׳׳”׳’׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection35.map((item) => (
              <div key={item.toxin} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.toxin}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHT THERAPY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(250,204,21,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳¨ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳¨ ׳©׳׳ ׳”׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳¨ ׳”׳•׳ ׳׳ ׳¨׳§ ׳¨׳׳™׳™׳” ג€” ׳”׳•׳ ׳׳•׳× ׳׳¨׳›׳–׳™ ׳©׳׳•׳•׳¡׳× ׳׳× ׳”׳׳•׳—, ׳”׳©׳™׳ ׳” ׳•׳”׳׳¦׳‘ ׳¨׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection36.map((item) => (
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

      {/* POSTURE & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¦׳™׳‘׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¨׳׳© ׳¢׳ ׳”׳¦׳•׳•׳׳¨</h2>
          <p className="section-lead">׳™׳¦׳™׳‘׳” ׳’׳¨׳•׳¢׳” ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳–׳¨׳™׳׳× ׳”׳“׳, ׳”׳ ׳•׳–׳ ׳”׳׳•׳—׳™, ׳•׳”׳§׳©׳‘. ׳”׳ ׳” ׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection37.map((item) => (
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

      {/* HEARING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳™׳¢׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳–׳ ׳™׳™׳ ׳”׳ ׳“׳׳× ׳׳׳•׳—</h2>
          <p className="section-lead">׳™׳¨׳™׳“׳” ׳‘׳©׳׳™׳¢׳” ׳׳’׳‘׳™׳¨׳” ׳׳× ׳”׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳₪׳™ 5. ׳”׳ ׳” ׳׳™׳ ׳׳©׳׳•׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection38.map((item) => (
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

      {/* INTERMITTENT FASTING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳₪׳¢׳׳™׳ ג€” ׳׳ ׳׳׳›׳•׳ ׳–׳• ׳”׳×׳©׳•׳‘׳”</h2>
          <p className="section-lead">׳¦׳•׳ ׳׳™׳ ׳˜׳¨׳׳™׳˜׳ ׳˜׳™ ׳׳ ׳¨׳§ ׳׳©׳¨׳™׳₪׳× ׳©׳•׳׳. ׳’׳ ׳׳׳•׳— ׳™׳© ׳×׳•׳¢׳׳•׳× ׳׳“׳¢׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection39.map((item) => (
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

      {/* SAUNA & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳׳•׳ ׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳—׳•׳ ׳©׳׳ ׳§׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳¡׳׳•׳ ׳” ׳׳ ׳¨׳§ ׳׳¨׳’׳™׳¢׳” ג€” ׳™׳© ׳׳” ׳×׳•׳¢׳׳•׳× ׳׳•׳—׳™׳•׳× ׳׳•׳›׳—׳•׳× ׳׳“׳¢׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection40.map((item) => (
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

      {/* BREATHING TECHNIQUES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳©׳™׳׳•׳×</div>
          <h2 className="section-headline">׳”׳ ׳©׳™׳׳” ׳©׳•׳׳˜׳× ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳ ׳©׳™׳׳” = ׳”׳’׳©׳¨ ׳‘׳™׳ ׳”׳’׳•׳£ ׳׳׳•׳—. 6 ׳˜׳›׳ ׳™׳§׳•׳× ׳׳©׳׳™׳˜׳” ׳‘׳׳¦׳‘ ׳׳ ׳˜׳׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection41.map((item) => (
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

      {/* SOCIAL CONNECTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳©׳¨ ׳—׳‘׳¨׳×׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ ׳—׳‘׳¨׳×׳™ ׳׳˜׳‘׳¢׳•</h2>
          <p className="section-lead">׳‘׳™׳“׳•׳“ ׳—׳‘׳¨׳×׳™ = ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳›׳׳• ׳¢׳™׳©׳•׳. ׳§׳©׳¨ ׳׳ ׳•׳©׳™ ׳”׳•׳ ׳×׳¨׳•׳₪׳” ׳׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection42.map((item) => (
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

      {/* NATURE EXPOSURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳‘׳¢ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳˜׳‘׳¢</h2>
          <p className="section-lead">׳˜׳‘׳¢ ׳”׳•׳ ׳׳ "׳ ׳—׳׳“ ׳׳¨׳׳•׳×" ג€” ׳”׳•׳ ׳×׳¨׳•׳₪׳” ׳׳•׳›׳—׳× ׳׳׳•׳—. 20 ׳“׳§׳•׳× = ׳”׳©׳₪׳¢׳” ׳׳“׳™׳“׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection43.map((item) => (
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

      {/* TOUCH & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳’׳¢ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳™׳“׳™׳™׳ ׳׳“׳‘׳¨׳•׳× ׳¢׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳’׳¢ ׳”׳•׳ ׳”׳©׳₪׳” ׳”׳¨׳׳©׳•׳ ׳” ׳©׳ ׳”׳׳•׳—. ׳”׳•׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳•׳¨׳׳•׳ ׳™׳, ׳¨׳’׳©׳•׳×, ׳•׳׳₪׳™׳׳• ׳¢׳ ׳¦׳׳™׳—׳” ׳׳•׳—׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection44.map((item) => (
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

      {/* AROMATHERAPY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¨׳•׳׳×׳¨׳₪׳™׳” ׳׳“׳¢׳™׳×</div>
          <h2 className="section-headline">׳¨׳™׳—׳•׳× ׳©׳׳©׳ ׳™׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳¨׳™׳—׳•׳× ׳—׳•׳“׳¨׳™׳ ׳™׳©׳™׳¨׳•׳× ׳׳׳™׳׳‘׳™׳§ ׳¡׳™׳¡׳˜׳ ג€” ׳׳׳ ׳¢׳™׳‘׳•׳“ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. ׳׳₪׳§׳˜׳™׳ ׳׳“׳™׳“׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection45.map((item) => (
              <div key={item.scent} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.scent}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* NATURE & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳‘׳¢ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳—׳–׳¨׳” ׳׳˜׳‘׳¢ = ׳—׳–׳¨׳” ׳׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳×׳₪׳×׳— ׳‘׳˜׳‘׳¢. ׳¢׳™׳¨׳•׳ ׳™׳•׳× ׳׳•׳“׳¨׳ ׳™׳× = ׳׳×׳§׳₪׳× ׳§׳©׳‘ ׳׳×׳׳“׳×. ׳”׳ ׳” ׳”׳×׳¨׳•׳₪׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection46.map((item) => (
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

      {/* PETS & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳•׳× ׳׳—׳׳“ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳—׳‘׳¨ ׳¢׳ ׳׳¨׳‘׳¢ ׳¨׳’׳׳™׳™׳ = ׳׳•׳— ׳‘׳¨׳™׳ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳—׳™׳•׳× ׳׳—׳׳“ ׳׳ ׳¨׳§ ׳ ׳¢׳™׳׳•׳× ג€” ׳”׳ ׳׳©׳ ׳•׳× ׳׳× ׳”׳›׳™׳׳™׳” ׳”׳׳•׳—׳™׳× ׳©׳׳ ׳׳˜׳•׳‘׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection47.map((item) => (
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

      {/* LAUGHTER & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳—׳•׳§ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳¦׳—׳•׳§ ג€” ׳”׳×׳¨׳•׳₪׳” ׳”׳˜׳•׳‘׳” ׳‘׳™׳•׳×׳¨?</h2>
          <p className="section-lead">׳¦׳—׳•׳§ ׳”׳•׳ ׳׳ ׳¨׳§ ׳¨׳’׳© ג€” ׳”׳•׳ ׳׳ ׳’׳ ׳•׳ ׳׳•׳—׳™ ׳׳•׳¨׳›׳‘ ׳¢׳ ׳”׳©׳₪׳¢׳•׳× ׳—׳™׳•׳‘׳™׳•׳× ׳׳׳™׳×׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection48.map((item) => (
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

      {/* DIGITAL DETOX */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳’׳™׳˜׳ ׳“׳™׳˜׳•׳§׳¡</div>
          <h2 className="section-headline">׳”׳₪׳¨׳“ ׳׳”׳׳¡׳ ג€” ׳—׳‘׳¨ ׳׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳”׳×׳₪׳×׳— ׳׳׳¡׳. ׳–׳׳ ׳׳¡׳ ׳׳•׳₪׳¨׳– = ׳׳•׳— ׳׳¢׳•׳‘׳“. ׳”׳ ׳” ׳”׳×׳•׳›׳ ׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection49.map((item) => (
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

      {/* CREATIVITY & WELLNESS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳‘׳¨׳™׳׳•׳×</div>
          <h2 className="section-headline">׳¦׳•׳¨ ׳›׳“׳™ ׳׳”׳¨׳’׳™׳© ׳˜׳•׳‘</h2>
          <p className="section-lead">׳™׳¦׳™׳¨׳×׳™׳•׳× ׳”׳™׳ ׳׳ ׳¨׳§ ׳₪׳¨׳•׳“׳•׳§׳˜׳™׳‘׳™׳•׳× ג€” ׳”׳™׳ ׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳× ׳׳׳™׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection50.map((item) => (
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

      {/* SOCIAL WELLNESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳‘׳¨׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳‘׳“׳™׳“׳•׳× ׳”׳•׳¨׳¡׳× ג€” ׳—׳‘׳¨׳” ׳׳—׳™׳”</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳׳™׳‘׳¨ ׳—׳‘׳¨׳×׳™. ׳‘׳™׳“׳•׳“ ׳—׳‘׳¨׳×׳™ = ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳›׳׳• ׳¡׳•׳›׳¨׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection51.map((item) => (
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

      {/* COGNITIVE RECOVERY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳™׳§׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳×׳׳•׳©׳©</h2>
          <p className="section-lead">׳׳—׳¨׳™ ׳׳—׳׳”, ׳˜׳¨׳׳•׳׳”, ׳׳• ׳©׳—׳™׳§׳” ג€” ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳—׳–׳•׳¨. ׳”׳ ׳” ׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection52.map((item) => (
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

      {/* YOGA & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳™׳•׳’׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳™׳•׳’׳” = ׳׳™׳—׳•׳“ ׳’׳•׳£-׳ ׳₪׳©-׳׳•׳—</h2>
          <p className="section-lead">׳™׳•׳’׳” ׳”׳™׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳§׳™׳£: ׳ ׳©׳™׳׳”, ׳׳“׳™׳˜׳¦׳™׳”, ׳×׳ ׳•׳¢׳”, ׳•׳׳•׳“׳¢׳•׳× ג€” ׳”׳›׳ ׳™׳—׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection53.map((item) => (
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

      {/* COLD EXPOSURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳₪׳” ׳׳§׳•׳¨</div>
          <h2 className="section-headline">׳§׳•׳¨ ׳©׳׳¢׳™׳¨ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳§׳׳—׳× ׳§׳¨׳”, ׳©׳—׳™׳™׳” ׳‘׳§׳•׳¨, ׳׳• ׳׳׳‘׳˜׳™׳•׳× ׳§׳¨׳— ג€” ׳”׳§׳•׳¨ ׳”׳•׳ ׳׳™׳׳•׳ hormesis ׳׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection54.map((item) => (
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

      {/* HYDRATION DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳“׳¨׳¦׳™׳” ׳׳¢׳׳™׳§׳”</div>
          <h2 className="section-headline">׳׳™׳ = ׳׳•׳—</h2>
          <p className="section-lead">75% ׳׳”׳׳•׳— ׳”׳•׳ ׳׳™׳. ׳™׳¨׳™׳“׳” ׳§׳׳” ׳‘׳”׳™׳“׳¨׳¦׳™׳” = ׳™׳¨׳™׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳©׳׳¢׳•׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection55.map((item) => (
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

      {/* IRON & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳–׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳‘׳¨׳–׳ ג€” ׳׳‘׳ ׳׳ ׳™׳•׳×׳¨ ׳׳“׳™</h2>
          <p className="section-lead">׳‘׳¨׳–׳ ׳§׳¨׳™׳˜׳™ ׳-myelination, ׳“׳•׳₪׳׳™׳, ׳•׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳×. ׳—׳¡׳¨ = ׳₪׳’׳™׳¢׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳—׳׳•׳¨׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection56.map((item) => (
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

      {/* ADAPTOGENS & NOOTROPICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳₪׳˜׳•׳’׳ ׳™׳ ׳•׳ ׳•׳•׳˜׳¨׳•׳₪׳™׳§׳™׳</div>
          <h2 className="section-headline">׳˜׳‘׳¢ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳“׳₪׳˜׳•׳’׳ ׳™׳ ׳”׳ ׳¦׳׳—׳™׳ ׳©׳׳¡׳™׳™׳¢׳™׳ ׳׳׳•׳— ׳׳”׳×׳׳•׳“׳“ ׳¢׳ ׳׳×׳—. ׳ ׳•׳•׳˜׳¨׳•׳₪׳™׳§׳™׳ = ׳—׳•׳׳¨׳™׳ ׳©׳׳©׳₪׳¨׳™׳ ׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection57.map((item) => (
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

      {/* OMEGA-3 DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳׳’׳” 3 ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳©׳•׳׳ ׳©׳‘׳•׳ ׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">30% ׳׳”׳׳•׳— ׳”׳•׳ DHA. ׳׳•׳׳’׳” 3 ׳׳ ׳¨׳§ "׳˜׳•׳‘" ג€” ׳”׳•׳ ׳—׳•׳׳¨ ׳’׳׳ ׳׳׳•׳—. ׳”׳ ׳” ׳”׳₪׳¨׳˜׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection58.map((item) => (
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

      {/* GUT-BRAIN AXIS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳”׳׳¢׳™-׳׳•׳—</div>
          <h2 className="section-headline">׳”׳‘׳˜׳ ׳©׳׳ ׳׳ ׳”׳׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">90% ׳׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳ ׳•׳¦׳¨ ׳‘׳׳¢׳™׳™׳. ׳”׳׳™׳§׳¨׳•׳‘׳™׳•׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳׳¦׳‘ ׳¨׳•׳—, ׳—׳¨׳“׳”, ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection59.map((item) => (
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

      {/* HORMONES & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳›׳™׳׳™׳” ׳©׳׳ ׳”׳׳× ׳׳× ׳”׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">׳”׳•׳¨׳׳•׳ ׳™׳ ׳”׳ "׳›׳™׳•׳•׳ ׳•׳" ׳¢׳“׳™׳ ׳©׳ ׳”׳׳•׳—. ׳׳™׳–׳•׳ = ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳“׳”; ׳—׳•׳¡׳¨ ׳׳™׳–׳•׳ = ׳¢׳™׳™׳₪׳•׳× ׳•׳¢׳¨׳₪׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection60.map((item) => (
              <div key={item.hormone} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.hormone}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEASONAL BRAIN CARE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¢׳•׳ ׳×׳™׳•׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳׳× ׳”׳¢׳•׳ ׳•׳×</h2>
          <p className="section-lead">SAD, ׳¢׳™׳™׳₪׳•׳× ׳§׳™׳¥, ׳©׳™׳ ׳•׳™׳™׳ ׳‘׳׳•׳¨ ג€” ׳”׳׳•׳— ׳¨׳’׳™׳© ׳׳¡׳‘׳™׳‘׳” ׳”׳©׳ ׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection61.map((item) => (
              <div key={item.season} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.season}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳¡׳™׳¢׳•׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳ ׳¡׳™׳¢׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ג€” ׳׳˜׳•׳‘׳” ׳•׳׳¨׳¢׳”</h2>
          <p className="section-lead">׳ ׳¡׳™׳¢׳•׳× ׳₪׳•׳×׳—׳•׳× ׳׳× ׳”׳¨׳׳©. ׳׳‘׳ ׳’׳ ׳’׳•׳¨׳׳•׳× ׳-jet lag, ׳׳—׳¥, ׳•׳©׳™׳‘׳•׳© ׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection62.map((item) => (
              <div key={item.travel} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.travel}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYDRATION DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳“׳¨׳¦׳™׳” ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳׳™׳ = ׳“׳׳§ ׳׳׳•׳—</h2>
          <p className="section-lead">73% ׳׳”׳׳•׳— ׳”׳•׳ ׳׳™׳. ׳׳₪׳™׳׳• ׳™׳¨׳™׳“׳” ׳©׳ 1% ׳₪׳•׳’׳¢׳× ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”. ׳”׳ ׳” ׳”׳׳“׳¨׳™׳ ׳”׳׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection63.map((item) => (
              <div key={item.water} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.water}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CIRCADIAN RHYTHMS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳¦׳‘׳™׳ ׳׳—׳–׳•׳¨׳™׳™׳</div>
          <h2 className="section-headline">׳”׳©׳¢׳•׳ ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳׳₪׳™ ׳©׳¢׳•׳ ׳₪׳ ׳™׳׳™ ׳©׳ 24 ׳©׳¢׳•׳×. ׳¢׳‘׳•׳“׳” ׳ ׳’׳“׳• = ׳¢׳™׳™׳₪׳•׳×, ׳׳—׳׳•׳×, ׳™׳¨׳™׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection64.map((item) => (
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

      {/* BLUE LIGHT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳¨ ׳›׳—׳•׳</div>
          <h2 className="section-headline">׳”׳׳•׳™׳‘ ׳”׳׳•׳¡׳×׳¨ ׳©׳ ׳”׳©׳™׳ ׳”</h2>
          <p className="section-lead">׳׳•׳¨ ׳›׳—׳•׳ ׳׳׳¡׳›׳™׳ ׳׳“׳›׳ ׳׳׳˜׳•׳ ׳™׳ ׳•׳׳¢׳›׳‘ ׳©׳™׳ ׳”. ׳”׳ ׳” ׳”׳׳“׳¢ ׳•׳׳™׳ ׳׳”׳×׳׳•׳“׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection65.map((item) => (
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

      {/* MICROBIOME DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳§׳¨׳•׳‘׳™׳•׳ ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳—׳™׳™׳“׳§׳™׳ ׳©׳׳ ׳”׳׳™׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">100 ׳˜׳¨׳™׳׳™׳•׳ ׳—׳™׳™׳“׳§׳™׳ ׳‘׳’׳•׳£. ׳”׳ ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳׳¦׳‘ ׳¨׳•׳—, ׳—׳¨׳“׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳” ג€” ׳•׳׳₪׳™׳׳• ׳¢׳ ׳”׳—׳׳˜׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection66.map((item) => (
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

      {/* VITAMIN D & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳•׳™׳˜׳׳™׳ D ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳©׳׳© ׳©׳‘׳•׳ ׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳•׳™׳˜׳׳™׳ D ׳”׳•׳ ׳”׳•׳¨׳׳•׳ ׳¡׳˜׳¨׳•׳׳™׳“׳™ ׳©׳׳•׳©׳₪׳¢ ׳׳”׳©׳׳©. ׳—׳¡׳¨ = ׳₪׳’׳™׳¢׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳“׳™׳›׳׳•׳, ׳•׳“׳׳ ׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection67.map((item) => (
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

      {/* CHOLESTEROL & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳›׳•׳׳¡׳˜׳¨׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳›׳•׳׳¡׳˜׳¨׳•׳ ׳׳ ׳¨׳¢ ג€” ׳”׳•׳ ׳‘׳•׳ ׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">25% ׳׳”׳›׳•׳׳¡׳˜׳¨׳•׳ ׳‘׳’׳•׳£ ׳ ׳׳¦׳ ׳‘׳׳•׳—. ׳”׳•׳ ׳§׳¨׳™׳˜׳™ ׳׳׳׳‘׳¨׳ ׳•׳×, ׳”׳•׳¨׳׳•׳ ׳™׳, ׳•׳×׳§׳©׳•׳¨׳× ׳¢׳¦׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection68.map((item) => (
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

      {/* ZINC & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳¥ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳™׳ ׳¨׳ ׳©׳׳¡׳ ׳›׳¨׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳‘׳¥ ׳ ׳׳¦׳ ׳‘׳›׳׳•׳™׳•׳× ׳’׳‘׳•׳”׳•׳× ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳‘׳§׳•׳¨׳˜׳§׳¡. ׳”׳•׳ ׳§׳¨׳™׳˜׳™ ׳׳׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳, ׳•׳¨׳’׳•׳׳¦׳™׳” ׳©׳ neurotransmitters.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection69.map((item) => (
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

      {/* MAGNESIUM & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳’׳ ׳–׳™׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳™׳ ׳¨׳ ׳”׳׳¨׳’׳™׳¢ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳’׳ ׳–׳™׳•׳ ׳׳¢׳•׳¨׳‘ ׳‘-300+ ׳×׳’׳•׳‘׳•׳× ׳׳ ׳–׳™׳׳˜׳™׳•׳×. ׳—׳¡׳¨ = ׳—׳¨׳“׳”, ׳׳—׳¥, ׳‘׳¢׳™׳•׳× ׳©׳™׳ ׳”, ׳•׳₪׳’׳™׳¢׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection70.map((item) => (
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

      {/* GLYMPHATIC SYSTEM */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳× ׳”׳ ׳™׳§׳•׳™ ׳©׳ ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳×׳ ׳§׳” ׳‘׳׳™׳׳”</h2>
          <p className="section-lead">׳”-glymphatic system ׳ ׳™׳§׳” ׳׳× ׳”׳׳•׳— ׳‘׳–׳׳ ׳©׳™׳ ׳”. ׳׳¡׳™׳¨ toxins, amyloid, ׳•׳₪׳¡׳•׳׳× ׳׳˜׳‘׳•׳׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection71.map((item) => (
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

      {/* HORMONES & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳›׳™׳׳™׳” ׳©׳׳ ׳”׳׳× ׳׳× ׳”׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">׳׳¡׳˜׳¨׳•׳’׳, ׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳×׳™׳¨׳•׳§׳¡׳™׳ ג€” ׳›׳•׳׳ ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳׳‘׳ ׳” ׳•׳×׳₪׳§׳•׳“ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection72.map((item) => (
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

      {/* ENVIRONMENTAL TOXINS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳¢׳׳™׳ ׳¡׳‘׳™׳‘׳×׳™׳™׳</div>
          <h2 className="section-headline">׳׳” ׳©׳‘׳׳•׳•׳™׳¨ ׳₪׳•׳’׳¢ ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳¢׳•׳₪׳¨׳×, ׳›׳¡׳₪׳™׳×, BPA, ׳•׳–׳™׳”׳•׳ ׳׳•׳•׳™׳¨ ג€” ׳›׳•׳׳ ׳—׳•׳“׳¨׳™׳ ׳׳׳•׳— ׳•׳₪׳•׳’׳¢׳™׳ ׳‘׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection73.map((item) => (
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

      {/* INTERMITTENT FASTING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳•׳ ׳׳¨׳•׳•׳— ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳×׳ ׳׳׳•׳— ׳׳ ׳•׳— ׳׳”׳׳•׳›׳</h2>
          <p className="section-lead">׳¦׳•׳ ׳׳¨׳•׳•׳— (16:8, 5:2) ׳׳¢׳׳” BDNF, ׳׳₪׳—׳™׳× ׳“׳׳§׳×, ׳•׳׳’׳‘׳™׳¨ autophagy ג€” ׳×׳™׳§׳•׳ ׳×׳׳™ ׳‘׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection74.map((item) => (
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

      {/* COFFEE & CAFFEINE DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳₪׳” ׳•׳§׳₪׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳©׳§׳” ׳©׳׳¢׳™׳¨ ׳׳× ׳”׳¢׳•׳׳</h2>
          <p className="section-lead">90% ׳׳”׳¢׳•׳׳ ׳©׳•׳×׳” ׳§׳₪׳׳™׳. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳•׳×׳•. ׳׳‘׳ ׳™׳© ׳’׳ ׳¦׳“ ׳©׳ ׳™ ג€” ׳•׳”׳”׳‘׳“׳׳™׳ ׳‘׳™׳ ׳׳ ׳©׳™׳ ׳”׳ ׳¢׳¦׳•׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection75.map((item) => (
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

      {/* PROBIOTICS & PSYCHOBIOTICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳¨׳•׳‘׳™׳•׳˜׳™׳§׳” ׳•׳₪׳¡׳™׳›׳•׳‘׳™׳•׳˜׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳—׳™׳™׳“׳§׳™׳ ׳©׳׳¨׳’׳™׳¢׳™׳ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">Not all probiotics are equal. Specific strains affect the brain. Here is the science.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection76.map((item) => (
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

      {/* ANTI-INFLAMMATORY DIET */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳” ׳ ׳•׳’׳“׳× ׳“׳׳§׳×</div>
          <h2 className="section-headline">׳×׳׳›׳ ׳›׳“׳™ ׳׳”׳¨׳’׳™׳¢ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳“׳׳§׳× ׳›׳¨׳•׳ ׳™׳× = ׳₪׳’׳™׳¢׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×. ׳”׳×׳–׳•׳ ׳” ׳”׳›׳™ ׳—׳©׳•׳‘׳” ׳׳׳•׳— = ׳–׳• ׳©׳׳₪׳—׳™׳×׳” ׳“׳׳§׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection77.map((item) => (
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

      {/* SOCIAL CONNECTION & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳©׳¨ ׳—׳‘׳¨׳×׳™ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳‘׳“׳™׳“׳•׳× ׳”׳•׳¨׳’׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳‘׳“׳™׳“׳•׳× ׳›׳¨׳•׳ ׳™׳× = ׳¡׳™׳›׳•׳ ׳“׳•׳׳” ׳׳¢׳™׳©׳•׳§ 15 ׳¡׳™׳’׳¨׳™׳•׳× ׳‘׳™׳•׳. ׳§׳©׳¨ ׳—׳‘׳¨׳×׳™ = ׳×׳¨׳•׳₪׳” ׳—׳™׳ ׳׳™׳× ׳•׳—׳–׳§׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection78.map((item) => (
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

      {/* NATURE EXPOSURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳₪׳” ׳׳˜׳‘׳¢</div>
          <h2 className="section-headline">׳˜׳‘׳¢ = ׳×׳¨׳•׳₪׳” ׳׳׳•׳—</h2>
          <p className="section-lead">20 ׳“׳§׳•׳× ׳‘׳˜׳‘׳¢ = ׳™׳¨׳™׳“׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳©׳ 15%. ׳”׳׳•׳— ׳ ׳‘׳ ׳” ׳‘׳˜׳‘׳¢ ג€” ׳”׳•׳ ׳¢׳“׳™׳™׳ ׳¦׳¨׳™׳ ׳׳•׳×׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection79.map((item) => (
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

      {/* HEARING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳™׳¢׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳‘׳“׳× ׳©׳׳™׳¢׳” = ׳₪׳’׳¢׳× ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳©׳׳™׳¢׳” ׳׳§׳•׳™׳” = ׳¡׳™׳›׳•׳ ׳›׳₪׳•׳ ׳׳“׳׳ ׳¦׳™׳”. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳§׳׳˜ ׳©׳׳™׳¢׳×׳™ ׳›׳“׳™ ׳׳×׳₪׳§׳“. ׳”׳ ׳” ׳”׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection80.map((item) => (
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

      {/* VISION & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳׳™׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¢׳™׳ = ׳¨׳§ ׳—׳׳•׳. ׳”׳׳•׳— = ׳”׳¦׳™׳™׳¨</h2>
          <p className="section-lead">30% ׳׳”׳§׳•׳¨׳˜׳§׳¡ = ׳•׳™׳–׳•׳׳׳™. ׳”׳¨׳׳™׳™׳” ׳׳ ׳§׳•׳¨׳×׳” ׳‘׳¢׳™׳ ג€” ׳”׳™׳ ׳§׳•׳¨׳×׳” ׳‘׳׳•׳—. ׳©׳׳•׳¨ ׳¢׳ ׳”׳¢׳™׳ ׳™׳™׳ = ׳©׳׳•׳¨ ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection81.map((item) => (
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

      {/* HEARING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳™׳¢׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳‘׳“׳× ׳©׳׳™׳¢׳” = ׳₪׳’׳¢׳× ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳©׳׳™׳¢׳” ׳׳§׳•׳™׳” = ׳¡׳™׳›׳•׳ ׳›׳₪׳•׳ ׳׳“׳׳ ׳¦׳™׳”. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳§׳׳˜ ׳©׳׳™׳¢׳×׳™ ׳›׳“׳™ ׳׳×׳₪׳§׳“. ׳”׳ ׳” ׳”׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection82.map((item) => (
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

      {/* VISION & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳׳™׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¢׳™׳ = ׳¨׳§ ׳—׳׳•׳. ׳”׳׳•׳— = ׳”׳¦׳™׳™׳¨</h2>
          <p className="section-lead">30% ׳׳”׳§׳•׳¨׳˜׳§׳¡ = ׳•׳™׳–׳•׳׳׳™. ׳”׳¨׳׳™׳™׳” ׳׳ ׳§׳•׳¨׳×׳” ׳‘׳¢׳™׳ ג€” ׳”׳™׳ ׳§׳•׳¨׳×׳” ׳‘׳׳•׳—. ׳©׳׳•׳¨ ׳¢׳ ׳”׳¢׳™׳ ׳™׳™׳ = ׳©׳׳•׳¨ ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection83.map((item) => (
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

      {/* SKIN-BRAIN AXIS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(244,114,182,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳¢׳•׳¨-׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¢׳•׳¨ = ׳¨׳§׳׳× ׳׳•׳— ׳©׳ ׳₪׳¨׳¡׳” ׳¢׳ ׳”׳’׳•׳£</h2>
          <p className="section-lead">׳”׳¢׳•׳¨ ׳”׳•׳ ׳”׳׳™׳‘׳¨ ׳”׳›׳™ ׳’׳“׳•׳. ׳”׳•׳ ׳׳›׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳׳™׳™׳¦׳¨ ׳”׳•׳¨׳׳•׳ ׳™׳, ׳•׳׳“׳‘׳¨ ׳¢׳ ׳”׳׳•׳— ׳›׳ ׳”׳–׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection84.map((item) => (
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

      {/* BALANCE & VESTIBULAR SYSTEM */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳•׳•׳™ ׳׳©׳§׳ ׳•׳׳¢׳¨׳›׳× ׳”׳•׳¡׳˜׳™׳‘׳•׳׳¨׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳–׳ ׳”׳₪׳ ׳™׳׳™׳× = ׳׳₪׳×׳— ׳׳§׳•׳’׳ ׳™׳¦׳™׳”</h2>
          <p className="section-lead">׳”׳׳¢׳¨׳›׳× ׳”׳•׳¡׳˜׳™׳‘׳•׳׳¨׳™׳× ׳׳ ׳¨׳§ ׳©׳•׳׳¨׳× ׳¢׳׳™׳ ׳• ׳׳ ׳₪׳™׳׳”. ׳”׳™׳ ׳׳—׳•׳‘׳¨׳× ׳™׳©׳™׳¨׳•׳× ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳§׳©׳‘, ׳•׳׳¦׳‘ ׳¨׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection85.map((item) => (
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

      {/* FATS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳•׳׳ ׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ 60% ׳©׳•׳׳ ג€” ׳×׳ ׳׳• ׳׳× ׳”׳ ׳›׳•׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳–׳§׳•׳§ ׳׳©׳•׳׳ ׳™׳ ׳›׳“׳™ ׳׳‘׳ ׳•׳× ׳׳™׳׳׳™׳ ׳•׳׳׳‘׳¨׳ ׳•׳×. ׳׳ ׳›׳ ׳©׳•׳׳ = ׳©׳•׳•׳”. ׳™׳© ׳©׳•׳׳ ׳™׳ ׳˜׳•׳‘׳™׳ ׳•׳©׳•׳׳ ׳™׳ ׳¨׳¢׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection86.map((item) => (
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

      {/* SALT & ELECTROLYTES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳— ׳•׳׳׳§׳˜׳¨׳•׳׳™׳˜׳™׳</div>
          <h2 className="section-headline">Na+, K+, Mg2+ = ׳”׳׳•׳×׳•׳× ׳”׳—׳©׳׳׳™׳™׳ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳׳ ׳׳׳§׳˜׳¨׳•׳׳™׳˜׳™׳ ג€” ׳׳™׳ ׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”. ׳׳™׳ ׳׳•׳×׳•׳×. ׳׳™׳ ׳—׳©׳™׳‘׳”. ׳”׳׳•׳— ׳”׳•׳ ׳¡׳•׳׳׳” ׳›׳™׳׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection87.map((item) => (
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

      {/* GUT MICROBIOME DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳§׳¨׳•׳‘׳™׳•׳ ׳׳¢׳™ ג€” ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳׳¢׳™׳™׳ = ׳׳•׳— ׳©׳ ׳™</h2>
          <p className="section-lead">100 ׳˜׳¨׳™׳׳™׳•׳ ׳—׳™׳™׳“׳§׳™׳ ׳‘׳׳¢׳™׳™׳. ׳”׳ ׳׳™׳™׳¦׳¨׳™׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳, ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳׳¦׳‘ ׳¨׳•׳—, ׳•׳׳©׳ ׳™׳ ׳”׳×׳ ׳”׳’׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection88.map((item) => (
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

      {/* POSTURE & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳ ׳•׳—׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳¢׳׳•׳“ ׳©׳“׳¨׳” ׳™׳©׳¨ = ׳׳•׳— ׳—׳“ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳×׳ ׳•׳—׳” ׳׳ ׳¨׳§ ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳’׳•׳£ ג€” ׳”׳™׳ ׳׳©׳₪׳™׳¢׳” ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳׳¦׳‘ ׳”׳¨׳•׳—, ׳”׳‘׳™׳˜׳—׳•׳ ׳”׳¢׳¦׳׳™, ׳•׳”׳§׳•׳’׳ ׳™׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection89.map((item) => (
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

      {/* ZINC & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(161,161,170,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳¥ ׳•׳׳•׳—</div>
          <h2 className="section-headline">Zn2+ = ׳”׳׳×׳›׳× ׳”׳—׳©׳•׳‘׳” ׳׳׳™׳׳™׳•׳ ׳×׳”׳׳™׳›׳™׳ ׳׳•׳—׳™׳™׳</h2>
          <p className="section-lead">׳׳‘׳¥ = ׳ ׳•׳’׳“ ׳—׳׳¦׳•׳, ׳‘׳•׳ ׳” ׳—׳׳‘׳•׳ ׳™׳, ׳׳¡׳™׳™׳¢ ׳‘׳׳׳™׳“׳” ׳•׳‘׳–׳™׳›׳¨׳•׳. ׳׳—׳¡׳•׳¨ = ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳™׳¨׳•׳“׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection90.map((item) => (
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

      {/* IRON & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳–׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">Fe = ׳—׳׳¦׳ ׳׳׳•׳—. ׳׳—׳¡׳•׳¨ = ׳׳•׳— ׳¨׳¢׳‘.</h2>
          <p className="section-lead">׳‘׳¨׳–׳ = ׳”׳•׳‘׳׳× ׳—׳׳¦׳, ׳׳™׳׳׳™׳ ׳¦׳™׳”, ׳¡׳™׳ ׳×׳–׳× ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳”׳׳•׳ ׳‘׳¨׳–׳ ג€” ׳•׳¨׳’׳™׳© ׳׳׳—׳¡׳•׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection91.map((item) => (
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

      {/* HYDRATION & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳“׳¨׳¦׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳•׳— = 75% ׳׳™׳. ׳׳ ׳×׳×׳™׳™׳‘׳©.</h2>
          <p className="section-lead">׳׳₪׳™׳׳• ׳™׳¨׳™׳“׳” ׳§׳׳” ׳©׳ 1-2% ׳‘׳׳™׳ = ׳™׳¨׳™׳“׳” ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”. ׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘, ׳׳¦׳‘ ׳¨׳•׳— ג€” ׳”׳›׳ ׳׳•׳©׳₪׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection92.map((item) => (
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

      {/* VITAMIN D & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳•׳™׳˜׳׳™׳ D ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳•׳¨׳׳•׳ ׳”׳©׳׳© = ׳׳’׳ ׳¢׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳•׳™׳˜׳׳™׳ D ׳”׳•׳ ׳׳ ׳•׳™׳˜׳׳™׳ ג€” ׳”׳•׳ ׳”׳•׳¨׳׳•׳ ׳¡׳˜׳¨׳•׳׳™׳“׳™. ׳§׳•׳׳˜׳ ׳™׳ ׳‘׳׳•׳— = ׳׳™׳׳™׳•׳ ׳™׳. ׳׳—׳¡׳•׳¨ = ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳•׳“׳™׳›׳׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection93.map((item) => (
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

      {/* SAUNA & HEAT SHOCK */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳׳•׳ ׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳—׳•׳ = ׳”׳׳ ׳—׳•׳ = ׳”׳’׳ ׳” ׳׳•׳—׳™׳×</h2>
          <p className="section-lead">׳¡׳׳•׳ ׳” = ׳׳ ׳¨׳§ ׳¨׳’׳™׳¢׳”. Heat shock proteins, BDNF, ׳•׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ג€” ׳”׳׳•׳— ׳׳©׳×׳₪׳¨ ׳׳”׳—׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection94.map((item) => (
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

      {/* COLD EXPOSURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳©׳™׳₪׳” ׳׳§׳•׳¨ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳§׳•׳¨ = ׳”׳׳ ׳§׳•׳¨ = ׳׳•׳— ׳—׳–׳§ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">Wim Hof, ׳§׳¨׳—׳•׳ ׳™׳, ׳׳§׳׳—׳•׳× ׳§׳¨׳•׳× ג€” ׳”׳§׳•׳¨ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—. ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳, ׳“׳•׳₪׳׳™׳, ׳•׳©׳׳™׳˜׳” ׳׳•׳˜׳•׳ ׳•׳׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection95.map((item) => (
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

      {/* MAGNESIUM & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳’׳ ׳–׳™׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">Mg2+ = 300 ׳׳ ׳–׳™׳׳™׳. ׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳‘׳׳¢׳“׳™׳•.</h2>
          <p className="section-lead">׳׳’׳ ׳–׳™׳•׳ = ׳ ׳•׳™׳¨׳•׳₪׳¨׳•׳˜׳§׳˜׳•׳¨, ׳׳₪׳—׳™׳× ׳—׳¨׳“׳”, ׳׳©׳₪׳¨ ׳©׳™׳ ׳”, ׳•׳׳•׳ ׳¢ ׳׳™׳’׳¨׳ ׳”. ׳¨׳•׳‘ ׳”׳׳ ׳©׳™׳ = ׳׳—׳¡׳•׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection96.map((item) => (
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

      {/* CHOLESTEROL & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳•׳׳¡׳˜׳¨׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">25% ׳׳”׳›׳•׳׳¡׳˜׳¨׳•׳ ׳‘׳’׳•׳£ = ׳‘׳׳•׳—. ׳”׳•׳ ׳׳ ׳”׳׳•׳™׳‘.</h2>
          <p className="section-lead">׳”׳׳•׳— ׳¦׳¨׳™׳ ׳›׳•׳׳¡׳˜׳¨׳•׳. ׳׳™׳׳׳™׳, ׳׳׳‘׳¨׳ ׳•׳×, ׳”׳•׳¨׳׳•׳ ׳™׳ ג€” ׳”׳›׳ ׳“׳•׳¨׳© ׳›׳•׳׳¡׳˜׳¨׳•׳. ׳”׳׳™׳–׳•׳ = ׳”׳›׳™ ׳—׳©׳•׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection97.map((item) => (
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

      {/* BLUE LIGHT */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳¨ ׳›׳—׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳¡׳ ׳׳•׳ ׳¢ ׳׳׳˜׳•׳ ׳™׳. ׳”׳׳•׳— ׳—׳•׳©׳‘ ׳©׳–׳” ׳™׳•׳.</h2>
          <p className="section-lead">׳׳•׳¨ ׳›׳—׳•׳ = ׳’׳ 480nm. ׳׳¢׳›׳‘ ׳׳׳˜׳•׳ ׳™׳ ׳‘-50%. ׳©׳¢׳” ׳©׳ ׳׳¡׳ = ׳©׳¢׳× ׳—׳©׳™׳₪׳” ׳׳©׳׳©. ׳”׳׳•׳— ׳׳‘׳•׳׳‘׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection98.map((item) => (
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

      {/* ENVIRONMENTAL TOXINS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳¢׳׳™׳ ׳¡׳‘׳™׳‘׳×׳™׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳¡׳‘׳™׳‘׳” ׳¨׳¢׳™׳׳” ג€” ׳”׳׳•׳— ׳¡׳•׳‘׳</h2>
          <p className="section-lead">׳¢׳•׳₪׳¨׳×, ׳›׳¡׳₪׳™׳×, ׳׳•׳•׳™׳¨ ׳׳–׳•׳”׳, ׳₪׳׳¡׳˜׳™׳§ ג€” ׳¨׳¢׳׳™׳ ׳¡׳‘׳™׳‘׳×׳™׳™׳ ׳׳¦׳˜׳‘׳¨׳™׳ ׳‘׳׳•׳— ׳•׳₪׳•׳’׳¢׳™׳ ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳‘׳׳™׳•׳—׳“ ׳׳¦׳ ׳™׳׳“׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {wellnessSection99.map((item) => (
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

export default BrainWellnessPage


