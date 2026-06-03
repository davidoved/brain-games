import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Velocity', desc: 'firing גˆ speed', range: '0-50 cm/s', icon: 'ג¡' },
  { name: 'MEC', desc: 'medial entorhinal', integration: 'path integration', icon: 'נ§ ' },
  { name: 'Theta', desc: 'theta frequency גˆ speed', result: 'faster = higher Hz', icon: 'ד€°ן¸' },
  { name: 'Gain', desc: 'multiplicative scaling', effect: 'grid spacing', icon: 'נ“' },
  { name: 'Running', desc: 'active locomotion', difference: 'stationary = no speed signal', icon: 'נƒ' },
]

export default function BrainSpeedCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳׳”׳™׳¨׳•׳×"
      subtitle="׳׳“׳™׳“׳× ׳׳”׳™׳¨׳•׳× ג€” ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳™׳× ׳׳¡׳׳•׳"
      icon="ג¡"
      functions={PROPERTIES}
      accent="warning"
    />
  )
}
