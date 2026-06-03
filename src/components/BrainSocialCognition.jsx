import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Theory of Mind', desc: '׳×׳™׳׳•׳¨׳™׳™׳× ׳”׳×׳•׳“׳¢׳”', role: 'mental state attribution', icon: 'נ§ ' },
  { name: 'Empathy', desc: '׳׳׳₪׳×׳™׳”', role: 'mirror neurons', icon: 'ג₪ן¸' },
  { name: 'Facial Recognition', desc: '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', role: 'FFA', icon: 'נ‘₪' },
  { name: 'Reputation', desc: '׳׳•׳ ׳™׳˜׳™׳', role: 'social evaluation', icon: 'ג­' }
]

export default function BrainSocialCognition() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×"
      subtitle="׳”׳‘׳ ׳× ׳׳—׳¨׳™׳."
      icon="נ₪"
      functions={ITEMS}
      accent="coral"
    />
  )
}
