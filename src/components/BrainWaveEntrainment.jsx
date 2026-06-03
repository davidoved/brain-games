import BrainCard from './BrainCard'

const METHODS = [
  { name: 'Binaural', desc: '2 ׳×׳“׳¨׳™׳ ג€” ׳׳•׳— ׳׳™׳™׳¦׳¨ beat', freq: '40 Hz ג€” gamma', effect: '׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳', icon: 'נ§' },
  { name: 'Monaural', desc: 'beat ׳—׳™׳¦׳•׳ ׳™ ג€” ׳׳ ׳“׳¨׳ ׳׳•׳–׳ ׳™׳™׳', freq: '10 Hz ג€” alpha', effect: '׳¨׳’׳™׳¢׳”, ׳¢׳¨׳ ׳•׳×', icon: 'נ”' },
  { name: 'Isochronic', desc: '׳₪׳•׳׳¡׳™׳ ׳ ׳₪׳¨׳“׳™׳ ג€” ׳—׳–׳§׳™׳', freq: '5 Hz ג€” theta', effect: '׳׳“׳™׳˜׳¦׳™׳”, ׳™׳¦׳™׳¨׳×׳™׳•׳×', icon: 'ג±ן¸' },
  { name: 'Light', desc: 'flicker ג€” stroboscopic', freq: '40 Hz ג€” gamma', effect: 'Alzheimer ג€” microglia', icon: 'נ’¡' },
  { name: 'Rhythm', desc: '׳×׳•׳₪׳™׳, ׳׳•׳–׳™׳§׳” ג€” entrain', freq: '60-120 BPM', effect: '׳׳•׳˜׳™׳‘׳¦׳™׳”, ׳¡׳ ׳›׳¨׳•׳', icon: 'נ¥' },
]

export default function BrainWaveEntrainment() {
  return (
    <BrainCard
      title="entrainment ׳’׳׳™ ׳׳•׳—"
      subtitle="׳¡׳ ׳›׳¨׳•׳ ׳’׳׳™׳ ג€” ׳§׳•׳, ׳׳•׳¨, ׳§׳¦׳‘"
      icon="נµ"
      functions={METHODS}
      accent="accent"
    />
  )
}
