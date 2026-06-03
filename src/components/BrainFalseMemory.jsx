import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'DRM', desc: 'Deese-Roediger-McDermott', method: '׳¨׳©׳™׳׳•׳× ׳׳©׳™׳™׳›׳•׳×', icon: 'נ“' },
  { name: 'Critical', desc: '׳׳™׳׳” ׳§׳¨׳™׳˜׳™׳×', pattern: '׳׳ ׳”׳•׳¦׳’׳” ג€” ׳׳‘׳ ׳׳©׳•׳™׳›׳×', icon: 'ג' },
  { name: 'Confidence', desc: '׳‘׳™׳˜׳—׳•׳ ׳’׳‘׳•׳”', finding: '׳׳©׳•׳›׳ ׳¢׳™׳ ׳©׳–׳›׳¨׳ ׳•', icon: 'נ’¯' },
  { name: 'Gist', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳™׳§׳¨׳™', mechanism: 'semantic activation', icon: 'נ§ ' },
  { name: 'Therapy', desc: '׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳§׳¨', risk: '׳”׳©׳×׳׳× ׳–׳™׳›׳¨׳•׳ ׳•׳×', icon: 'ג ן¸' },
]

export default function BrainFalseMemory() {
  return (
    <BrainCard
      title="False Memory"
      subtitle="׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳׳ ׳”׳™׳•"
      icon="ג"
      functions={ASPECTS}
      accent="success"
    />
  )
}
