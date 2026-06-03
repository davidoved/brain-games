import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Plate', desc: '׳׳•׳— ׳¢׳¦׳‘׳™', origin: 'ectoderm', icon: 'נ§¬' },
  { name: 'Fold', desc: '׳§׳₪׳׳™׳', process: 'neurulation ג€” ׳©׳‘׳•׳¢ 3', icon: 'נ”„' },
  { name: 'Tube', desc: '׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™', closure: 'rostral + caudal neuropore', icon: 'נ”µ' },
  { name: 'Defects', desc: '׳׳•׳׳™׳ ׳ ׳•׳™׳¨׳׳™׳™׳', examples: 'spina bifida, anencephaly', icon: 'ג ן¸' },
  { name: 'Folate', desc: '׳—׳•׳׳¦׳” ׳₪׳•׳׳™׳×', prevention: '400mcg ג€” ׳׳₪׳ ׳™ ׳”׳¨׳™׳•׳', icon: 'נ’' },
]

export default function BrainNeuralTube() {
  return (
    <BrainCard
      title="׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™"
      subtitle="׳”׳”׳×׳—׳׳” ׳©׳ ׳›׳ ׳–׳”"
      icon="נ”µ"
      functions={ASPECTS}
      accent="success"
    />
  )
}
