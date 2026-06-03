import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Visual', desc: '׳¨׳׳™׳™׳” ג€” recognition', role: 'visual recognition & word processing', icon: 'נ‘ן¸' },
  { name: 'Dreaming', desc: '׳—׳׳•׳׳•׳× ג€” activation', role: 'highly active during REM sleep', icon: 'נ’₪' },
  { name: 'Encoding', desc: '׳§׳™׳“׳•׳“ ג€” memory', role: 'involved in memory encoding', icon: 'נ§ ' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” ventral', role: 'ventral occipital-temporal region', icon: 'נ“' },
  { name: 'Synesthesia', desc: '׳¡׳™׳ ׳¡׳×׳–׳™׳” ג€” grapheme', role: 'grapheme-color synesthesia', icon: 'נˆ' },
]

export default function BrainLingualGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳׳©׳•׳ ׳™"
      subtitle="Lingual Gyrus ג€” ׳¨׳׳™׳™׳”, ׳—׳׳•׳׳•׳× ׳•׳–׳™׳›׳¨׳•׳."
      icon="נ‘…"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
