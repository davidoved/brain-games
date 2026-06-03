import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Broca\'s Area', location: 'Inferior frontal gyrus - dominant hemisphere', function: '׳™׳™׳¦׳•׳¨ ׳“׳™׳‘׳•׳¨, ׳×׳—׳‘׳™׳¨, ׳—׳©׳™׳‘׳” ׳×׳—׳‘׳™׳¨׳™׳×', damage: 'Aphasia non-fluent - ׳׳‘׳™׳ ׳׳‘׳ ׳׳ ׳™׳›׳•׳ ׳׳“׳‘׳¨', icon: 'נ—£ן¸' },
  { name: 'Wernicke\'s Area', location: 'Superior temporal gyrus', function: '׳”׳‘׳ ׳× ׳©׳₪׳”, ׳׳©׳׳¢׳•׳×', damage: 'Aphasia fluent - ׳“׳™׳‘׳•׳¨ ׳©׳˜׳•׳£ ׳׳‘׳ ׳׳׳ ׳׳©׳׳¢׳•׳×', icon: 'נ‘‚' },
  { name: 'Arcuate Fasciculus', location: '׳¡׳™׳‘׳™׳ ׳©׳׳—׳‘׳¨׳™׳ Broca ׳•-Wernicke', function: '׳§׳©׳¨ ׳‘׳™׳ ׳”׳‘׳ ׳” ׳׳™׳™׳¦׳•׳¨', damage: 'Conduction aphasia - ׳׳ ׳™׳›׳•׳ ׳׳—׳–׳•׳¨ ׳¢׳ ׳׳™׳׳™׳', icon: 'נ”—' },
  { name: 'Angular Gyrus', location: 'Parietal-temporal boundary', function: '׳§׳¨׳™׳׳”, ׳—׳™׳©׳•׳‘, ׳©׳ ׳’׳•׳£', damage: 'Alexia, agraphia, Gerstmann syndrome', icon: 'נ“–' },
  { name: 'Supramarginal Gyrus', location: 'Inferior parietal lobule', function: '׳₪׳•׳ ׳•׳׳•׳’׳™׳”, ׳©׳׳™׳¢׳”, ׳×׳—׳§׳•׳¨', damage: '׳§׳•׳©׳™ ׳‘׳‘׳ ׳™׳” ׳•׳‘׳”׳’׳™׳”', icon: 'נ”' },
  { name: 'Primary Auditory', location: 'Heschl\'s gyrus - temporal', function: '׳¢׳™׳‘׳•׳“ ׳§׳•׳׳™ ׳¨׳׳©׳•׳ ׳™', damage: 'Cortical deafness', icon: 'נ‘‚' },
  { name: 'Primary Visual', location: 'Occipital lobe', function: '׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳¨׳׳©׳•׳ ׳™', damage: 'Cortical blindness', icon: 'נ‘ן¸' },
  { name: 'Exner\'s Area', location: 'Middle frontal gyrus', function: '׳›׳×׳™׳‘׳” ׳‘׳™׳“ ׳©׳•׳׳˜׳×', damage: 'Agraphia - ׳׳ ׳™׳›׳•׳ ׳׳›׳×׳•׳‘', icon: 'גן¸' },
  { name: 'Heschl\'s Gyrus', location: 'Superior temporal', function: '׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳×׳™ - ׳’׳׳™ ׳§׳•׳', damage: '׳§׳•׳©׳™ ׳‘׳”׳‘׳ ׳× ׳¦׳׳™׳׳™׳', icon: 'נµ' },
  { name: 'Planum Temporale', location: 'Superior temporal - Wernicke', function: '׳¢׳™׳‘׳•׳“ ׳©׳₪׳” - ׳©׳׳™׳¢׳×׳™', damage: '׳§׳•׳©׳™ ׳‘׳”׳‘׳ ׳× ׳׳‘׳ ׳™׳ ׳©׳׳™׳¢׳×׳™׳™׳', icon: 'נ§©' },
  { name: 'Prosody - Right', location: 'Right hemisphere - frontal/temporal', function: 'intonation, emotion in speech', damage: 'Aprosodia - ׳“׳™׳‘׳•׳¨ "׳¨׳•׳‘׳•׳˜׳™"', icon: 'נ­' },
  { name: 'Reading - VWFA', location: 'Fusiform gyrus - occipital-temporal', function: 'Visual Word Form Area - ׳–׳™׳”׳•׳™ ׳׳™׳׳™׳', damage: 'Dyslexia - ׳§׳•׳©׳™ ׳‘׳§׳¨׳™׳׳”', icon: 'נ‘ן¸' },
  { name: 'Sign Language', location: 'Same as spoken - Broca, Wernicke', function: '׳©׳₪׳× ׳¡׳™׳׳ ׳™׳ ׳׳©׳×׳׳©׳× ׳‘׳׳•׳×׳ ׳׳–׳•׳¨׳™׳', damage: 'Aphasia ׳’׳ ׳‘׳©׳₪׳× ׳¡׳™׳׳ ׳™׳', icon: 'ג‹' },
  { name: 'Bilingual Brain', location: 'Overlay but distinct', function: '׳©׳×׳™ ׳©׳₪׳•׳× - ׳׳–׳•׳¨׳™׳ ׳׳©׳•׳×׳₪׳™׳ ׳׳ ׳ ׳₪׳¨׳“׳™׳', damage: 'Aphasia elective - ׳׳•׳‘׳“׳ ׳©׳₪׳” ׳׳—׳×', icon: 'נ' },
  { name: 'Critical Period', location: 'All language areas', function: '׳—׳׳•׳ ׳׳׳™׳“׳” ׳׳™׳˜׳‘׳™ - ׳¢׳“ ׳’׳™׳ 7', damage: '׳׳׳™׳“׳” ׳׳׳•׳—׳¨׳× = ׳׳§׳¦׳ ׳˜ ׳•׳—׳•׳§׳¨', icon: 'ג°' },
]

export default function BrainLanguage() {
  return (
    <BrainCard
      title="׳©׳₪׳” ׳•׳”׳׳•׳—"
      subtitle="׳׳–׳•׳¨׳™׳ ׳•׳׳¡׳׳•׳׳™׳ ׳׳©׳•׳ ׳™׳™׳"
      icon="נ—£ן¸"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
