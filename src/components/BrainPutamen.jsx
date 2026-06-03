import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳׳•׳˜׳•׳¨׳™ ג€” movement control', role: 'cortico-striatal-thalamic loop', icon: 'נƒ' },
  { name: 'Learning', desc: '׳׳׳™׳“׳” ג€” motor habits', role: 'skill automatization ג€” driving', icon: 'נ—' },
  { name: 'Dystonia', desc: '׳“׳™׳¡׳˜׳•׳ ׳™׳” ג€” twisting', role: 'putamen lesion ג†’ abnormal postures', icon: 'נ€' },
  { name: 'Somatotopy', desc: '׳¡׳•׳׳˜׳•׳˜׳•׳₪׳™׳” ג€” body map', role: 'legs lateral, face medial', icon: 'נ—÷ן¸' },
  { name: 'Parkinson', desc: '׳₪׳¨׳§׳™׳ ׳¡׳•׳ ג€” input loss', role: 'DA depletion ג†’ bradykinesia', icon: 'נ' },
]

export default function BrainPutamen() {
  return (
    <BrainCard
      title="׳”׳₪׳•׳˜׳׳"
      subtitle="׳‘׳§׳¨׳× ׳×׳ ׳•׳¢׳” ג€” ׳”׳¨׳’׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳."
      icon="נ”©"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
