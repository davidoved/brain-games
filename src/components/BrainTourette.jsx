import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Tics', desc: '׳×׳™׳§׳™׳ ג€” motor/vocal', role: 'involuntary repetitive movements & sounds', icon: 'נ”„' },
  { name: 'BasalGanglia', desc: '׳‘׳–׳ ׳’׳ ׳’׳׳™׳” ג€” dysfunction', role: 'striatal circuitry abnormality', icon: 'ג«' },
  { name: 'Prefrontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” inhibition', role: 'impaired inhibitory control circuits', icon: 'נ§ ' },
  { name: 'Onset', desc: '׳”׳×׳—׳׳” ג€” childhood', role: 'typically begins between 5-10 years', icon: 'נ‘¶' },
  { name: 'Coprolalia', desc: '׳§׳•׳₪׳¨׳•׳׳׳™׳” ג€” swearing', role: 'involuntary utterance of obscenities', icon: 'נ’¬' },
]

export default function BrainTourette() {
  return (
    <BrainCard
      title="׳×׳¡׳׳•׳ ׳× ׳˜׳•׳¨׳˜"
      subtitle="Tourette ג€” ׳×׳™׳§׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳§׳•׳׳™׳™׳."
      icon="נ”„"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
