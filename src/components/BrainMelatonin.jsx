import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sleep', desc: '׳©׳™׳ ׳” ג€” induction', role: 'promotes sleep onset & maintenance', icon: 'נ™' },
  { name: 'Pineal', desc: '׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳ ג€” source', role: 'synthesized from serotonin in pineal', icon: 'נ²' },
  { name: 'Circadian', desc: '׳׳—׳–׳•׳¨ ג€” 24h', role: 'regulates circadian rhythm', icon: 'ג°' },
  { name: 'Darkness', desc: '׳—׳•׳©׳ ג€” signal', role: 'production increases in darkness', icon: 'נ‘' },
  { name: 'Antioxidant', desc: '׳׳ ׳˜׳™-׳׳•׳§׳¡׳™׳“׳ ׳˜ ג€” neuroprotective', role: 'protects neurons from oxidative stress', icon: 'נ›¡ן¸' },
]

export default function BrainMelatonin() {
  return (
    <BrainCard
      title="׳׳׳˜׳•׳ ׳™׳"
      subtitle="Melatonin ג€” ׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳”."
      icon="נ™"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
