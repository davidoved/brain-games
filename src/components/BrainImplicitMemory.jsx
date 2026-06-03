import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Implicit', desc: '׳–׳™׳›׳¨׳•׳ ׳׳©׳×׳׳¢', unaware: '׳׳ ׳׳•׳“׳¢׳™׳ ׳©׳–׳•׳›׳¨׳™׳', icon: 'נ”®' },
  { name: 'Procedural', desc: '"׳™׳“׳¢ ׳׳™׳"', examples: '׳¨׳›׳™׳‘׳” ׳¢׳ ׳׳•׳₪׳ ׳™׳™׳, ׳”׳§׳׳“׳”', icon: 'נ²' },
  { name: 'Priming', desc: '׳”׳©׳₪׳¢׳” ׳׳׳ ׳׳•׳“׳¢׳•׳×', type: 'perceptual, semantic', icon: 'נ’¡' },
  { name: 'Hippocampus', desc: '׳׳ ׳×׳׳•׳™ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', finding: 'amnesia patients still have it', icon: 'נ§ ' },
  { name: 'Basal', desc: '׳’׳ ׳’׳׳™׳•׳ ׳™ ׳”׳‘׳¡׳™׳¡ + ׳§׳׳™׳₪׳”', role: '׳¨׳›׳™׳©׳× ׳”׳¨׳’׳׳™׳', icon: 'ג¡' },
]

export default function BrainImplicitMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳׳©׳×׳׳¢"
      subtitle="׳׳–׳›׳•׳¨ ׳‘׳׳™ ׳׳“׳¢׳× ׳©׳–׳•׳›׳¨׳™׳"
      icon="נ”®"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
