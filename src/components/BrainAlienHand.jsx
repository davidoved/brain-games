import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Autonomy', desc: '׳׳•׳˜׳•׳ ׳•׳׳™׳” ג€” hand', role: 'hand acts without conscious control', icon: 'ג‹' },
  { name: 'Corpus', desc: '׳§׳•׳׳•׳¡׳•׳ ג€” callosum', role: 'corpus callosum lesion = left hand acts', icon: 'נ”—' },
  { name: 'Frontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” variant', role: 'frontal variant ג€” grasping & groping', icon: 'נ§ ' },
  { name: 'Conflict', name2: '׳¡׳×׳™׳¨׳” ג€” intermanual', role: 'hands act in opposition to each other', icon: 'ג”ן¸' },
  { name: 'Anarchic', desc: '׳׳ ׳¨׳›׳™ ג€” sign', role: 'also called anarchic hand sign', icon: 'ג¡' },
]

export default function BrainAlienHand() {
  return (
    <BrainCard
      title="׳™׳“ ׳–׳¨׳”"
      subtitle="Alien Hand Syndrome ג€” ׳™׳“ ׳₪׳•׳¢׳׳× ׳׳‘׳“."
      icon="ג‹"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
