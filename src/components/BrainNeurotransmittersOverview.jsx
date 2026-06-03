import BrainCard from './BrainCard'

const NTs = [
  { name: 'Glutamate', role: 'excitatory ג€” 90% synapses', disease: 'excitotoxicity ג€” stroke', icon: 'ג¡' },
  { name: 'GABA', role: 'inhibitory ג€” ׳¨׳’׳™׳¢׳”', disease: 'anxiety, epilepsy', icon: 'נ˜' },
  { name: 'Dopamine', role: 'reward, motivation', disease: 'Parkinson, schizophrenia', icon: 'נ˜' },
  { name: 'Serotonin', role: 'mood, sleep, appetite', disease: 'depression, OCD', icon: 'נ' },
  { name: 'Acetylcholine', role: 'learning, memory, muscle', disease: 'Alzheimer ג€” myasthenia', icon: 'נ“' },
]

export default function BrainNeurotransmittersOverview() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ג€” ׳¡׳§׳™׳¨׳”"
      subtitle="5 ׳”׳׳¡׳ ׳’׳³׳¨׳™׳ ׳”׳¢׳™׳§׳¨׳™׳™׳"
      icon="ג—ן¸"
      functions={NTs}
      accent="accent"
    />
  )
}
