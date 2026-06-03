import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Connection', desc: '׳—׳™׳‘׳•׳¨ ג€” hemispheres', role: 'connects temporal lobes & olfactory areas', icon: 'נ”—' },
  { name: 'Olfaction', desc: '׳¨׳™׳— ג€” cross-hemisphere', role: 'transfers smell info between sides', icon: 'נ‘ƒ' },
  { name: 'Emotion', desc: '׳¨׳’׳© ג€” amygdala link', role: 'connects amygdalae for emotional learning', icon: 'נ’—' },
  { name: 'SplitBrain', desc: '׳׳•׳— ׳׳₪׳•׳¦׳ ג€” backup', role: 'smaller alternative to corpus callosum', icon: 'ג‚ן¸' },
  { name: 'Myelination', desc: '׳׳™׳׳׳™׳ ג€” white matter', role: 'heavily myelinated fast-conducting fibers', icon: 'נ§ˆ' },
]

export default function BrainAnteriorCommissure() {
  return (
    <BrainCard
      title="׳”׳§׳•׳׳™׳¡׳•׳¨׳” ׳”׳§׳“׳׳™׳×"
      subtitle="Anterior Commissure ג€” ׳’׳©׳¨ ׳§׳˜׳ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳×."
      icon="ג–ן¸"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
