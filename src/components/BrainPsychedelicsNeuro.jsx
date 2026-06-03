import BrainCard from './BrainCard'

const SUBSTANCES = [
  { name: 'Psilocybin', target: '5-HT2A receptors', effect: 'DMN down ג€” ego dissolution', use: '׳“׳™׳›׳׳•׳, ׳—׳¨׳“׳”', icon: 'נ„' },
  { name: 'LSD', target: '5-HT2A widespread', effect: 'entropic brain ג€” ׳’׳׳™׳©׳•׳×', use: '׳׳—׳§׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', icon: 'נ’§' },
  { name: 'MDMA', target: 'serotonin release', effect: '׳׳׳₪׳×׳™׳” ג€” trauma processing', use: 'PTSD ג€” FDA breakthrough', icon: 'ג₪ן¸' },
  { name: 'Ketamine', target: 'NMDA antagonist', effect: 'rapid antidepressant ג€” 24h', use: '׳“׳™׳›׳׳•׳ ׳˜׳™׳₪׳•׳׳™', icon: 'ג¡' },
  { name: 'DMT', target: '5-HT2A ג€” intense', effect: 'near-death experience', use: '׳׳—׳§׳¨ ׳×׳•׳“׳¢׳”', icon: 'נ€' },
]

export default function BrainPsychedelicsNeuro() {
  return (
    <BrainCard
      title="׳₪׳¡׳™׳›׳“׳׳™׳ ׳•׳׳•׳—"
      subtitle="׳©׳™׳ ׳•׳™ ׳×׳•׳“׳¢׳” ג€” ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳•׳˜׳™׳₪׳•׳"
      icon="נˆ"
      functions={SUBSTANCES}
      accent="accent"
    />
  )
}
