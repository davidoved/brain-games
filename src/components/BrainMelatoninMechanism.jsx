import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Synthesis', desc: 'tryptophan ג†’ serotonin', location: 'pineal gland', icon: 'נ™' },
  { name: 'Rhythm', desc: 'circadian', peak: '2-4 AM', icon: 'ג°' },
  { name: 'Light', desc: 'suppresses release', mechanism: 'ipRGC ג†’ SCN', icon: 'נ’¡' },
  { name: 'Receptors', desc: 'MT1, MT2', MT1: 'sleep onset', MT2: 'phase shift', icon: 'נ”¬' },
  { name: 'Supplement', desc: 'jet lag, insomnia', timing: '0.5-5 mg, 30 min before', icon: 'נ’' },
]

export default function BrainMelatoninMechanism() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳׳׳˜׳•׳ ׳™׳"
      subtitle="׳”׳•׳¨׳׳•׳ ׳”׳׳™׳׳” ג€” ׳׳׳—׳•׳¨׳™ ׳”׳§׳׳¢׳™׳"
      icon="נ™"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
