import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Invariant', desc: 'same object, any view', area: 'inferior temporal', icon: 'נ–¼ן¸' },
  { name: 'Parts', desc: 'component features', example: 'handles, wheels', icon: 'נ”§' },
  { name: 'Context', desc: 'scene-dependent', result: 'same object, different use', icon: 'נ“' },
  { name: 'Action', desc: 'affordance', example: 'graspable, sittable', icon: 'ג‹' },
  { name: 'Memory', desc: 'object-episodic link', result: 'what + where + when', icon: 'נ§ ' },
]

export default function BrainObjectCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳¢׳¦׳"
      subtitle="׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ג€” ׳׳›׳ ׳–׳•׳•׳™׳×"
      icon="נ–¼ן¸"
      functions={PROPERTIES}
      accent="coral"
    />
  )
}
