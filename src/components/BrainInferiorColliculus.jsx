import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sound Localize', desc: '׳׳™׳§׳•׳ ׳¦׳׳™׳ ג€” ITD/ILD', role: 'interaural time + level diff', icon: 'נ“' },
  { name: 'Startle', desc: '׳”׳×׳—׳׳× ג€” acoustic reflex', role: 'giant neurons ג€” fast pathway', icon: 'נ’¥' },
  { name: 'Pitch', desc: '׳’׳•׳‘׳” ׳¦׳׳™׳ ג€” tonotopy', role: 'frequency map ג€” organized', icon: 'נµ' },
  { name: 'Echolocation', desc: '׳”׳“ ׳׳™׳§׳•׳ ג€” bats/dolphins', role: 'processing delay ג€” distance', icon: 'נ¦‡' },
  { name: 'Noise Filter', desc: '׳¡׳™׳ ׳•׳ ׳¨׳¢׳© ג€” cocktail party', role: 'foreground/background separation', icon: 'נ”‡' },
]

export default function BrainInferiorColliculus() {
  return (
    <BrainCard
      title="׳”׳’׳‘׳¢׳•׳ ׳”׳×׳—׳×׳•׳"
      subtitle="׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳” ג€” ׳׳™׳§׳•׳, ׳’׳•׳‘׳”, ׳”׳“."
      icon="נ”"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
