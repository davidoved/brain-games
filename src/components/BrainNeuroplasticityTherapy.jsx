import BrainCard from './BrainCard'

const THERAPIES = [
  { name: 'CIMT', desc: 'constraint-induced', mechanism: 'force use of weak limb', icon: 'נ’×' },
  { name: 'Mirror', desc: 'mirror therapy', illusion: 'intact limb = affected', icon: 'נ×' },
  { name: 'VR', desc: 'virtual reality', benefit: 'engagement, repetition', icon: 'נ¥½' },
  { name: 'Robotics', desc: 'assisted movement', advantage: 'precise, consistent', icon: 'נ₪–' },
  { name: 'tDCS', desc: 'transcranial stimulation', effect: 'boost plasticity', icon: 'ג¡' },
]

export default function BrainNeuroplasticityTherapy() {
  return (
    <BrainCard
      title="׳˜׳™׳₪׳•׳׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×"
      subtitle="׳׳ ׳¦׳ ׳׳× ׳”׳™׳›׳•׳׳× ׳©׳ ׳”׳׳•׳— ׳׳”׳©׳×׳ ׳•׳×"
      icon="נ§ "
      functions={THERAPIES}
      accent="accent"
    />
  )
}
