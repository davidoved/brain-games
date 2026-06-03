import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dopamine', desc: '׳׳§׳•׳¨ ג€” ׳׳¡׳׳•׳ nigrostriatal', role: '60% ׳׳“׳•׳₪׳׳™׳ ׳”׳׳•׳—', icon: 'ג¡' },
  { name: 'Parkinson', desc: '׳׳•׳•׳× ׳×׳׳™ ג€” pars compacta', role: ' tremor, bradykinesia, rigidity', icon: 'נ§' },
  { name: 'L-DOPA', desc: '׳˜׳™׳₪׳•׳ ג€” ׳×׳¨׳•׳₪׳” ׳–׳”׳‘', role: '׳׳”׳₪׳•׳ ׳׳“׳•׳₪׳׳™׳ ׳‘׳׳•׳—', icon: 'נ’' },
  { name: 'BG Loop', desc: '׳‘׳–׳ ׳’׳ ׳’׳׳™׳” ג€” ׳™׳¦׳™׳׳”', role: 'GABA/DA balance ג€” ׳×׳ ׳•׳¢׳”', icon: 'ג™»ן¸' },
  { name: 'Alpha-Syn', desc: 'Lewy bodies ג€” ׳¦׳‘׳™׳¨׳”', role: 'misfolded ג€” neurodegeneration', icon: 'נ§¶' },
]

export default function BrainSubstantiaNigra() {
  return (
    <BrainCard
      title="׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”"
      subtitle="׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ג€” ׳׳₪׳×׳— ׳׳×׳ ׳•׳¢׳”."
      icon="ג«"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
