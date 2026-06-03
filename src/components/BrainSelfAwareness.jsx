import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'Corporeal', desc: 'body ownership ג€” ׳–׳” ׳”׳’׳•׳£ ׳©׳׳™', test: 'rubber hand illusion', loss: 'asomatognosia', icon: 'נ¦¶' },
  { name: 'Agency', desc: 'sense of control ג€” ׳׳ ׳™ ׳’׳¨׳', test: 'intentional binding', loss: 'alien hand', icon: 'ג‹' },
  { name: 'Narrative', desc: 'autobiography ג€” ׳¡׳™׳₪׳•׳¨ ׳—׳™׳™', test: 'autobiographical memory', loss: 'retrograde amnesia', icon: 'נ“–' },
  { name: 'Reflective', desc: 'metacognition ג€” ׳—׳©׳™׳‘׳” ׳¢׳ ׳¢׳¦׳׳™', test: 'confidence ratings', loss: 'anosognosia', icon: 'נ₪”' },
  { name: 'Social', desc: 'self in relation ג€” ׳׳¨׳׳” ׳—׳‘׳¨׳×׳™', test: 'theory of mind', loss: 'autism spectrum', icon: 'נ₪' },
]

export default function BrainSelfAwareness() {
  return (
    <BrainCard
      title="׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×"
      subtitle="׳©׳›׳‘׳•׳× ׳©׳ ׳׳ ׳™"
      icon="נ×"
      functions={LEVELS}
      accent="teal"
    />
  )
}
