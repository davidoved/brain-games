import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Selective', desc: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ - ׳׳™׳§׳•׳“ ׳¢׳ ׳׳—׳“', brain: 'PFC + Dorsal Attention Network', example: '׳׳”׳×׳¨׳›׳– ׳‘׳©׳™׳—׳” ׳‘׳׳¡׳™׳‘׳” ׳¨׳•׳¢׳©׳×', icon: 'נ”' },
  { name: 'Divided', desc: '׳§׳©׳‘ ׳׳—׳•׳׳§ - ׳©׳ ׳™ ׳“׳‘׳¨׳™׳ ׳™׳—׳“', brain: 'PFC - but limited capacity', example: '׳ ׳”׳™׳’׳” ׳•׳©׳™׳—׳” ׳‘׳˜׳׳₪׳•׳', icon: 'ג‚ן¸' },
  { name: 'Sustained', desc: '׳§׳©׳‘ ׳׳׳•׳©׳ - ׳׳׳•׳¨׳ ׳–׳׳', brain: 'Locus Coeruleus + PFC', example: '׳©׳׳™׳¨׳” ׳¢׳ ׳׳˜׳•׳¡ ׳‘׳׳©׳—׳§ ׳¨׳™׳’׳•׳', icon: 'ג±ן¸' },
  { name: 'Executive', desc: '׳§׳©׳‘ ׳׳ ׳”׳׳™ - ׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', brain: 'Anterior Cingulate + PFC', example: 'Stroop test - ׳“׳™׳›׳•׳¡ ׳׳•׳˜׳•׳׳˜׳™', icon: 'נ¯' },
  { name: 'Orienting', desc: '׳›׳™׳•׳•׳ ׳§׳©׳‘ - ׳׳¢׳‘׳¨ ׳‘׳™׳ ׳’׳™׳¨׳•׳™׳™׳', brain: 'Superior Colliculus + Parietal', example: '׳”׳¡׳×׳›׳׳•׳× ׳׳¦׳׳™׳ ׳₪׳×׳׳•׳׳™', icon: 'נ‘ן¸' },
  { name: 'Alerting', desc: '׳¢׳™׳¨׳ ׳•׳× - ׳׳¦׳‘ ׳§׳©׳‘ ׳›׳׳׳™', brain: 'Locus Coeruleus - norepinephrine', example: '׳§׳₪׳” ׳‘׳‘׳•׳§׳¨ - alertness', icon: 'ג˜•' },
  { name: 'Spatial', desc: '׳§׳©׳‘ ׳׳¨׳—׳‘׳™ - ׳׳™׳₪׳” ׳‘׳׳¨׳—׳‘', brain: 'Parietal cortex - "spotlight"', example: '׳—׳™׳₪׳•׳© ׳׳₪׳×׳— ׳¢׳ ׳©׳•׳׳—׳', icon: 'נ“' },
  { name: 'Feature', desc: '׳§׳©׳‘ ׳׳×׳›׳•׳ ׳” - ׳¦׳‘׳¢, ׳¦׳•׳¨׳”', brain: 'Visual cortex - pop-out effect', example: '׳—׳™׳₪׳•׳© ׳¢׳’׳•׳׳™׳ ׳׳“׳•׳׳™׳ ׳‘׳™׳ ׳›׳—׳•׳׳™׳', icon: 'נ¨' },
  { name: 'Object', desc: '׳§׳©׳‘ ׳׳׳•׳‘׳™׳™׳§׳˜ - ׳©׳׳', brain: 'Temporal cortex - object recognition', example: '׳—׳™׳₪׳•׳© ׳—׳×׳•׳ ׳‘׳™׳ ׳›׳׳‘׳™׳', icon: 'נ±' },
  { name: 'Endogenous', desc: '׳§׳©׳‘ ׳₪׳ ׳™׳׳™ - top-down', brain: 'PFC - ׳¦׳™׳₪׳™׳™׳” ׳•׳›׳•׳•׳ ׳”', example: '׳׳—׳₪׳©׳™׳ ׳׳× ׳”׳׳™׳׳” "׳׳•׳—" ׳‘׳˜׳§׳¡׳˜', icon: 'ג¬‡ן¸' },
  { name: 'Exogenous', desc: '׳§׳©׳‘ ׳—׳™׳¦׳•׳ ׳™ - bottom-up', brain: 'Superior Colliculus - reflexive', example: '׳₪׳ ׳¡ ׳׳”׳‘׳”׳‘ ׳‘׳׳”׳™׳¨׳•׳× ׳×׳•׳₪׳¡ ׳§׳©׳‘', icon: 'ג¬†ן¸' },
  { name: 'Covert', desc: '׳§׳©׳‘ ׳׳•׳¡׳×׳¨ - ׳׳‘׳׳™ ׳׳”׳–׳™׳– ׳¢׳™׳ ׳™׳™׳', brain: 'Parietal cortex - mental spotlight', example: '׳׳—׳©׳•׳‘ ׳¢׳ ׳”׳™׳“ ׳”׳™׳׳ ׳™׳× ׳‘׳׳™ ׳׳”׳¡׳×׳›׳', icon: 'נ§ ' },
  { name: 'Overt', desc: '׳§׳©׳‘ ׳’׳׳•׳™ - ׳¢׳ ׳×׳ ׳•׳¢׳× ׳¢׳™׳ ׳™׳™׳', brain: 'Superior Colliculus + FEF', example: '׳”׳¡׳×׳›׳׳•׳× ׳™׳©׳™׳¨׳” ׳¢׳ ׳”׳׳˜׳¨׳”', icon: 'נ‘ן¸' },
  { name: 'Inhibition', desc: '׳¢׳™׳›׳•׳‘ - ׳”׳“׳—׳§׳× ׳’׳™׳¨׳•׳™׳™׳', brain: 'Right inferior frontal gyrus', example: '׳׳ ׳׳”׳’׳™׳‘ ׳¢׳ ׳’׳™׳¨׳•׳™ ׳׳₪׳¨׳™׳¢', icon: 'נ›‘' },
  { name: 'Attention Blink', desc: '׳׳”׳‘׳”׳‘ ׳§׳©׳‘ - ׳”׳₪׳¡׳§׳” ׳§׳¦׳¨׳”', brain: 'PFC - cannot process T2', example: '׳׳₪׳¡׳₪׳¡׳™׳ ׳׳™׳׳” ׳©׳ ׳™׳™׳” ׳‘׳׳”׳™׳¨׳•׳×', icon: 'ג¡' },
]

export default function BrainAttention() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳§׳©׳‘"
      subtitle="׳”׳׳•׳— ׳™׳•׳“׳¢ ׳׳”׳×׳׳§׳“ ׳‘׳›׳׳” ׳“׳¨׳›׳™׳"
      icon="נ‘ן¸"
      functions={TYPES}
      accent="coral"
    />
  )
}
