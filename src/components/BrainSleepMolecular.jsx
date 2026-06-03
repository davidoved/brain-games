import BrainCard from './BrainCard'

const MOLECULES = [
  { name: 'Adenosine', desc: 'sleep pressure', mechanism: 'A1 receptor inhibition', icon: 'ג¡' },
  { name: 'Melatonin', desc: 'circadian signal', source: 'pineal', icon: 'נ™' },
  { name: 'Orexin', desc: 'wake promoting', loss: 'narcolepsy', icon: 'נ”¥' },
  { name: 'GABA', desc: 'sleep onset', location: 'VLPO', icon: 'נ›‘' },
  { name: 'Cytokines', desc: 'IL-1, TNF', effect: 'infection ג†’ sleepiness', icon: 'נ¦ ' },
]

export default function BrainSleepMolecular() {
  return (
    <BrainCard
      title="׳׳•׳׳§׳•׳׳•׳× ׳©׳™׳ ׳”"
      subtitle="׳›׳™׳׳™׳” ׳©׳ ׳׳¦׳‘׳™׳"
      icon="נ§¬"
      functions={MOLECULES}
      accent="accent"
    />
  )
}
