import BrainCard from './BrainCard'

const REGIONS = [
  { name: 'Cerebral Cortex', desc: '6 ׳©׳›׳‘׳•׳× ג€” 20 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳׳—׳¨׳׳™׳× ׳׳—׳©׳™׳‘׳” ׳’׳‘׳•׳”׳”.', icon: 'נ§ ', neurons: '20B' },
  { name: 'Hippocampus', desc: '׳–׳™׳›׳¨׳•׳ ׳•׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™. ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳׳‘׳•׳’׳¨׳™׳.', icon: 'נ¦„', neurons: '40M' },
  { name: 'Amygdala', desc: '׳¨׳’׳©׳•׳×, ׳₪׳—׳“ ׳•׳×׳’׳׳•׳. ׳׳—׳•׳‘׳¨ ׳׳›׳ ׳׳–׳•׳¨׳™ ׳”׳׳™׳׳‘׳™׳§׳”.', icon: 'נ˜¨', neurons: '13M' },
  { name: 'Basal Ganglia', desc: '׳×׳ ׳•׳¢׳”, ׳׳׳™׳“׳” ׳•׳”׳¨׳’׳׳™׳. ׳׳¢׳’׳׳™׳ ׳׳’׳¢׳™׳׳™׳ ׳•׳׳¨׳—׳™׳‘׳™׳.', icon: 'ג™ן¸', neurons: '100M' },
  { name: 'Cerebellar Cortex', desc: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳•׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×. ׳׳¦׳₪׳™׳₪׳•׳× ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳”׳’׳‘׳•׳”׳” ׳‘׳¢׳•׳׳.', icon: 'נ“', neurons: '50B' },
]

export default function BrainGrayMatter() {
  return (
    <BrainCard
      title="׳—׳•׳׳¨ ׳׳₪׳•׳¨"
      subtitle="׳׳–׳•׳¨׳™ ׳”׳¢׳™׳‘׳•׳“ ג€” 60% ׳׳ ׳₪׳— ׳”׳׳•׳—. ׳׳›׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳“׳ ׳“׳¨׳™׳˜׳™׳ ׳•׳¡׳™׳ ׳₪׳¡׳•׳×."
      icon="נ§ "
      functions={REGIONS}
      accent="warning"
    />
  )
}
