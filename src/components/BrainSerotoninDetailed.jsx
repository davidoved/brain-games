import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Mood', desc: 'raphe nuclei', projection: 'diffuse ג€” all cortex', icon: 'נ˜' },
  { name: 'Sleep', desc: 'REM regulation', mechanism: 'raphe ג†’ LDT', icon: 'נ˜´' },
  { name: 'Appetite', desc: 'satiety signal', location: 'hypothalamus', icon: 'נ½ן¸' },
  { name: 'SSRI', desc: 'reuptake inhibition', delay: '2-4 weeks ג€” why?', icon: 'נ’' },
  { name: 'Receptors', desc: '14 subtypes', '5HT1A': 'autoreceptor', icon: 'נ”¬' },
]

export default function BrainSerotoninDetailed() {
  return (
    <BrainCard
      title="׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳׳¦׳‘ ׳¨׳•׳—, ׳©׳™׳ ׳”, ׳×׳™׳׳‘׳•׳"
      icon="נ˜"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
