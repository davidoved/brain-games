import BrainCard from './BrainCard'

const HORMONES = [
  { name: 'Cortisol', source: '׳§׳•׳¨׳˜׳§׳¡ ׳׳“׳¨׳ ׳', function: '׳×׳’׳•׳‘׳× ׳׳—׳¥, ׳׳˜׳‘׳•׳׳™׳–׳', brainEffect: '׳‘׳׳™׳ ׳•׳ ׳’׳‘׳•׳”: ׳₪׳’׳™׳¢׳” ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳–׳™׳›׳¨׳•׳', icon: 'ג¡' },
  { name: 'Dopamine', source: 'VTA, substantia nigra', function: '׳×׳’׳׳•׳, ׳׳•׳˜׳™׳‘׳¦׳™׳”, ׳×׳ ׳•׳¢׳”', brainEffect: '׳׳‘׳§׳¨ learning, pleasure, Parkinson', icon: 'נ’' },
  { name: 'Serotonin', source: 'Raphe nuclei', function: '׳׳¦׳‘ ׳¨׳•׳—, ׳©׳™׳ ׳”, ׳×׳™׳׳‘׳•׳', brainEffect: '׳“׳™׳›׳׳•׳, ׳—׳¨׳“׳”, OCD', icon: 'נ' },
  { name: 'Norepinephrine', source: 'Locus Coeruleus', function: '׳¢׳™׳¨׳ ׳•׳×, ׳§׳©׳‘, ׳׳—׳¥', brainEffect: 'ADHD, ׳₪׳׳ ׳™׳§׳”, ׳—׳¨׳“׳”', icon: 'נ”¥' },
  { name: 'Acetylcholine', source: 'Basal forebrain, brainstem', function: '׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘, REM', brainEffect: '׳׳׳¦׳”׳™׳™׳׳¨, myasthenia gravis', icon: 'נ’¡' },
  { name: 'GABA', source: 'Interneurons everywhere', function: '׳¢׳™׳›׳•׳‘, ׳¨׳’׳™׳¢׳”', brainEffect: '׳—׳¨׳“׳”, ׳׳₪׳™׳׳₪׳¡׳™׳”, ׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”', icon: 'נ›¡ן¸' },
  { name: 'Glutamate', source: '70% synapses', function: '׳¢׳•׳¨׳¨׳•׳×, ׳׳׳™׳“׳”', brainEffect: 'Excitotoxicity, ׳׳₪׳™׳׳₪׳¡׳™׳”', icon: 'ג¡' },
  { name: 'Oxytocin', source: 'Hypothalamus ג†’ Posterior Pituitary', function: '׳§׳©׳¨, ׳׳׳•׳, ׳׳™׳“׳”', brainEffect: '׳׳•׳˜׳™׳–׳, ׳¡׳•׳¦׳™׳׳׳™׳•׳×, ׳§׳©׳¨׳™׳', icon: 'ג₪ן¸' },
  { name: 'Vasopressin', source: 'Hypothalamus', function: '׳׳™׳–׳•׳ ׳׳™׳, ׳–׳™׳›׳¨׳•׳ ׳—׳‘׳¨׳×׳™', brainEffect: '׳׳•׳˜׳™׳–׳, ׳׳’׳¨׳¡׳™׳”, ׳–׳™׳›׳¨׳•׳', icon: 'נ’§' },
  { name: 'Melatonin', source: 'Pineal gland', function: '׳׳—׳–׳•׳¨ ׳©׳™׳ ׳”-׳¢׳¨׳•׳×', brainEffect: '׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”, jet lag, ׳׳¦׳‘ ׳¨׳•׳—', icon: 'נ™' },
  { name: 'Testosterone', source: 'Testes, ovaries, adrenal', function: '׳”׳×׳ ׳”׳’׳•׳×, ׳׳™׳ ׳™׳•׳×, ׳¢׳¦׳׳™׳•׳×', brainEffect: '׳׳’׳¨׳¡׳™׳”, libido, ׳׳¨׳—׳‘ ׳¨׳•׳•׳—׳”', icon: 'נ’×' },
  { name: 'Estrogen', source: 'Ovaries, testes, brain', function: '׳׳—׳–׳•׳¨׳™׳•׳×, ׳–׳™׳›׳¨׳•׳, ׳¨׳’׳©', brainEffect: 'PMS, ׳“׳™׳›׳׳•׳ ׳׳׳—׳¨ ׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳', icon: 'נ¸' },
  { name: 'Progesterone', source: 'Ovaries, placenta', function: '׳”׳¨׳™׳•׳, ׳¨׳’׳™׳¢׳”, ׳©׳™׳ ׳”', brainEffect: 'GABA-like, ׳¨׳’׳™׳¢׳”, ׳“׳™׳›׳׳•׳', icon: 'נ₪°' },
  { name: 'Thyroid', source: 'Thyroid gland', function: '׳׳˜׳‘׳•׳׳™׳–׳, ׳׳ ׳¨׳’׳™׳”', brainEffect: 'Hypo = ׳“׳™׳›׳׳•׳, Hyper = ׳—׳¨׳“׳”', icon: 'נ¦‹' },
  { name: 'Insulin', source: 'Pancreas', function: '׳’׳׳•׳§׳•׳–, ׳׳ ׳¨׳’׳™׳”', brainEffect: 'Type 3 diabetes, ׳“׳׳ ׳¦׳™׳”', icon: 'נ©¸' },
]

export default function BrainHormones() {
  return (
    <BrainCard
      title="׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳”׳׳•׳—"
      subtitle="׳”׳©׳₪׳¢׳” ׳›׳™׳׳™׳× ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”"
      icon="נ§×"
      functions={HORMONES}
      accent="secondary"
    />
  )
}
