import BrainCard from './BrainCard'

const STAGES = [
  { name: 'N1 ג€” ׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”', duration: '1-5 ׳“׳§׳•׳×', percent: '5%', waves: 'Theta (4-7 Hz)', desc: '׳׳¢׳‘׳¨ ׳¢׳¨׳ ׳•׳×ג†’׳©׳™׳ ׳”. hypnic jerk ׳׳₪׳©׳¨׳™. ׳§׳ ׳׳”׳×׳¢׳•׳¨׳¨.', func: '׳׳¢׳‘׳¨, ׳׳ ׳©׳™׳ ׳” ׳׳׳™׳×׳™׳×', icon: 'נ˜´' },
  { name: 'N2 ג€” ׳©׳™׳ ׳” ׳§׳׳”', duration: '10-25 ׳“׳§׳•׳×', percent: '45-55%', waves: 'Sleep spindles + K-complexes', desc: 'spindles ׳׳’׳ ׳™׳ ׳¢׳ ׳”׳©׳™׳ ׳” ׳׳’׳™׳¨׳•׳™׳™׳ ׳—׳™׳¦׳•׳ ׳™׳™׳. K-complexes = arousal suppression.', func: 'memory consolidation, sensory gating', icon: 'נ’₪' },
  { name: 'N3 ג€” ׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', duration: '20-40 ׳“׳§׳•׳×', percent: '15-25%', waves: 'Delta (0.5-4 Hz)', desc: ' hardest ׳׳”׳×׳¢׳•׳¨׳¨. ׳’׳׳’׳•׳ ׳¢׳™׳ ׳™׳™׳ ׳׳™׳˜׳™. Growth hormone ׳׳©׳•׳—׳¨׳¨.', func: 'physical restoration, immune function, growth', icon: 'נ' },
  { name: 'REM ג€” ׳©׳™׳ ׳” ׳׳”׳™׳¨׳”', duration: '10-60 ׳“׳§׳•׳×', percent: '20-25%', waves: 'Beta-like (desynchronized)', desc: 'Atonia = ׳©׳™׳×׳•׳§ ׳©׳¨׳™׳¨׳™׳. ׳—׳׳•׳׳•׳×. ׳“׳•׳₪׳§ ׳•׳ ׳©׳™׳׳” ׳׳ ׳¨׳’׳•׳׳¨׳™׳™׳. Brain = ׳¢׳¨.', func: 'emotional regulation, creative problem solving, memory', icon: 'נ‘ן¸' },
]

export default function BrainSleepStagesDetailed() {
  return (
    <BrainCard
      title="׳©׳׳‘׳™ ׳”׳©׳™׳ ׳” ׳”׳׳₪׳•׳¨׳˜׳™׳"
      subtitle="N1, N2, N3, REM ג€” ׳׳” ׳§׳•׳¨׳” ׳‘׳›׳ ׳©׳׳‘ ׳•׳׳׳” ׳–׳” ׳—׳©׳•׳‘."
      icon="נ™"
      functions={STAGES}
      accent="primary"
    />
  )
}
