import BrainCard from './BrainCard'

const SCENARIOS = [
  { name: '׳×׳’׳׳•׳ ׳¦׳₪׳•׳™', dopamine: '׳ ׳׳•׳', desc: '׳›׳‘׳¨ ׳™׳•׳“׳¢׳™׳ ג€” ׳׳ ׳׳₪׳×׳™׳¢', color: '#a855f7' },
  { name: '׳×׳’׳׳•׳ ׳׳ ׳¦׳₪׳•׳™', dopamine: '׳’׳‘׳•׳”', desc: '׳”׳₪׳×׳¢׳” ׳ ׳¢׳™׳׳”!', color: '#10b981' },
  { name: '׳¦׳™׳₪׳™׳™׳” ׳©׳ ׳›׳–׳‘׳”', dopamine: '׳ ׳׳•׳', desc: '׳—׳™׳›׳™׳ ׳• ׳•׳׳ ׳§׳™׳‘׳׳ ׳•', color: '#ef4444' },
  { name: '׳¦׳™׳₪׳™׳™׳” + ׳×׳’׳׳•׳', dopamine: '׳’׳‘׳•׳”', desc: '׳”׳¦׳™׳₪׳™׳™׳” ׳¢׳¦׳׳” ׳׳¢׳ ׳’׳×', color: '#f59e0b' },
]

export default function BrainRewardPrediction() {
  return (
    <BrainCard
      title="׳©׳’׳™׳׳× ׳—׳™׳–׳•׳™ ׳×׳’׳׳•׳"
      subtitle="׳“׳•׳₪׳׳™׳ = ׳”׳₪׳×׳¢׳”, ׳׳ ׳×׳’׳׳•׳"
      icon="נ°"
      functions={SCENARIOS}
      accent="success"
    />
  )
}
