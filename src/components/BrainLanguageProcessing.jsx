import BrainCard from './BrainCard'

const STEPS = [
  { name: '׳©׳׳™׳¢׳”', area: '׳׳•׳–׳ ׳×׳™׳›׳•׳ ׳”', what: '׳×׳“׳¨׳™׳ ג†’ ׳¦׳׳™׳׳™׳', icon: 'נ‘‚' },
  { name: 'phonology', area: 'planum temporale', what: '׳₪׳™׳¢׳ ׳•׳— ׳¦׳׳™׳׳™׳', icon: 'נ”' },
  { name: '׳׳™׳׳™׳', area: 'Wernicke', what: '׳”׳‘׳ ׳× ׳׳©׳׳¢׳•׳×', icon: 'נ“–' },
  { name: '׳“׳§׳“׳•׳§', area: 'Broca', what: '׳׳‘׳ ׳” ׳׳©׳₪׳˜', icon: 'נ“' },
  { name: '׳™׳™׳¦׳•׳¨ ׳“׳™׳‘׳•׳¨', area: 'motor cortex (׳₪׳”)', what: '׳×׳ ׳•׳¢׳× ׳©׳¨׳™׳¨׳™ ׳“׳™׳‘׳•׳¨', icon: 'נ‘„' },
]

export default function BrainLanguageProcessing() {
  return (
    <BrainCard
      title="׳¢׳™׳‘׳•׳“ ׳©׳₪׳”"
      subtitle="׳׳©׳׳™׳¢׳” ׳׳“׳™׳‘׳•׳¨"
      icon="נ—£ן¸"
      functions={STEPS}
      accent="coral"
    />
  )
}
