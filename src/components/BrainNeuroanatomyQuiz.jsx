import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Neurons', desc: '86 ׳׳™׳׳™׳׳¨׳“', role: 'glia 10x more', icon: 'ג¡' },
  { name: 'Cortex', desc: '6 ׳©׳›׳‘׳•׳×', role: 'gray matter', icon: 'נ§ ' },
  { name: 'Hemispheres', desc: '׳©׳׳׳ ׳•׳™׳׳™׳', role: '200M fibers', icon: 'ג†”ן¸' },
  { name: 'Lobes', desc: '4 ׳¨׳׳©׳™׳•׳×', role: 'frontal parietal temporal occipital', icon: 'נ€' }
]

export default function BrainNeuroanatomyQuiz() {
  return (
    <BrainCard
      title="׳—׳™׳“׳•׳ ׳ ׳•׳™׳¨׳•׳׳ ׳˜׳•׳׳™׳”"
      subtitle="׳‘׳“׳•׳§ ׳™׳“׳¢ ׳‘׳׳ ׳˜׳•׳׳™׳”."
      icon="נ§ "
      functions={ITEMS}
      accent="warning"
    />
  )
}
