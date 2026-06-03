import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'DBS', desc: 'Deep Brain Stimulation', method: 'electrodes ׳‘׳׳•׳— ׳¢׳׳•׳§', icon: 'ג¡' },
  { name: 'Parkinson', desc: '׳׳—׳׳× ׳₪׳¨׳§׳™׳ ׳¡׳•׳', target: 'subthalamic nucleus', icon: 'נ§ ' },
  { name: 'Tremor', desc: '׳¨׳¢׳“', effect: '׳”׳₪׳—׳×׳” ׳“׳¨׳׳˜׳™׳×', icon: 'ג‹' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ׳¢׳׳™׳“', target: 'Brodmann 25', icon: 'נ’­' },
  { name: 'OCD', desc: 'OCD ׳¢׳׳™׳“', target: 'anterior limb internal capsule', icon: 'נ”„' },
]

export default function BrainDeepBrainStimulation() {
  return (
    <BrainCard
      title="DBS"
      subtitle="׳’׳™׳¨׳•׳™ ׳׳•׳— ׳¢׳׳•׳§"
      icon="ג¡"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
