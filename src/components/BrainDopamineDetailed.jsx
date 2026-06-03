import BrainCard from './BrainCard'

const PATHWAYS = [
  { name: 'Nigrostriatal', desc: 'SNc ג†’ striatum', function: 'movement', disease: 'Parkinson', icon: 'נƒ' },
  { name: 'Mesolimbic', desc: 'VTA ג†’ NAcc', function: 'reward, pleasure', drug: 'addiction', icon: 'נ˜' },
  { name: 'Mesocortical', desc: 'VTA ג†’ PFC', function: 'cognition, motivation', disease: 'schizophrenia', icon: 'נ§ ' },
  { name: 'Tuberoinfundibular', desc: 'hypothalamus ג†’ pituitary', function: 'prolactin', drug: 'side effect', icon: 'נ¼' },
  { name: 'Receptors', desc: 'D1-D5', D1: 'excitatory', D2: 'inhibitory', icon: 'נ’' },
]

export default function BrainDopamineDetailed() {
  return (
    <BrainCard
      title="׳“׳•׳₪׳׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="4 ׳׳¡׳׳•׳׳™׳ ג€” ׳×׳ ׳•׳¢׳”, ׳©׳›׳¨, ׳§׳•׳’׳ ׳™׳¦׳™׳”"
      icon="נ˜"
      functions={PATHWAYS}
      accent="coral"
    />
  )
}
