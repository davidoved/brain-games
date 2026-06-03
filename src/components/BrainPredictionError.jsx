import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'Sensory', desc: '׳—׳™׳–׳•׳™ ׳—׳•׳©׳™ ג€” ׳׳” ׳׳¨׳׳”?', mismatch: 'surprise ג€” ׳¢׳™׳ ׳™׳™׳ ׳’׳“׳•׳׳•׳×', brain: 'primary sensory', icon: 'נ‘ן¸' },
  { name: 'Motor', desc: '׳—׳™׳–׳•׳™ ׳×׳ ׳•׳¢׳” ג€” ׳׳™׳₪׳” ׳”׳™׳“?', mismatch: 'error ג€” ׳×׳™׳§׳•׳', brain: 'cerebellum', icon: 'ג‹' },
  { name: 'Cognitive', desc: '׳¦׳™׳₪׳™׳•׳× ג€” ׳׳” ׳™׳§׳¨׳”?', mismatch: 'prediction error ג€” ׳׳•׳׳“׳™׳', brain: 'prefrontal, hippocampus', icon: 'נ§ ' },
  { name: 'Social', desc: '׳¦׳™׳₪׳™׳•׳× ׳—׳‘׳¨׳×׳™׳•׳× ג€” ׳׳” ׳™׳’׳™׳“?', mismatch: 'social surprise ג€” trust', brain: 'TPJ, mPFC', icon: 'נ₪' },
  { name: 'Precision', desc: 'confidence ג€” ׳›׳׳” ׳‘׳˜׳•׳—?', mismatch: 'uncertainty ג€” explore', brain: 'acetylcholine, noradrenaline', icon: 'ג–ן¸' },
]

export default function BrainPredictionError() {
  return (
    <BrainCard
      title="׳§׳™׳“׳•׳“ ׳—׳™׳–׳•׳™"
      subtitle="Prediction Error ג€” ׳”׳׳•׳— ׳›׳׳ ׳•׳¢ ׳—׳™׳–׳•׳™"
      icon="נ”®"
      functions={LEVELS}
      accent="teal"
    />
  )
}
