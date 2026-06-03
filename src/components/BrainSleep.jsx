import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Wakefulness', desc: '׳¢׳¨׳ ׳•׳× ׳׳׳׳”, ׳₪׳¢׳™׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳™׳¨׳‘׳™׳×', waves: 'Beta (13-30 Hz), Gamma (30-100 Hz)', function: '׳—׳©׳™׳‘׳”, ׳§׳©׳‘, ׳₪׳¢׳•׳׳”, ׳‘׳™׳¦׳•׳¢׳™׳', duration: '16 ׳©׳¢׳•׳× ׳‘׳™׳•׳', brainRegions: 'Prefrontal Cortex, Parietal, Sensory Cortices', icon: 'נ‘ן¸' },
  { name: 'N1 (׳”׳×׳¨׳“׳׳•׳×)', desc: '׳׳¢׳‘׳¨ ׳׳¢׳¨׳•׳× ׳׳©׳™׳ ׳” ג€” ׳©׳™׳ ׳” ׳§׳׳” ׳‘׳™׳•׳×׳¨', waves: 'Theta (4-7 Hz), ׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳׳™׳˜׳™׳•׳×', function: '׳”׳×׳¨׳“׳׳•׳×, ׳׳—׳©׳‘׳•׳× ׳¦׳₪׳•׳×, ׳—׳׳•׳׳•׳× ׳§׳¦׳¨׳™׳', duration: '1-7 ׳“׳§׳•׳×', brainRegions: 'Thalamus, Hypothalamus', icon: 'נ˜´' },
  { name: 'N2 (׳©׳™׳ ׳” ׳§׳׳”)', desc: '~45-55% ׳׳©׳™׳ ׳× ׳”׳׳™׳׳” ג€” ׳¨׳•׳‘ ׳”׳©׳™׳ ׳”', waves: 'Theta + Sleep Spindles (12-14 Hz) + K-Complexes', function: '׳¢׳™׳‘׳•׳“ ׳–׳™׳›׳¨׳•׳ declarative, ׳©׳׳™׳¨׳× ׳׳™׳“׳¢', duration: '10-25 ׳“׳§׳•׳× (׳׳—׳–׳•׳¨׳™׳ ׳—׳•׳–׳¨׳™׳)', brainRegions: 'Thalamus, Cortex, Hippocampus', icon: 'נ’₪' },
  { name: 'N3 (׳©׳™׳ ׳” ׳¢׳׳•׳§׳”)', desc: 'Slow Wave Sleep ג€” ׳”׳©׳™׳ ׳” ׳”׳׳©׳§׳׳× ׳‘׳™׳•׳×׳¨', waves: 'Delta (0.5-4 Hz) ג€” ׳’׳׳™׳ ׳׳™׳˜׳™׳™׳ ׳•׳’׳“׳•׳׳™׳', function: '׳©׳—׳–׳•׳¨ ׳’׳•׳£, ׳”׳₪׳¨׳©׳× GH, ׳ ׳™׳§׳•׳™ ׳¨׳¢׳׳™׳, ׳—׳¡׳™׳ ׳•׳×', duration: '20-40 ׳“׳§׳•׳× (׳₪׳•׳—׳× ׳¢׳ ׳”׳’׳™׳)', brainRegions: 'Frontal Cortex, Thalamus, Hypothalamus', icon: 'נ™' },
  { name: 'REM (׳—׳׳•׳׳•׳×)', desc: 'Rapid Eye Movement ג€” ׳©׳™׳ ׳” "׳׳”׳₪׳›׳ ׳™׳×"', waves: 'Theta + Beta (׳“׳•׳׳” ׳׳¢׳¨׳•׳×!) ג€” ׳׳•׳— ׳₪׳¢׳™׳', function: '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳™, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳–׳™׳›׳¨׳•׳ procedural, ׳¨׳’׳•׳׳¦׳™׳” ׳׳¦׳‘ ׳¨׳•׳—', duration: '10-60 ׳“׳§׳•׳× (׳׳×׳׳¨׳ ׳‘׳׳—׳–׳•׳¨׳™׳ ׳׳׳•׳—׳¨׳™׳)', brainRegions: 'Amygdala, Hippocampus, Visual Cortex', icon: 'נ’­' },
  { name: 'Ultra Short Sleep', desc: '׳ ׳׳ ׳•׳ ׳©׳ 30 ׳©׳ ׳™׳•׳× ג€” ׳׳™׳§׳¨׳•-׳©׳™׳ ׳”', waves: 'Theta bursts', function: '׳”׳×׳׳•׳©׳©׳•׳× ׳׳”׳™׳¨׳”, ׳׳ ׳™׳¢׳× ׳׳™׳§׳¨׳•-׳©׳™׳ ׳•׳× ׳׳ ׳¨׳¦׳•׳ ׳™׳•׳×', duration: '20-30 ׳©׳ ׳™׳•׳×', brainRegions: 'Thalamus', icon: 'ג±ן¸' },
  { name: 'Circadian Rhythm', desc: '׳׳—׳–׳•׳¨ ׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ~24 ׳©׳¢׳•׳×', waves: '׳”׳•׳¨׳׳•׳ ׳׳™ ג€” Cortisol (׳‘׳•׳§׳¨), Melatonin (׳׳™׳׳”)', function: '׳¡׳™׳ ׳›׳¨׳•׳ ׳’׳•׳£-׳¡׳‘׳™׳‘׳”, ׳×׳™׳׳•׳ ׳₪׳¢׳™׳׳•׳™׳•׳×', duration: '24 ׳©׳¢׳•׳×', brainRegions: 'Suprachiasmatic Nucleus (SCN)', icon: 'נ•' },
  { name: 'Ultradian Rhythm', desc: '׳׳—׳–׳•׳¨׳™׳ ׳§׳¦׳¨׳™׳ (90 ׳“׳§׳•׳×) ׳©׳ ׳¢׳™׳¨׳ ׳•׳× ׳•׳©׳™׳ ׳”', waves: '׳׳©׳×׳ ׳”', function: '׳‘׳™׳¦׳•׳¢׳™׳ ׳׳™׳˜׳‘׳™׳™׳ ׳‘"׳©׳™׳׳™׳" ׳©׳ ׳”׳¢׳™׳¨׳ ׳•׳×', duration: '~90 ׳“׳§׳•׳×', brainRegions: 'SCN, Reticular Formation', icon: 'נ“ˆ' },
  { name: 'Glymphatic System', desc: '׳׳¢׳¨׳›׳× ׳ ׳™׳§׳•׳™ ׳”׳׳•׳— ג€” ׳₪׳¢׳™׳׳” ׳‘׳¢׳™׳§׳¨ ׳‘-N3', waves: 'Slow Wave Sleep', function: '׳”׳¡׳¨׳× Amyloid-־², Tau, ׳•׳¨׳¢׳׳™׳ ׳׳•׳—׳™׳™׳', duration: '׳₪׳¢׳™׳ ׳‘׳׳”׳׳ N3', brainRegions: '׳›׳ ׳”׳׳•׳— ג€” Astrocytes', icon: 'נ§¹' },
  { name: 'Sleep Spindles', desc: '׳₪׳¢׳™׳׳•׳× ׳—׳©׳׳׳™׳•׳× ׳§׳¦׳¨׳•׳× ׳‘-N2', waves: '12-14 Hz bursts ׳©׳ 0.5-2 ׳©׳ ׳™׳•׳×', function: '׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳–׳™׳›׳¨׳•׳, ׳”׳’׳ ׳” ׳¢׳ ׳©׳™׳ ׳”', duration: '׳׳—׳–׳•׳¨׳™׳ ׳¨׳‘׳™׳ ׳‘-N2', brainRegions: 'Thalamus ג†” Cortex', icon: 'ג¡' },
  { name: 'K-Complex', desc: '׳’׳ ׳—׳©׳׳׳™ ׳’׳“׳•׳ ׳‘-N2 ג€” ׳”׳’׳ ׳” ׳¢׳ ׳©׳™׳ ׳”', waves: '׳’׳ ׳©׳׳™׳׳™ ׳’׳“׳•׳ ׳׳—׳“', function: '׳“׳™׳›׳•׳™ ׳×׳’׳•׳‘׳” ׳׳’׳™׳¨׳•׳™׳™׳, ׳¢׳™׳‘׳•׳“ ׳–׳™׳›׳¨׳•׳', duration: '׳₪׳¢׳ ׳‘׳“׳§׳” ׳‘-N2', brainRegions: 'Frontal Cortex', icon: 'ג›°ן¸' },
  { name: 'Memory Consolidation', desc: '׳”׳¢׳‘׳¨׳× ׳–׳™׳›׳¨׳•׳ ׳׳§׳¦׳¨ ׳׳׳¨׳•׳', waves: 'N2 + N3 + REM', function: 'Stabilization ג†’ Integration ג†’ Generalization', duration: '׳‘׳׳”׳׳ ׳”׳׳™׳׳” ׳›׳•׳׳•', brainRegions: 'Hippocampus ג†” Cortex', icon: 'נ§ ' },
  { name: 'Sleep Debt', desc: '׳—׳•׳‘ ׳©׳™׳ ׳” ׳׳¦׳˜׳‘׳¨ ג€” ׳׳ ׳ ׳™׳×׳ "׳׳©׳׳" ׳‘׳‘׳× ׳׳—׳×', waves: '׳₪׳’׳™׳¢׳” ׳‘-Slow Wave Sleep', function: '׳₪׳’׳™׳¢׳” ׳‘׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳, ׳׳˜׳‘׳•׳׳™׳–׳, ׳—׳¡׳™׳ ׳•׳×', duration: '׳¦׳˜׳‘׳¨ ׳׳׳•׳¨׳ ׳™׳׳™׳', brainRegions: 'PFC, Hippocampus', icon: 'נ˜µ' },
  { name: 'Social Jetlag', desc: '׳”׳₪׳¨׳© ׳‘׳™׳ ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳׳©׳¢׳•׳ ׳—׳‘׳¨׳×׳™', waves: '׳”׳₪׳¨׳¢׳” ׳‘-Circadian', function: '׳¢׳™׳™׳₪׳•׳×, ׳“׳™׳›׳׳•׳, ׳¢׳׳™׳™׳” ׳‘׳׳©׳§׳, ׳¡׳•׳›׳¨׳×', duration: '׳©׳‘׳•׳¢׳™ ג€” ׳¡׳•׳₪׳™ ׳©׳‘׳•׳¢ vs. ׳™׳׳™ ׳¢׳‘׳•׳“׳”', brainRegions: 'SCN', icon: 'נ“…' },
  { name: 'Insomnia', desc: '׳§׳•׳©׳™ ׳‘׳”׳™׳¨׳“׳׳•׳× ׳׳• ׳©׳׳™׳¨׳” ׳¢׳ ׳©׳™׳ ׳”', waves: '׳₪׳¢׳™׳׳•׳× ׳§׳•׳¨׳˜׳™׳§׳׳™׳× ׳’׳‘׳•׳”׳”, Cortisol ׳׳•׳’׳‘׳¨', function: '׳¢׳™׳™׳₪׳•׳× ׳™׳•׳, ׳—׳¨׳“׳”, ׳“׳™׳›׳׳•׳, ׳₪׳’׳™׳¢׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', duration: '>3 ׳׳™׳׳•׳× ׳‘׳©׳‘׳•׳¢ ׳׳׳©׳ >3 ׳—׳•׳“׳©׳™׳', brainRegions: 'PFC, Amygdala, Hypothalamus', icon: 'נ˜°' },
  { name: 'Sleep Apnea', desc: '׳”׳₪׳¡׳§׳•׳× ׳ ׳©׳™׳׳” ׳—׳•׳–׳¨׳•׳× ׳‘׳©׳™׳ ׳”', waves: '׳”׳×׳¢׳•׳¨׳¨׳•׳™׳•׳× ׳—׳•׳–׳¨׳•׳× ׳-Snor arousal', function: '׳₪׳’׳™׳¢׳” ׳‘׳–׳™׳›׳¨׳•׳, ׳™׳×׳¨ ׳׳—׳¥ ׳“׳, ׳¡׳™׳›׳•׳ ׳§׳¨׳“׳™׳•׳•׳¡׳§׳•׳׳¨׳™', duration: '5-30+ ׳׳™׳¨׳•׳¢׳™׳ ׳‘׳©׳¢׳”', brainRegions: 'Brainstem, Hypoglossal nucleus', icon: 'נ˜®' },
  { name: 'Lucid Dreaming', desc: '׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳× ׳‘׳–׳׳ ׳—׳׳•׳', waves: 'REM + ׳₪׳¢׳™׳׳•׳× ׳§׳“׳-׳׳¦׳—׳™׳×', function: '׳©׳׳™׳˜׳” ׳‘׳—׳׳•׳, ׳˜׳™׳₪׳•׳ ׳‘-PTSD, ׳™׳¦׳™׳¨׳×׳™׳•׳×', duration: '׳—׳׳§ ׳׳”-REM (~20% ׳׳”׳׳ ׳©׳™׳ ׳‘׳׳•׳₪׳ ׳§׳‘׳•׳¢)', brainRegions: 'DLPFC + REM networks', icon: 'ג¨' },
  { name: 'Hypnagogia', desc: '׳׳¦׳‘ ׳‘׳™׳ ׳¢׳¨׳•׳× ׳׳©׳™׳ ׳” ג€” ׳”׳–׳™׳•׳× ׳§׳׳•׳×', waves: 'Theta ג†’ Alpha transition', function: '׳×׳•׳‘׳ ׳•׳× ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×, ׳—׳׳•׳׳•׳× ׳§׳¦׳¨׳™׳', duration: '׳“׳§׳•׳× ׳¡׳₪׳•׳¨׳•׳×', brainRegions: 'Visual Cortex, Temporal', icon: 'נ€' },
  { name: 'Hypnopompia', desc: '׳׳¦׳¢׳“ ׳‘׳™׳ ׳©׳™׳ ׳” ׳׳¢׳¨׳•׳× ג€” ׳”׳–׳™׳•׳× ׳‘׳§׳™׳׳”', waves: 'Theta ג†’ Alpha ג†’ Beta', function: '׳–׳™׳›׳¨׳•׳ ׳—׳׳•׳׳•׳×, ׳׳¢׳‘׳¨ ׳׳¢׳¨׳ ׳•׳×', duration: '׳“׳§׳•׳× ׳¡׳₪׳•׳¨׳•׳×', brainRegions: 'Visual Cortex, PFC', icon: 'נ…' },
  { name: 'Power Nap', desc: '׳ ׳׳ ׳•׳ ׳§׳¦׳¨ (10-20 ׳“׳§׳•׳×) ׳׳¨׳¢׳ ׳•׳ ׳׳™׳™׳“׳™', waves: 'N1-N2', function: '׳¨׳¢׳ ׳•׳ ׳§׳©׳‘, ׳©׳™׳₪׳•׳¨ ׳׳¦׳‘ ׳¨׳•׳—, ׳׳׳ inertia', duration: '10-20 ׳“׳§׳•׳×', brainRegions: 'PFC, Thalamus', icon: 'ג˜€ן¸' },
  { name: 'Full-Cycle Nap', desc: '׳ ׳׳ ׳•׳ ׳©׳ 90 ׳“׳§׳•׳× ג€” ׳׳—׳–׳•׳¨ ׳©׳׳', waves: 'N1ג†’N2ג†’N3ג†’REM', function: '׳–׳™׳›׳¨׳•׳, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳”׳×׳׳•׳©׳©׳•׳× ׳׳׳׳”', duration: '90 ׳“׳§׳•׳×', brainRegions: '׳›׳ ׳”׳׳•׳—', icon: 'נ”„' },
  { name: 'Sleep Hygiene', desc: '׳”׳¨׳’׳׳™ ׳©׳™׳ ׳” ׳×׳•׳׳›׳™ ׳׳™׳›׳•׳×', waves: 'N/A', function: '׳׳™׳›׳•׳× ׳©׳™׳ ׳” ׳׳©׳•׳₪׳¨׳×, Circadian ׳¡׳™׳ ׳›׳¨׳•׳', duration: '׳™׳•׳׳™׳•׳׳™', brainRegions: 'SCN, Habits', icon: 'נ›ן¸' },
  { name: 'Sleep Paralysis', desc: '׳”׳×׳¢׳•׳¨׳¨׳•׳× ׳¢׳ ׳©׳™׳×׳•׳§ ׳’׳•׳£ ג€” REM intrusion', waves: 'REM ׳׳•׳—׳׳©', function: '׳”׳₪׳¨׳¢׳” ׳©׳›׳™׳—׳” (~8% ׳׳”׳׳•׳›׳׳•׳¡׳™׳”)', duration: '׳“׳§׳•׳×', brainRegions: 'Pons, Motor Cortex', icon: 'נ˜¶' },
  { name: 'Somnambulism', desc: '׳”׳׳™׳›׳” ׳‘׳©׳™׳ ׳” ג€” N3 related', waves: 'Delta ג€” ׳׳•׳— "׳™׳©׳" ׳׳‘׳ ׳’׳•׳£ ׳₪׳¢׳™׳', function: '׳׳¡׳•׳›׳ ג€” ׳₪׳’׳™׳¢׳•׳×, ׳׳™׳ ׳–׳™׳›׳¨׳•׳ ׳׳׳—׳¨ ׳׳›׳', duration: '5-15 ׳“׳§׳•׳×', brainRegions: 'Motor Cortex, Cerebellum (׳₪׳¢׳™׳׳™׳ ׳‘-N3)', icon: 'נ¶' },
]

export default function BrainSleep() {
  return (
    <BrainCard
      title="׳©׳™׳ ׳” ׳•׳”׳׳•׳—"
      subtitle="׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳‘׳–׳׳ ׳©׳™׳ ׳”"
      icon="נ™"
      functions={STAGES}
      accent="coral"
    />
  )
}
