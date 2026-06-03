import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” coordination', role: 'modulates cerebellar & cortical motor signals', icon: 'נ‹ן¸' },
  { name: 'Reflex', desc: '׳¨׳₪׳׳§׳¡ ג€” startle', role: 'mediates head-turning reflexes', icon: 'ג¡' },
  { name: 'Rubrospinal', desc: '׳¨׳•׳‘׳¨׳•-׳¡׳₪׳™׳ ׳׳™ ג€” tract', role: 'descending pathway for arm/flexor control', icon: 'נ“‰' },
  { name: 'Pink', desc: '׳•׳¨׳•׳“ ג€” iron-rich', role: 'capillary density + iron = reddish color', icon: 'נ©¸' },
  { name: 'Tremor', desc: '׳¨׳¢׳“ ג€” lesion effect', role: 'damage ג†’ intention tremor & ataxia', icon: 'נ’¢' },
]

export default function BrainRedNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳׳“׳•׳"
      subtitle="Red Nucleus ג€” ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳‘׳׳¡׳×׳ ׳”׳׳•׳— ׳”׳׳׳¦׳¢׳™."
      icon="נ”´"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
