import BrainCard from './BrainCard'

const METHODS = [
  { name: 'tDCS', desc: '׳–׳¨׳ ׳™׳©׳¨ ׳—׳׳© ג€” ׳׳¢׳•׳“׳“/׳׳¢׳›׳‘', use: '׳“׳™׳›׳׳•׳, ׳§׳©׳‘, ׳›׳׳‘', safety: '׳‘׳˜׳•׳—, ׳׳ ׳₪׳•׳׳©׳ ׳™', icon: 'ג¡' },
  { name: 'TMS', desc: '׳©׳“׳” ׳׳’׳ ׳˜׳™ ג€” ׳₪׳•׳׳¡', use: '׳“׳™׳›׳׳•׳ (FDA), OCD', safety: '׳›׳׳‘ ׳¨׳׳©, ׳׳¦׳•׳׳¦׳', icon: 'נ§²' },
  { name: 'DBS', desc: 'electrodes ׳׳•׳©׳×׳׳™׳ ג€” deep brain', use: 'Parkinson, ׳˜׳¨׳“׳ ׳•׳×', safety: '׳ ׳™׳×׳•׳— ג€” ׳¡׳™׳›׳•׳ ׳™׳', icon: 'נ”' },
  { name: 'tACS', desc: '׳–׳¨׳ ׳—׳™׳׳•׳₪׳™׳ ג€” ׳׳×׳–׳׳ ׳’׳׳™׳', use: '׳—׳™׳–׳•׳§ ׳׳•׳¡׳¦׳™׳׳¦׳™׳•׳×', safety: '׳‘׳˜׳•׳—, ׳׳—׳§׳¨׳™', icon: 'ד€°ן¸' },
  { name: 'Vagus Nerve', desc: '׳’׳™׳¨׳•׳™ ׳¢׳¦׳‘ ׳”׳•׳•׳’׳•׳¡', use: '׳“׳™׳›׳׳•׳, ׳׳₪׳™׳׳₪׳¡׳™׳”', safety: '׳ ׳™׳×׳•׳— ׳§׳˜׳', icon: 'נ”—' },
]

export default function BrainStimulation() {
  return (
    <BrainCard
      title="׳’׳™׳¨׳•׳™ ׳׳•׳—׳™"
      subtitle="׳—׳©׳׳ ׳•׳׳’׳ ׳˜׳™׳•׳× ׳׳©׳™׳ ׳•׳™ ׳׳•׳—"
      icon="ג¡"
      functions={METHODS}
      accent="accent"
    />
  )
}
