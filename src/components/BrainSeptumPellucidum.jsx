import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Septal', desc: '׳’׳¨׳¢׳™׳ ג€” limbic', role: 'reward, pleasure, aggression', icon: 'ג₪ן¸' },
  { name: 'CSP', desc: '׳—׳׳ ג€” cavum septi', role: 'fetal remnant ג€” usually closes', icon: 'נ‘»' },
  { name: 'Reward', desc: '׳×׳’׳׳•׳ ג€” self-stim', role: 'Olds & Milner ג€” rat lever', icon: 'נ€' },
  { name: 'Rage', desc: '׳–׳¢׳ ג€” sham rage', role: 'septal lesion ג†’ aggression', icon: 'נ˜₪' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” fornix link', role: 'hippocampal circuit ג€” consolidation', icon: 'נ“' },
]

export default function BrainSeptumPellucidum() {
  return (
    <BrainCard
      title="׳”׳׳—׳™׳¦׳” ׳”׳©׳§׳•׳₪׳”"
      subtitle="׳׳—׳™׳¦׳” ׳׳™׳׳‘׳™׳× ג€” ׳×׳’׳׳•׳, ׳–׳¢׳, ׳–׳™׳›׳¨׳•׳."
      icon="נ×"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
