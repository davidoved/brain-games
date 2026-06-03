import BrainCard from './BrainCard'

const RESPONSES = [
  { name: 'Reward', desc: 'nucleus accumbens ג€” ׳”׳ ׳׳”', trigger: '׳™׳•׳₪׳™, ׳”׳¨׳׳•׳ ׳™׳”', art: '׳¦׳‘׳¢׳™׳ ׳׳©׳׳™׳׳™׳', icon: 'נ˜' },
  { name: 'Pattern', desc: 'recognition ג€” familiarity', trigger: '׳¡׳™׳׳˜׳¨׳™׳”, ׳₪׳¨׳§׳˜׳׳™׳•׳×', art: 'Mandelbrot, Escher', icon: 'נ”' },
  { name: 'Emotion', desc: 'amygdala ג€” ׳¨׳’׳© ׳¢׳׳•׳§', trigger: '׳¡׳™׳₪׳•׳¨, ׳ ׳™׳’׳•׳“', art: '׳¨׳™׳׳׳™׳–׳, ׳“׳¨׳׳”', icon: 'ג₪ן¸' },
  { name: 'Meaning', desc: 'DMN ג€” ׳₪׳¨׳©׳ ׳•׳× ׳׳™׳©׳™׳×', trigger: '׳׳˜׳׳₪׳•׳¨׳”, ׳¡׳׳', art: '׳׳•׳₪׳©׳˜, ׳¡׳•׳¨׳™׳׳׳™׳–׳', icon: 'נ’­' },
  { name: 'Motor', desc: 'premotor ג€” ׳“׳׳™׳•׳ ׳×׳ ׳•׳¢׳”', trigger: '׳₪׳¡׳, ׳¨׳™׳§׳•׳“', art: '׳§׳™׳ ׳˜׳™, ׳“׳™׳ ׳׳™', icon: 'נ’ƒ' },
]

export default function BrainNeuroaesthetics() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳׳¡׳×׳˜׳™׳§׳”"
      subtitle="׳”׳׳•׳— ׳׳•׳ ׳׳׳ ׳•׳×"
      icon="נ¨"
      functions={RESPONSES}
      accent="warning"
    />
  )
}
