import BrainCard from './BrainCard'

const CONDITIONS = [
  { name: '׳׳×׳’׳¨-׳׳™׳•׳׳ ׳•׳×', desc: '׳׳ ׳§׳ ׳׳“׳™, ׳׳ ׳§׳©׳” ׳׳“׳™', brain: 'prefrontal cortex ׳׳•׳©׳×׳§', icon: 'ג–ן¸' },
  { name: '׳׳˜׳¨׳” ׳‘׳¨׳•׳¨׳”', desc: '׳™׳•׳“׳¢׳™׳ ׳‘׳“׳™׳•׳§ ׳׳” ׳׳¢׳©׳•׳×', brain: 'dopamine ׳׳™׳•׳¦׳¨', icon: 'נ¯' },
  { name: '׳׳©׳•׳‘ ׳׳™׳™׳“׳™', desc: '׳¨׳•׳׳™׳ ׳×׳•׳¦׳׳•׳× ׳‘׳–׳׳ ׳׳׳×', brain: 'nucleus accumbens ׳₪׳¢׳™׳', icon: 'ג¡' },
  { name: '׳—׳•׳¡׳¨ ׳”׳₪׳¨׳¢׳•׳×', desc: 'DMN ׳׳•׳©׳×׳§ ג€” ׳׳™׳ ׳“׳׳’׳•׳×', brain: 'temporal parietal junction ׳›׳‘׳•׳™', icon: 'נ§˜' },
  { name: '׳׳•׳˜׳•׳˜׳׳™׳”', desc: '׳”׳₪׳¢׳•׳׳” ׳¢׳¦׳׳” ׳”׳™׳ ׳”׳×׳’׳׳•׳', brain: '׳“׳•׳₪׳׳™׳ ׳¢׳¦׳׳™', icon: 'נ˜' },
]

export default function BrainFlowState() {
  return (
    <BrainCard
      title="Flow State"
      subtitle="׳”׳׳•׳— ׳‘׳–׳¨׳™׳׳” ג€” Csikszentmihalyi"
      icon="נ"
      functions={CONDITIONS}
      accent="secondary"
    />
  )
}
