import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Loops', desc: '׳׳•׳׳׳•׳× ג€” cortico-striatal', role: 'dysfunctional cortico-striatal-thalamo-cortical loops', icon: 'נ”„' },
  { name: 'Caudate', desc: '׳’׳¨׳¢׳™׳ ׳”׳–׳ ׳‘ ג€” hyperactive', role: 'overactive caudate nucleus', icon: 'ג«' },
  { name: 'Serotonin', desc: '׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” SSRIs', role: 'SSRIs effective ג€” serotonin dysregulation', icon: 'נ’' },
  { name: 'Orbitofrontal', desc: '׳§׳׳™׳₪׳” ׳׳¡׳™׳׳™׳× ג€” overactive', role: 'hyperactive error detection in OFC', icon: 'ג–ן¸' },
  { name: 'Compulsions', desc: '׳›׳₪׳™׳™׳×׳™׳•׳× ג€” rituals', role: 'repetitive behaviors to reduce anxiety', icon: 'נ”„' },
]

export default function BrainOCD() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳” ׳›׳₪׳™׳™׳×׳™׳×-׳׳•׳‘׳¡׳¡׳™׳‘׳™׳×"
      subtitle="OCD ג€” ׳׳•׳׳׳•׳× ׳§׳•׳¨׳˜׳™׳§׳•-׳¡׳˜׳¨׳™׳׳˜׳׳™׳•׳×."
      icon="נ”„"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
