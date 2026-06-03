import BrainCard from './BrainCard'

const CONDITIONS = [
  { name: 'Intentional', desc: '׳›׳•׳•׳ ׳” ג†’ ׳₪׳¢׳•׳׳” ג†’ ׳×׳•׳¦׳׳”', brain: 'prefrontal ג†’ motor', result: 'agency ג€” "׳׳ ׳™ ׳¢׳©׳™׳×׳™"', icon: 'ג…' },
  { name: 'External', desc: '׳”׳™׳₪׳ ׳•׳–׳”, coercion ג€” ׳׳ ׳׳ ׳™', brain: 'prefrontal muted', result: 'no agency ג€” "׳”׳•׳ ׳¢׳©׳”"', icon: 'ג' },
  { name: 'Illusion', desc: 'causal overestimation', brain: 'intentional binding', result: '"׳׳ ׳™ ׳’׳¨׳" ׳’׳ ׳›׳©׳׳', icon: 'נ˜µ' },
  { name: 'Delay', desc: '׳₪׳¢׳¨ ׳–׳׳ ׳׳₪׳¨ agency', brain: 'temporal prediction', result: '100ms ג†’ still agency', icon: 'ג±ן¸' },
  { name: 'Pathology', desc: 'alien hand ג€” ׳™׳“ ׳–׳¨׳”', brain: 'parietal damage', result: 'hand acts alone', icon: 'נ–ן¸' },
]

export default function BrainAgencySense() {
  return (
    <BrainCard
      title="׳×׳—׳•׳©׳× ׳¡׳׳›׳•׳×"
      subtitle="Sense of Agency ג€” ׳׳ ׳™ ׳¢׳©׳™׳×׳™"
      icon="נ¯"
      functions={CONDITIONS}
      accent="teal"
    />
  )
}
