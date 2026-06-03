import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Gracile', desc: '׳’׳—׳•׳ ׳™ ג€” lower body', role: 'receives sensory input from lower body', icon: 'נ‘‡' },
  { name: 'Cuneate', desc: '׳˜׳¨׳™׳– ג€” upper body', role: 'receives sensory input from upper body', icon: 'נ‘†' },
  { name: 'Decussation', desc: '׳—׳¦׳™׳™׳” ג€” medial lemniscus', role: 'internal arcuate fibers cross ג†’ medial lemniscus', icon: 'ג‚ן¸' },
  { name: 'Fasciculus', desc: '׳—׳‘׳™׳׳” ג€” dorsal column', role: 'termination of dorsal column pathway', icon: 'נ“¦' },
  { name: 'Stereognosis', desc: '׳¡׳˜׳¨׳™׳׳•׳’׳ ׳•׳–׳™׳¡ ג€” object ID', role: 'discriminative touch ג†’ object recognition', icon: 'ג‹' },
]

export default function BrainGracileCuneate() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳™ ׳’׳¨׳¡׳™׳ ׳•׳§׳•׳ ׳™׳׳˜׳•׳¡"
      subtitle="Nucleus Gracilis & Cuneatus ג€” ׳×׳—׳ ׳× ׳”׳׳’׳¢ ׳”׳¢׳“׳™׳."
      icon="נ“¦"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
