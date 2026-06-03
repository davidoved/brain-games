import BrainCard from './BrainCard'

const STEPS = [
  { name: 'Virus', desc: 'AAV ג€” ׳ ׳©׳ ׳’׳ ׳˜׳™', detail: '׳ ׳›׳ ׳¡ ׳׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳¡׳₪׳¦׳™׳₪׳™׳™׳', icon: 'נ¦ ' },
  { name: 'Opsin', desc: '׳—׳׳‘׳•׳ ׳¨׳’׳™׳© ׳׳׳•׳¨ ג€” channelrhodopsin', detail: '׳׳•׳₪׳¢׳ ׳‘׳׳•׳¨ ׳›׳—׳•׳', icon: 'נ’¡' },
  { name: 'Fiber optic', desc: '׳›׳‘׳ ׳׳•׳¨ ג€” ׳׳•׳—׳׳£ ׳׳©׳׳™׳˜׳”', detail: '׳׳“׳•׳™׳§ ׳‘׳¨׳׳× ׳”׳׳™׳׳™׳©׳ ׳™׳”', icon: 'נ”¦' },
  { name: 'On/Off', desc: '׳׳•׳¨ = ׳₪׳¢׳™׳, ׳—׳•׳©׳ = ׳›׳‘׳•׳™', detail: '׳©׳׳™׳˜׳” ׳׳•׳—׳׳˜׳× ׳‘׳–׳׳', icon: 'ג…' },
  { name: 'Cell type', desc: '׳‘׳•׳—׳¨׳™׳ ׳׳™׳–׳” ׳×׳׳™׳ ג€” Cre lines', detail: '׳¨׳§ GABAergic, ׳¨׳§ dopaminergic', icon: 'נ¯' },
]

export default function BrainOptogenetics() {
  return (
    <BrainCard
      title="׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳”"
      subtitle="׳©׳׳™׳˜׳” ׳‘׳׳•׳¨ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳"
      icon="נ’¡"
      functions={STEPS}
      accent="warning"
    />
  )
}
