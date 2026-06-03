import BrainCard from './BrainCard'

const EMOTIONS = [
  { name: '׳₪׳—׳“', system: 'Amygdala ג†’ PAG ג†’ Brainstem', physiology: '׳“׳•׳₪׳§ ׳¢׳•׳׳”, ׳–׳™׳¢׳”, ׳ ׳©׳™׳׳” ׳׳”׳™׳¨׳”', function: '׳”׳™׳©׳¨׳“׳•׳× - ׳–׳™׳”׳•׳™ ׳׳™׳•׳ ׳•׳‘׳¨׳™׳—׳”', icon: 'נ˜¨' },
  { name: '׳©׳׳—׳”', system: 'VTA ג†’ Nucleus Accumbens', physiology: '׳“׳•׳₪׳׳™׳ ׳׳©׳×׳—׳¨׳¨, ׳—׳™׳•׳', function: '׳×׳’׳׳•׳ - ׳—׳™׳–׳•׳§ ׳”׳×׳ ׳”׳’׳•׳× ׳—׳™׳•׳‘׳™׳×', icon: 'נ˜' },
  { name: '׳¢׳¦׳‘', system: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג†’ ׳₪׳¢׳™׳׳•׳× parasympathetic', physiology: '׳“׳׳¢׳•׳×, ׳׳ ׳¨׳’׳™׳” ׳™׳¨׳•׳“׳”', function: '׳‘׳™׳˜׳•׳™ ׳¦׳•׳¨׳ - ׳§׳¨׳™׳׳” ׳׳¢׳–׳¨׳”', icon: 'נ˜¢' },
  { name: '׳›׳¢׳¡', system: 'Amygdala ג†’ Hypothalamus ג†’ Sympathetic', physiology: '׳׳“׳¨׳ ׳׳™׳, ׳׳—׳¥ ׳“׳ ׳’׳‘׳•׳”', function: '׳”׳’׳ ׳” - ׳”׳’׳ ׳” ׳¢׳ ׳˜׳¨׳™׳˜׳•׳¨׳™׳”', icon: 'נ˜ ' },
  { name: '׳”׳₪׳×׳¢׳”', system: 'LC ג†’ Norepinephrine', physiology: '׳¨׳¢׳“, ׳¢׳™׳ ׳™׳™׳ ׳₪׳§׳•׳—׳•׳×', function: '׳§׳©׳‘ - ׳”׳›׳ ׳” ׳׳’׳™׳¨׳•׳™ ׳—׳“׳©', icon: 'נ˜²' },
  { name: '׳’׳•׳¢׳', system: 'Insula ג†’ Striatum', physiology: '׳‘׳—׳™׳׳”, ׳×׳—׳•׳©׳” ׳’׳•׳₪׳ ׳™׳× ׳©׳׳™׳׳™׳×', function: '׳”׳’׳ ׳” - ׳”׳™׳׳ ׳¢׳•׳× ׳׳¨׳¢׳/׳׳—׳׳”', icon: 'נ₪¢' },
  { name: '׳‘׳•׳©׳”', system: 'ACC ג†’ mPFC', physiology: '׳¡׳•׳׳§, ׳¨׳¦׳•׳ ׳׳”׳¡׳×׳×׳¨', function: '׳—׳‘׳¨׳×׳™ - ׳”׳×׳ ׳”׳’׳•׳× ׳—׳‘׳¨׳×׳™׳× ׳׳×׳׳™׳׳”', icon: 'נ˜³' },
  { name: '׳§׳ ׳׳”', system: 'Dorsal Anterior Cingulate', physiology: '׳›׳׳‘, ׳₪׳—׳•׳× ׳“׳•׳₪׳׳™׳', function: '׳—׳‘׳¨׳×׳™ - ׳”׳’׳ ׳” ׳¢׳ ׳׳¢׳¨׳›׳•׳× ׳™׳—׳¡׳™׳', icon: 'נ’' },
  { name: '׳׳”׳‘׳” ׳¨׳•׳׳ ׳˜׳™׳×', system: 'VTA ג†’ Caudate', physiology: '׳“׳•׳₪׳׳™׳, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', function: '׳”׳™׳©׳¨׳“׳•׳× - ׳§׳©׳¨ ׳׳©׳•׳×׳£', icon: 'ג₪ן¸' },
  { name: '׳׳׳₪׳×׳™׳”', system: 'Mirror Neurons ג†’ Insula', physiology: '׳—׳™׳§׳•׳™ ׳¨׳’׳©׳™ ׳׳•׳˜׳•׳׳˜׳™', function: '׳—׳‘׳¨׳×׳™ - ׳”׳‘׳ ׳× ׳׳—׳¨׳™׳', icon: 'נ₪' },
  { name: '׳¡׳§׳¨׳ ׳•׳×', system: 'Hippocampus ג†’ VTA', physiology: '׳“׳•׳₪׳׳™׳, ׳§׳©׳‘ ׳׳•׳’׳‘׳¨', function: '׳׳׳™׳“׳” - ׳—׳§׳™׳¨׳× ׳¡׳‘׳™׳‘׳” ׳—׳“׳©׳”', icon: 'נ₪”' },
  { name: '׳‘׳™׳˜׳—׳•׳ ׳¢׳¦׳׳™', system: 'mPFC ג†’ Ventral Striatum', physiology: '׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳, ׳“׳•׳₪׳׳™׳', function: '׳”׳™׳©׳¨׳“׳•׳× - ׳”׳’׳ ׳” ׳¢׳ ׳׳¢׳׳“', icon: 'נ’×' },
  { name: '׳¨׳’׳™׳¢׳”', system: 'vagus nerve ג†’ Parasympathetic', physiology: '׳“׳•׳₪׳§ ׳™׳•׳¨׳“, ׳ ׳©׳™׳׳” ׳׳™׳˜׳™׳×', function: '׳©׳—׳–׳•׳¨ - ׳׳™׳–׳•׳ ׳׳—׳¨׳™ ׳׳—׳¥', icon: 'נ˜' },
  { name: '׳”׳×׳¨׳’׳©׳•׳×', system: 'Sympathetic ג†’ Cortisol', physiology: '׳׳“׳¨׳ ׳׳™׳, ׳¢׳™׳¨׳ ׳•׳×', function: '׳”׳›׳ ׳” - ׳׳•׳›׳ ׳•׳× ׳׳₪׳¢׳•׳׳”', icon: 'ג¡' },
  { name: '׳׳©׳׳”', system: 'mPFC ג†’ Amygdala', physiology: '׳“׳™׳›׳׳•׳ ׳§׳, ׳¨׳¦׳•׳ ׳׳×׳§׳', function: '׳—׳‘׳¨׳×׳™ - ׳©׳׳™׳¨׳” ׳¢׳ ׳©׳™׳×׳•׳£ ׳₪׳¢׳•׳׳”', icon: 'נ˜”' },
]

export default function BrainEmotions() {
  return (
    <BrainCard
      title="׳¨׳’׳©׳•׳× ׳•׳”׳׳•׳—"
      subtitle="׳”׳׳¢׳¨׳›׳× ׳”׳׳™׳׳‘׳™׳× ׳•׳׳¢׳‘׳¨"
      icon="ג₪ן¸"
      functions={EMOTIONS}
      accent="coral"
    />
  )
}
