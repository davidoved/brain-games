import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Speech Prod', desc: '׳™׳™׳¦׳•׳¨ ׳“׳™׳‘׳•׳¨ ג€” motor plan', role: 'inferior frontal gyrus ג€” left', icon: 'נ—£ן¸' },
  { name: 'Broca Aphasia', desc: '׳׳₪׳–׳™׳” ג€” non-fluent', role: 'agrammatic ג€” effortful speech', icon: 'נ«' },
  { name: 'Syntax', desc: '׳×׳—׳‘׳™׳¨ ג€” grammar', role: 'sentence structure ג€” hierarchy', icon: 'נ“' },
  { name: 'Gestures', desc: '׳׳—׳•׳•׳× ג€” hand signs', role: 'motor/language overlap', icon: 'נ‘‹' },
  { name: 'Music', desc: '׳׳•׳–׳™׳§׳” ג€” rhythmic', role: 'prosody ג€” tone & cadence', icon: 'נµ' },
]

export default function BrainBrocaArea() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨ ׳‘׳¨׳•׳§׳”"
      subtitle="׳™׳™׳¦׳•׳¨ ׳”׳“׳™׳‘׳•׳¨ ג€” ׳׳•׳˜׳•׳¨׳™ ׳•׳×׳—׳‘׳™׳¨׳™."
      icon="נ—¨ן¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
