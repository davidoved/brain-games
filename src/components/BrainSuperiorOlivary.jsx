import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sound', desc: '׳©׳׳™׳¢׳” ג€” localization', role: 'first nucleus for binaural processing', icon: 'נ‘‚' },
  { name: 'Lateral', desc: '׳¦׳“׳™ ג€” LSO', role: 'interaural intensity differences', icon: 'ג†”ן¸' },
  { name: 'Medial', desc: '׳×׳™׳›׳•׳ ג€” MSO', role: 'interaural time differences', icon: 'ג±ן¸' },
  { name: 'Reflex', desc: '׳¨׳₪׳׳§׳¡ ג€” stapedial', role: 'middle ear muscle reflex', icon: 'נ’¥' },
  { name: 'Inhibit', desc: '׳”׳¢׳›׳‘׳” ג€” lateral', role: 'lateral inhibition sharpens sound localization', icon: 'נ¯' },
]

export default function BrainSuperiorOlivary() {
  return (
    <BrainCard
      title="׳”׳’׳•׳£ ׳”׳¢׳׳™׳•׳ ׳”׳׳¢׳•׳’׳"
      subtitle="Superior Olivary Complex ג€” ׳׳™׳×׳•׳¨ ׳׳§׳•׳¨ ׳¦׳׳™׳."
      icon="נ”"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
