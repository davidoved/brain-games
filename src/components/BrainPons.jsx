import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Bridge', desc: '׳’׳©׳¨ ג€” Pons', role: 'connects cortex ג†” cerebellum', icon: 'נ‰' },
  { name: 'Sleep', desc: '׳©׳™׳ ׳” ג€” REM generator', role: 'pontine-geniculate-occipital', icon: 'נ’₪' },
  { name: 'Breathing', desc: '׳ ׳©׳™׳׳” ג€” centers', role: 'apneustic + pneumotaxic', icon: 'נ«' },
  { name: 'Face', desc: '׳₪׳ ׳™׳ ג€” sensation/move', role: 'trigeminal nucleus ג€” CN V-VIII', icon: 'נ˜¶' },
  { name: 'LC', desc: '׳ocus coeruleus ג€” NE', role: ' arousal ג€” stress ג€” anxiety', icon: 'נ”µ' },
]

export default function BrainPons() {
  return (
    <BrainCard
      title="׳”׳’׳©׳¨"
      subtitle="׳’׳©׳¨ ׳”׳׳™׳“׳¢ ג€” ׳©׳™׳ ׳”, ׳ ׳©׳™׳׳”, ׳₪׳ ׳™׳."
      icon="נ‰"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
