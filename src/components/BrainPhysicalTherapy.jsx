import BrainCard from './BrainCard'

const TECHNIQUES = [
  { name: 'Strength', desc: 'resistance training', effect: 'muscle + neural drive', icon: 'נ’×' },
  { name: 'Balance', desc: 'proprioception', system: 'vestibular, cerebellum', icon: 'ג–ן¸' },
  { name: 'Gait', desc: 'walking pattern', aid: 'treadmill, body-weight support', icon: 'נ¶' },
  { name: 'Coordination', desc: 'smooth movement', mechanism: 'cerebellar plasticity', icon: 'נ₪¸' },
  { name: 'Functional', desc: 'task-specific', example: 'reach, grasp, transfer', icon: 'נ¯' },
]

export default function BrainPhysicalTherapy() {
  return (
    <BrainCard
      title="׳₪׳™׳–׳™׳•׳×׳¨׳₪׳™׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×"
      subtitle="׳”׳’׳•׳£ ׳•׳”׳׳•׳— ׳™׳—׳“"
      icon="נƒ"
      functions={TECHNIQUES}
      accent="coral"
    />
  )
}
