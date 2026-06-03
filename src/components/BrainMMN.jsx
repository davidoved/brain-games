import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'MMN', desc: 'Mismatch Negativity', latency: '100-250ms', icon: 'נ‘‚' },
  { name: 'Pre-attentive', desc: '׳׳₪׳ ׳™ ׳׳•׳“׳¢׳•׳×', meaning: '׳׳•׳˜׳•׳׳˜׳™', icon: 'נ”®' },
  { name: 'Auditory', desc: '׳©׳׳™׳¢׳×׳™', example: '׳¦׳׳™׳ ׳©׳•׳ ׳” ׳‘׳¡׳“׳¨׳”', icon: 'נ””' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳—׳•׳©׳™', model: 'trace theory', icon: 'נ§ ' },
  { name: 'Schizophrenia', desc: 'MMN ׳׳•׳§׳˜׳', finding: '׳’׳™׳׳•׳™ ׳׳•׳§׳“׳', icon: 'ג ן¸' },
]

export default function BrainMMN() {
  return (
    <BrainCard
      title="MMN"
      subtitle="׳”׳׳•׳— ׳©׳•׳׳¢ ׳”׳›׳ ג€” ׳’׳ ׳›׳©׳׳ ׳׳•׳“׳¢"
      icon="נ‘‚"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
