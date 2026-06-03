import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Non-invasive', desc: 'EEG ג€” ׳׳›׳©׳™׳¨ ׳¢׳ ׳”׳¨׳׳©', pros: '׳‘׳˜׳•׳—, ׳–׳•׳', cons: '׳¨׳¢׳©, ׳¨׳–׳•׳׳•׳¦׳™׳” ׳ ׳׳•׳›׳”', icon: 'נ§' },
  { name: 'Invasive', desc: 'electrodes ׳‘׳§׳•׳¨׳˜׳§׳¡', pros: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳’׳‘׳•׳”׳”', cons: '׳ ׳™׳×׳•׳—, ׳–׳™׳”׳•׳', icon: 'נ§ ' },
  { name: 'Semi-invasive', desc: 'ECoG ג€” ׳׳¢׳ ׳”-dura', pros: '׳׳™׳–׳•׳', cons: '׳¢׳“׳™׳™׳ ׳ ׳™׳×׳•׳—', icon: 'ג¡' },
  { name: 'P300', desc: 'ERP ג€” ׳‘׳—׳™׳¨׳” ׳׳׳•׳§׳“׳×', pros: '׳׳”׳™׳¨, ׳׳“׳•׳™׳§', cons: '׳“׳•׳¨׳© ׳¨׳™׳›׳•׳–', icon: 'נ‘ן¸' },
  { name: 'Motor Imagery', desc: '׳“׳׳™׳•׳ ׳×׳ ׳•׳¢׳” ג†’ ׳₪׳§׳•׳“׳”', pros: '׳׳™׳ ׳˜׳•׳׳™׳˜׳™׳‘׳™', cons: '׳׳™׳׳•׳ ׳׳¨׳•׳', icon: 'נ’­' },
]

export default function BrainBCI() {
  return (
    <BrainCard
      title="׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘"
      subtitle="BCI ג€” ׳׳—׳©׳•׳‘ = ׳׳₪׳§׳•׳“"
      icon="נ–¥ן¸"
      functions={TYPES}
      accent="success"
    />
  )
}
