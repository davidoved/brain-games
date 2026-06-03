import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Moral', desc: '׳©׳™׳₪׳•׳˜ ׳׳•׳¡׳¨׳™', areas: 'vmPFC, amygdala, insula', icon: 'ג–ן¸' },
  { name: 'Dilemma', desc: '׳“׳™׳׳׳•׳× ׳׳•׳¡׳¨׳™׳•׳×', example: '׳”׳׳ ׳׳”׳§׳¨׳™׳‘ ׳׳—׳“ ׳›׳“׳™ ׳׳”׳¦׳™׳ ׳—׳׳™׳©׳”?', icon: 'ג“' },
  { name: 'Emotion', desc: '׳¨׳’׳© ׳׳•׳ ׳”׳’׳™׳•׳', debate: 'Haidt vs. Kohlberg', icon: 'נ’­' },
  { name: 'TMS', desc: 'TMS ׳-mPFC', result: '׳₪׳—׳•׳× utilitarian', icon: 'ג¡' },
  { name: 'Culture', desc: '׳×׳¨׳‘׳•׳×', effect: '׳׳•׳¡׳¨ ׳™׳—׳¡׳™', icon: 'נ' },
]

export default function BrainMoralCognition() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳•׳¡׳¨׳™׳×"
      subtitle="׳”׳׳•׳— ׳©׳•׳₪׳˜ ׳ ׳›׳•׳ ׳•׳׳ ׳ ׳›׳•׳"
      icon="ג–ן¸"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
