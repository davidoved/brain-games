import BrainCard from './BrainCard'

const SECTIONS = [
  { name: '׳¢׳׳•׳“ ׳©׳“׳¨׳” ׳¦׳•׳•׳׳¨׳™', level: 'C1-C8', func: '׳™׳“׳™׳™׳, ׳ ׳©׳™׳׳”, ׳“׳•׳₪׳§. C3-C5 = phrenic nerve.', tracts: 'Corticospinal, Spinothalamic, Dorsal column', icon: 'נ¦’' },
  { name: '׳¢׳׳•׳“ ׳©׳“׳¨׳” ׳—׳–׳™', level: 'T1-T12', func: '׳—׳–׳”, ׳‘׳˜׳ ׳¢׳׳™׳•׳ ׳”. T1 = sympathetic outflow.', tracts: '׳׳•׳×׳ ׳¡׳™׳‘׳™׳ ג€” ׳™׳¦׳™׳‘׳” ׳•׳×׳ ׳•׳¢׳” ׳’׳•׳•׳™׳×׳™׳×', icon: 'נ«' },
  { name: '׳¢׳׳•׳“ ׳©׳“׳¨׳” ׳׳•׳×׳ ׳™', level: 'L1-L5', func: '׳¨׳’׳׳™׳™׳, ׳©׳×׳, ׳¦׳•׳׳”. Conus medullaris.', tracts: 'Cauda equina ג€” ׳¡׳™׳‘׳™׳ ׳₪׳¨׳™׳₪׳¨׳™׳™׳', icon: 'נ¦µ' },
  { name: '׳¢׳׳•׳“ ׳©׳“׳¨׳” ׳¢׳¦׳׳™', level: 'S1-S5', func: '׳¨׳’׳׳™׳™׳, ׳׳’׳, ׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳’׳ ׳™׳•׳×.', tracts: 'Sacral sparing ׳‘׳׳§׳¨׳” ׳©׳ ׳׳¨׳›׳–׳™ ׳—׳×׳', icon: 'נ‘' },
]

export default function BrainSpinalCord() {
  return (
    <BrainCard
      title="׳—׳•׳˜ ׳”׳©׳“׳¨׳”"
      subtitle="׳׳—׳‘׳¨ ׳׳•׳— ׳׳’׳•׳£ ג€” 31 ׳–׳•׳’׳•׳× ׳¢׳¦׳‘׳™׳ ׳©׳“׳¨׳×׳™׳™׳."
      icon="נ¦´"
      functions={SECTIONS}
      accent="teal"
    />
  )
}
