import BrainCard from './BrainCard'

const NODES = [
  { name: 'anterior insula', role: '׳׳–׳”׳” ׳¨׳׳•׳•׳ ׳˜׳™׳•׳× ג€” "׳—׳©׳•׳‘!"', connection: '׳׳¢׳‘׳™׳¨ ׳׳׳¢׳¨׳›׳•׳× ׳‘׳§׳¨׳”', icon: 'נ””' },
  { name: 'anterior cingulate', role: '׳׳—׳‘׳¨ ׳¨׳’׳© ׳׳₪׳¢׳•׳׳”', connection: 'DMN ג†” CEN', icon: 'ג–ן¸' },
  { name: 'amygdala', role: '׳¨׳’׳© ג€” ׳₪׳—׳“, ׳×׳’׳׳•׳', connection: '׳׳•׳“׳™׳¢ ׳¢׳ ׳׳™׳•׳/׳”׳–׳“׳׳ ׳•׳×', icon: 'נ˜°' },
  { name: 'ventral striatum', role: '׳×׳’׳׳•׳ ג€” ׳“׳•׳₪׳׳™׳', connection: '׳׳ ׳™׳¢ ׳—׳™׳₪׳•׳© ׳×׳’׳׳•׳', icon: 'נ' },
  { name: 'thalamus', role: '׳׳׳¡׳¨ ׳—׳•׳©׳™', connection: '׳׳₪׳ ׳” ׳§׳׳˜ ׳¨׳׳•׳•׳ ׳˜׳™', icon: 'נ‰' },
]

export default function BrainSalienceNetwork() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳¨׳׳•׳•׳ ׳˜׳™׳•׳×"
      subtitle="Salience Network ג€” ׳׳” ׳—׳©׳•׳‘?"
      icon="נ¨"
      functions={NODES}
      accent="teal"
    />
  )
}
