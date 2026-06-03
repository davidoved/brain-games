import BrainCard from './BrainCard'

const ANIMALS = [
  { name: '׳׳“׳', weight: 1400, neurons: '86 ׳׳™׳׳™׳׳¨׳“', ratio: '1:1', encephalization: 7.8, iq_equiv: '100 (baseline)', unique: '׳©׳₪׳”, ׳×׳•׳“׳¢׳”, ׳›׳׳™׳, ׳×׳¨׳‘׳•׳×', icon: 'נ§‘' },
  { name: '׳“׳•׳׳₪׳™׳', weight: 1600, neurons: '5.8 ׳׳™׳׳™׳׳¨׳“', ratio: '1:275', encephalization: 5.3, iq_equiv: '~40-50', unique: 'echolocation, signature whistles, cooperative problem solving', icon: 'נ¬' },
  { name: '׳₪׳™׳', weight: 5000, neurons: '257 ׳׳™׳׳™׳׳¨׳“', ratio: '1:19', encephalization: 1.5, iq_equiv: '~35-45', unique: '3x neurons than humans, mirror self-recognition, grief rituals', icon: 'נ˜' },
  { name: '׳©׳™׳׳₪׳ ׳–׳”', weight: 400, neurons: '7 ׳׳™׳׳™׳׳¨׳“', ratio: '1:57', encephalization: 2.5, iq_equiv: '~40-50', unique: 'tool use, theory of mind, sign language learning', icon: 'נµ' },
  { name: '׳¢׳•׳¨׳‘', weight: 15, neurons: '1.2 ׳׳™׳׳™׳׳¨׳“', ratio: '1:8', encephalization: 2.5, iq_equiv: '~30-40', unique: 'planning for future, tool fabrication, theory of mind', icon: 'נ¦' },
  { name: '׳›׳׳‘', weight: 70, neurons: '530 ׳׳™׳׳™׳•׳', ratio: '1:13', encephalization: 1.2, iq_equiv: '~25-35', unique: 'social cognition, word learning (~1000 words), emotional reading', icon: 'נ•' },
  { name: '׳—׳×׳•׳', weight: 30, neurons: '250 ׳׳™׳׳™׳•׳', ratio: '1:12', encephalization: 1.0, iq_equiv: '~20-30', unique: 'sensory processing, spatial memory, independent problem solving', icon: 'נ±' },
  { name: '׳×׳׳ ׳•׳', weight: 300, neurons: '500 ׳׳™׳׳™׳•׳', ratio: '1:3', encephalization: 'N/A (invertebrate)', iq_equiv: '~25-35', unique: 'two-thirds neurons in arms, tool use, camouflage intelligence', icon: 'נ™' },
  { name: 'C. elegans', weight: '0.0003', neurons: '302', ratio: 'N/A', encephalization: 'N/A', iq_equiv: 'N/A', unique: 'fully mapped connectome ג€” every synapse known', icon: 'נ×±' },
]

export default function BrainAnimalIntelligence() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳‘׳׳׳׳›׳× ׳”׳—׳™׳•׳×"
      subtitle="9 ׳׳™׳ ׳™׳ ג€” ׳ ׳₪׳— ׳׳•׳—, ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳™׳™׳—׳•׳“׳™׳•׳× ׳•׳”׳©׳•׳•׳׳” ׳׳׳“׳."
      icon="נ"
      functions={ANIMALS}
      accent="primary"
    />
  )
}
