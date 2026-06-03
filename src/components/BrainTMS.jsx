import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'TMS', desc: 'Transcranial Magnetic', method: '׳©׳“׳” ׳׳’׳ ׳˜׳™ ג€” ׳׳¢׳ ׳”׳§׳¨׳§׳₪׳×', icon: 'נ§²' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳', protocol: '10Hz ׳-DLPFC ׳©׳׳׳', icon: 'נ’­' },
  { name: 'rTMS', desc: 'repetitive TMS', effect: '׳©׳™׳ ׳•׳™ ׳₪׳׳¡׳˜׳™׳•׳×', icon: 'נ”„' },
  { name: 'Motor', desc: '׳’׳™׳¨׳•׳™ ׳׳•׳˜׳•׳¨׳™', test: 'MEP ג€” Motor Evoked Potential', icon: 'ג¡' },
  { name: 'Safety', desc: '׳‘׳˜׳™׳—׳•׳×', contraindication: 'pace maker, metal', icon: 'ג…' },
]

export default function BrainTMS() {
  return (
    <BrainCard
      title="TMS"
      subtitle="׳’׳™׳¨׳•׳™ ׳׳’׳ ׳˜׳™ ׳¢׳‘׳•׳¨-׳’׳•׳׳’׳•׳׳×׳™"
      icon="נ§²"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
