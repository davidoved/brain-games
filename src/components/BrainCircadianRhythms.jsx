import BrainCard from './BrainCard'

const COMPONENTS = [
  { name: 'Suprachiasmatic', desc: 'SCN ג€” ׳©׳¢׳•׳ ׳”׳¨׳׳©׳™', location: 'hypothalamus', role: '24h rhythm generator', icon: 'ג°' },
  { name: 'Melatonin', desc: '׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳ ג€” ׳׳™׳׳”', location: 'pineal gland', role: 'sleep signal, darkness', icon: 'נ™' },
  { name: 'Cortisol', desc: '׳‘׳•׳§׳¨ ג€” ׳¢׳¨׳ ׳•׳×, ׳׳—׳¥', location: 'adrenal', role: 'waking, stress response', icon: 'ג˜€ן¸' },
  { name: 'Peripheral Clocks', desc: '׳›׳‘׳“, ׳׳¢׳™׳™׳, ׳›׳׳™׳”', location: 'organs', role: 'local metabolism', icon: 'ג±ן¸' },
  { name: 'Blue Light', desc: 'ipRGC ג€” ׳׳“׳›׳ ׳׳׳˜׳•׳ ׳™׳', location: 'retina', role: 'screen insomnia', icon: 'נ“±' },
]

export default function BrainCircadianRhythms() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳•׳× ׳§׳¨׳•׳ ׳•׳‘׳™׳•׳׳•׳’׳™׳”"
      subtitle="׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ג€” ׳׳•׳— ׳•׳’׳•׳£"
      icon="נ•"
      functions={COMPONENTS}
      accent="secondary"
    />
  )
}
