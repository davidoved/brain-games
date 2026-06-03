import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'MEG', desc: 'Magnetoencephalography', measure: '׳©׳“׳•׳× ׳׳’׳ ׳˜׳™׳™׳', icon: 'נ§²' },
  { name: 'Temporal', desc: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳–׳׳ ׳™׳×', precision: '1ms', icon: 'ג±ן¸' },
  { name: 'Source', desc: '׳׳™׳§׳•׳¨ ׳׳§׳•׳¨', challenge: 'inverse problem', icon: 'נ¯' },
  { name: 'SQUID', desc: 'Superconducting Quantum', device: 'SQUID sensors', icon: 'ג„ן¸' },
  { name: 'Clinical', desc: '׳©׳™׳׳•׳© ׳§׳׳™׳ ׳™', uses: '׳׳₪׳™׳׳₪׳¡׳™׳”, presurgical', icon: 'נ¥' },
]

export default function BrainMEG() {
  return (
    <BrainCard
      title="MEG"
      subtitle="׳׳’׳ ׳˜׳•׳׳ ׳¦׳₪׳׳•׳’׳¨׳₪׳™׳”"
      icon="נ§²"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
