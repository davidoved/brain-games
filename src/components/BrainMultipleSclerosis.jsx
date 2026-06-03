import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Myelin', desc: '׳׳™׳׳׳™׳ ג€” destruction', role: 'autoimmune attack on myelin sheaths', icon: 'נ§ˆ' },
  { name: 'Plaques', desc: '׳₪׳׳׳§׳™׳ ג€” CNS', role: 'demyelinating plaques in brain & spinal cord', icon: 'ג×' },
  { name: 'Relapsing', desc: '׳”׳×׳§׳₪׳™ ג€” RRMS', role: 'relapsing-remitting most common form', icon: 'נ”„' },
  { name: 'Oligodendrocytes', desc: '׳׳•׳׳™׳’׳• ג€” death', role: 'oligodendrocyte loss ג†’ demyelination', icon: 'נ’€' },
  { name: 'Symptoms', desc: '׳×׳¡׳׳™׳ ׳™׳ ג€” varied', role: 'fatigue, weakness, vision problems, spasticity', icon: 'ג ן¸' },
]

export default function BrainMultipleSclerosis() {
  return (
    <BrainCard
      title="׳˜׳¨׳©׳× ׳ ׳₪׳•׳¦׳”"
      subtitle="Multiple Sclerosis ג€” ׳׳×׳§׳₪׳” ׳¢׳ ׳”׳׳™׳׳׳™׳."
      icon="ג×"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
