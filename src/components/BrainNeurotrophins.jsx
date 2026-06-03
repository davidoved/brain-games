import BrainCard from './BrainCard'

const TROPHINS = [
  { name: 'BDNF', role: '׳”׳›׳™ ׳׳•׳›׳¨ ג€” ׳₪׳׳¡׳˜׳™׳•׳× ׳•׳׳׳™׳“׳”', trigger: '׳׳™׳¨׳•׳‘׳™, ׳׳׳™׳“׳”, ׳©׳™׳ ׳”', icon: 'נ±' },
  { name: 'NGF', role: '׳¦׳׳™׳—׳× ׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ׳”׳₪׳¨׳™׳₪׳¨׳™׳”', trigger: '׳₪׳¢׳™׳׳•׳×, ׳—׳•׳', icon: 'נ”¥' },
  { name: 'NT-3', role: '׳¦׳׳™׳—׳× ׳×׳׳™ ׳׳™׳©׳•׳© ׳• proprioception', trigger: '׳₪׳¢׳™׳׳•׳× ׳׳•׳˜׳•׳¨׳™׳×', icon: 'ג‹' },
  { name: 'NT-4', role: '׳©׳¨׳™׳“׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳׳ ׳™׳¢׳× ׳׳•׳•׳×', trigger: '׳₪׳¢׳™׳׳•׳× ׳¢׳¦׳‘׳™׳×', icon: 'נ›¡ן¸' },
  { name: 'GDNF', role: '׳”׳’׳ ׳” ׳¢׳ ׳“׳•׳₪׳׳™׳rgic neurons', trigger: '׳₪׳¢׳™׳׳•׳×, ׳©׳™׳ ׳”', icon: 'נ§¬' },
]

export default function BrainNeurotrophins() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳ ׳™׳"
      subtitle="׳—׳׳‘׳•׳ ׳™ ׳¦׳׳™׳—׳” ׳¢׳¦׳‘׳™׳×"
      icon="נ¿"
      functions={TROPHINS}
      accent="success"
    />
  )
}
