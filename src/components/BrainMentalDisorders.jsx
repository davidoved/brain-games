import BrainCard from './BrainCard'

const DISORDERS = [
  { name: 'ADHD', desc: '׳”׳₪׳¨׳¢׳× ׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳–', brain: 'PFC, striatum, dopamine - ׳‘׳§׳¨׳” ׳™׳¨׳•׳“׳”', symptoms: '׳§׳©׳‘ ׳׳•׳₪׳¦׳¥, ׳׳™׳׳₪׳•׳׳¡׳™׳‘׳™׳•׳×, ׳”׳™׳₪׳¨׳׳§׳˜׳™׳‘׳™׳•׳×', icon: 'ג¡' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ׳§׳׳™׳ ׳™', brain: 'hippocampus shrinks, PFC, amygdala', symptoms: '׳¢׳¦׳‘׳•׳×, ׳׳ ׳¨׳’׳™׳” ׳™׳¨׳•׳“׳”, insomnia, ׳׳•׳‘׳“׳ ׳¢׳ ׳™׳™׳', icon: 'נ˜”' },
  { name: 'Anxiety', desc: '׳—׳¨׳“׳” ׳׳•׳’׳‘׳¨׳×', brain: 'amygdala hyperactive, PFC cannot inhibit', symptoms: '׳₪׳—׳“ ׳׳•׳₪׳¨׳–, ׳¨׳¢׳“, ׳ ׳©׳™׳׳” ׳׳”׳™׳¨׳”', icon: 'נ˜°' },
  { name: 'PTSD', desc: '׳”׳₪׳¨׳¢׳× ׳“׳—׳§ ׳₪׳•׳¡׳˜-׳˜׳¨׳׳•׳׳˜׳™׳×', brain: 'amygdala overactive, hippocampus smaller', symptoms: '׳₪׳׳׳©׳‘׳§׳™׳, ׳”׳™׳׳ ׳¢׳•׳×, hypervigilance', icon: 'נ’¥' },
  { name: 'OCD', desc: '׳”׳₪׳¨׳¢׳” ׳˜׳•׳¨׳“׳ ׳™׳×-׳›׳₪׳™׳™׳×׳™׳×', brain: 'orbitofrontal cortex, basal ganglia loop', symptoms: '׳׳—׳©׳‘׳•׳× ׳˜׳•׳¨׳“׳ ׳™׳•׳×, ׳˜׳§׳¡׳™׳ ׳›׳₪׳™׳™׳×׳™׳™׳', icon: 'נ”„' },
  { name: 'Schizophrenia', desc: '׳¡׳›׳™׳–׳•׳₪׳¨׳ ׳™׳”', brain: 'dopamine dysregulation, PFC hypoactivity', symptoms: '׳”׳–׳™׳•׳×, ׳“׳usions, ׳—׳©׳™׳‘׳” ׳׳‘׳•׳׳‘׳׳×', icon: 'נ€' },
  { name: 'Bipolar', desc: '׳”׳₪׳¨׳¢׳” ׳“׳•-׳§׳•׳˜׳‘׳™׳×', brain: 'dopamine, circadian rhythms, PFC', symptoms: '׳׳ ׳™׳” vs ׳“׳™׳›׳׳•׳ - ׳׳—׳–׳•׳¨׳™׳•׳× ׳§׳™׳¦׳•׳ ׳™׳×', icon: 'נ­' },
  { name: 'Autism', desc: '׳׳•׳˜׳™׳–׳', brain: 'overconnectivity local, underconnectivity global', symptoms: '׳§׳•׳©׳™ ׳—׳‘׳¨׳×׳™, ׳—׳–׳¨׳×׳™׳•׳×, ׳¨׳’׳™׳©׳•׳× ׳—׳•׳©׳™׳×', icon: 'נ§©' },
  { name: 'Phobia', desc: '׳₪׳•׳‘׳™׳” ׳¡׳₪׳¦׳™׳₪׳™׳×', brain: 'amygdala conditioning - overgeneralization', symptoms: '׳₪׳—׳“ ׳׳•׳₪׳¨׳– ׳׳’׳™׳¨׳•׳™ ׳¡׳₪׳¦׳™׳₪׳™', icon: 'נ•·ן¸' },
  { name: 'Panic', desc: '׳”׳₪׳¨׳¢׳× ׳₪׳׳ ׳™׳§׳”', brain: 'locus coeruleus, amygdala, misinterpretation', symptoms: '׳”׳×׳§׳₪׳™ ׳₪׳׳ ׳™׳§׳” ׳₪׳×׳׳•׳׳™׳™׳', icon: 'נ˜±' },
  { name: 'Social Anxiety', desc: '׳—׳¨׳“׳” ׳—׳‘׳¨׳×׳™׳×', brain: 'amygdala, insula, self-focused attention', symptoms: '׳₪׳—׳“ ׳׳‘׳™׳§׳•׳¨׳×, ׳”׳™׳׳ ׳¢׳•׳× ׳—׳‘׳¨׳×׳™׳×', icon: 'נ‘¥' },
  { name: 'Insomnia', desc: '׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”', brain: 'hyperarousal, HPA axis, circadian', symptoms: '׳§׳•׳©׳™ ׳‘׳”׳™׳¨׳“׳׳•׳×, ׳”׳×׳¢׳•׳¨׳¨׳•׳™׳•׳×, ׳©׳™׳ ׳” ׳׳ ׳׳¨׳¢׳ ׳ ׳×', icon: 'נ˜´' },
  { name: 'Eating Disorders', desc: '׳”׳₪׳¨׳¢׳•׳× ׳׳›׳™׳׳”', brain: 'insula, reward system, body image', symptoms: '׳׳ ׳•׳¨׳§׳¡׳™׳”, ׳‘׳•׳׳™׳׳™׳”, ׳”׳₪׳¨׳¢׳× ׳׳›׳™׳׳”', icon: 'נ½ן¸' },
  { name: 'Addiction', desc: '׳”׳×׳׳›׳¨׳•׳×', brain: 'dopamine reward system hijacked, PFC', symptoms: 'craving, tolerance, withdrawal, loss of control', icon: 'נ’‰' },
  { name: 'Tourette', desc: '׳×׳¡׳׳•׳ ׳× ׳˜׳•׳¨׳˜', brain: 'basal ganglia, dopamine, PFC', symptoms: '׳˜׳™׳§׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳§׳•׳׳™׳™׳', icon: 'נ—£ן¸' },
]

export default function BrainMentalDisorders() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©׳™׳•׳× ׳•׳”׳׳•׳—"
      subtitle="׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©׳™׳•׳×"
      icon="נ§ "
      functions={DISORDERS}
      accent="primary"
    />
  )
}
