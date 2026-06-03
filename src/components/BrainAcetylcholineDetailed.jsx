import BrainCard from './BrainCard'

const PATHWAYS = [
  { name: 'Basal Forebrain', desc: 'nucleus basalis', projection: 'cortex, hippocampus', function: 'attention, memory', icon: 'נ‘ן¸' },
  { name: 'Brainstem', desc: 'pedunculopontine', projection: 'thalamus', function: 'REM, arousal', icon: 'ג¡' },
  { name: 'Autonomic', desc: 'parasympathetic', effect: 'slow heart, digestion', icon: 'ג₪ן¸' },
  { name: 'Neuromuscular', desc: 'NMJ', mechanism: 'skeletal muscle', icon: 'נ’×' },
  { name: 'Alzheimer', desc: 'cholinergic loss', treatment: 'donepezil, rivastigmine', icon: 'נ§ ' },
]

export default function BrainAcetylcholineDetailed() {
  return (
    <BrainCard
      title="׳׳¦׳˜׳™׳׳›׳•׳׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳¨׳׳©׳•׳ ג€” ׳•׳¢׳“׳™׳™׳ ׳—׳©׳•׳‘"
      icon="נ‘ן¸"
      functions={PATHWAYS}
      accent="coral"
    />
  )
}
