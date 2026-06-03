import BrainCard from './BrainCard'

const EXPERIMENTS = [
  { name: 'Phineas Gage', year: '1848', desc: '׳׳•׳˜ ׳—׳“׳¨ ׳“׳¨׳ ׳”׳׳•׳—', finding: '׳©׳™׳ ׳•׳™ ׳׳™׳©׳™׳•׳× ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳” PFC', impact: '׳”׳•׳›׳—׳” ׳©׳׳–׳•׳¨׳™׳ ׳©׳•׳ ׳™׳ = ׳×׳›׳•׳ ׳•׳× ׳©׳•׳ ׳•׳×', icon: 'ג’ן¸' },
  { name: 'H.M. Patient', year: '1953', desc: '׳”׳¡׳¨׳× ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳˜׳™׳₪׳•׳ ׳‘׳׳₪׳™׳׳₪׳¡׳™׳”', finding: '׳׳׳ ׳–׳™׳” ׳׳ ׳˜׳¨׳•׳’׳¨׳“׳™׳× - ׳׳ ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳“׳©׳™׳', impact: '׳”׳•׳›׳—׳× ׳×׳₪׳§׳™׳“ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳‘׳–׳™׳›׳¨׳•׳', icon: 'נ§ ' },
  { name: 'Split Brain', year: '1960s', desc: '׳—׳¦׳™׳™׳× ׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳', finding: '׳©׳ ׳™ ׳—׳¦׳׳™ ׳׳•׳— ׳¢׳•׳‘׳“׳™׳ ׳‘׳ ׳₪׳¨׳“', impact: '׳×׳•׳“׳¢׳” ׳׳₪׳•׳¦׳׳×? ׳—׳¦׳™ ׳™׳“ ׳©׳•׳׳˜׳×', icon: 'ג‚ן¸' },
  { name: 'Libet Experiment', year: '1983', desc: '׳׳“׳™׳“׳× RP ׳׳₪׳ ׳™ ׳”׳—׳׳˜׳”', finding: '׳”׳׳•׳— ׳׳—׳׳™׳˜ 300ms ׳׳₪׳ ׳™ ׳”׳׳•׳“׳¢׳•׳×', impact: '׳©׳׳׳•׳× ׳¢׳ free will', icon: 'ג±ן¸' },
  { name: 'Stanley Milgram', year: '1963', desc: '׳¦׳™׳™׳×׳ ׳•׳× ׳׳¡׳׳›׳•׳×', finding: '65% ׳”׳™׳• ׳׳•׳›׳ ׳™׳ ׳׳”׳›׳•׳× ׳—׳–׳§', impact: '׳›׳•׳—׳” ׳©׳ ׳¡׳׳›׳•׳× ׳¢׳ ׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™', icon: 'ג¡' },
  { name: 'Asch Conformity', year: '1951', desc: '׳ ׳™׳¡׳•׳™ ׳”׳×׳׳׳” ׳—׳‘׳¨׳×׳™׳×', finding: '75% ׳ ׳×׳ ׳• ׳×׳©׳•׳‘׳” ׳©׳’׳•׳™׳” ׳‘׳©׳ ׳׳—׳¥ ׳§׳‘׳•׳¦׳×׳™', impact: '׳”׳׳•׳— ׳׳¢׳“׳™׳£ ׳”׳×׳׳׳” ׳¢׳ ׳׳׳×', icon: 'נ‘¥' },
  { name: 'Placebo Effect', year: ' ongoing', desc: '׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•', finding: '׳׳•׳— ׳׳׳׳™׳ = ׳׳•׳— ׳׳¨׳₪׳', impact: 'endorphins, dopamine - ׳׳׳© ׳׳׳™׳×׳™', icon: 'נ’' },
  { name: 'Blindsight', year: '1974', desc: 'Weiskrantz - ׳¨׳•׳׳™׳ ׳‘׳׳™ ׳׳“׳¢׳×', finding: '׳׳˜׳•׳₪׳׳™׳ ׳¢׳ ׳₪׳’׳™׳¢׳” ׳•׳™׳–׳•׳׳׳™׳× ׳׳–׳”׳™׳', impact: '׳§׳©׳‘ ׳•׳™׳–׳•׳׳׳™ ׳׳׳ ׳׳•׳“׳¢׳•׳×', icon: 'נ‘ן¸' },
  { name: 'Rubber Hand', year: '1998', desc: '׳׳©׳׳™׳× ׳”׳™׳“ ׳”׳’׳•׳׳™׳×', finding: '׳”׳׳•׳— ׳׳׳©׳™׳ body image ׳—׳™׳¦׳•׳ ׳™', impact: 'Body schema ׳₪׳׳¡׳˜׳™', icon: 'נ–ן¸' },
  { name: 'Capgras', year: '1923', desc: '׳×׳¡׳׳•׳ ׳× ׳§׳׳₪׳’׳¨׳', finding: '׳׳›׳™׳¨׳™׳ ׳₪׳ ׳™׳ ׳׳‘׳ ׳׳ ׳—׳©׳™׳', impact: '׳”׳₪׳¨׳“׳” ׳‘׳™׳ ׳–׳™׳”׳•׳™ ׳•׳¨׳’׳©', icon: 'נ‘₪' },
  { name: 'Kent Cochrane', year: '2001', desc: 'KC - ׳׳׳ ׳–׳™׳” ׳׳‘׳׳™ hippocampus', finding: '׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™ ׳ ׳©׳׳¨, ׳׳₪׳™׳–׳•׳“׳™ ׳׳', impact: '׳”׳₪׳¨׳“׳” ׳‘׳™׳ ׳–׳™׳›׳¨׳•׳ ׳•׳×', icon: 'נ“' },
  { name: 'Molaison', year: '2008', desc: '׳׳•׳•׳× ׳©׳ H.M.', finding: '׳׳•׳—׳• ׳ ׳—׳§׳¨ - hippocampus ׳§׳˜׳', impact: '2000+ ׳׳—׳§׳¨׳™׳ ׳׳‘׳•׳¡׳¡׳™ H.M.', icon: 'נ”¬' },
  { name: 'Morris Water Maze', year: '1981', desc: '׳׳‘׳•׳ ׳׳™׳', finding: '׳¢׳›׳‘׳¨׳™׳ ׳׳׳ hippocampus ׳׳ ׳ ׳™׳•׳•׳˜׳•', impact: '׳”׳•׳›׳—׳× ׳×׳₪׳§׳™׳“ hippocampus ׳‘׳ ׳™׳•׳•׳˜', icon: 'נ­' },
  { name: 'Monkey Love', year: '1958', desc: 'Harlow - ׳׳”׳‘׳× ׳§׳•׳£', finding: '׳§׳©׳¨ ׳—׳©׳•׳‘ ׳™׳•׳×׳¨ ׳׳׳•׳›׳', impact: 'Attachment theory', icon: 'נµ' },
  { name: 'Pavlov', year: '1902', desc: '׳›׳׳‘׳™׳ ׳•׳₪׳¢׳׳•׳', finding: '׳”׳×׳ ׳™׳” ׳§׳׳׳¡׳™׳×', impact: 'Behaviorism, learning theory', icon: 'נ””' },
]

export default function BrainFamousExperiments() {
  return (
    <BrainCard
      title="׳ ׳™׳¡׳•׳™׳™׳ ׳׳₪׳•׳¨׳¡׳׳™׳ ׳‘׳׳•׳—"
      subtitle="׳ ׳™׳¡׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳”׳‘׳ ׳” ׳©׳׳ ׳•"
      icon="נ”¬"
      functions={EXPERIMENTS}
      accent="accent"
    />
  )
}
