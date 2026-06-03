import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Amygdala', desc: '׳׳׳™׳’׳“׳׳” ג€” sensitized', role: 'hyper-responsive to trauma cues', icon: 'נ’—' },
  { name: 'Hippocampus', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” shrinkage', role: 'smaller hippocampus in PTSD', icon: 'נ§ ' },
  { name: 'Prefrontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” hypoactive', role: 'reduced top-down fear regulation', icon: 'נ“‰' },
  { name: 'Flashbacks', desc: '׳”׳‘׳–׳§׳™׳ ג€” intrusion', role: 'intrusive re-experiencing of trauma', icon: 'ג¡' },
  { name: 'HPA', desc: '׳¦׳™׳¨ HPA ג€” dysregulated', role: 'chronic stress hormone elevation', icon: 'נ§×' },
]

export default function BrainPTSD() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳× ׳“׳—׳§ ׳₪׳•׳¡׳˜-׳˜׳¨׳׳•׳׳˜׳™׳×"
      subtitle="PTSD ג€” ׳׳׳™׳’׳“׳׳” ׳¨׳’׳™׳©׳” ׳•׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳§׳˜׳."
      icon="ג¡"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
