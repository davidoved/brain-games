import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Enrichment', desc: 'complex environment', result: 'more synapses', icon: 'נ¨' },
  { name: 'Deprivation', desc: 'sensory loss', result: 'cortical takeover', icon: 'נ«' },
  { name: 'Training', desc: 'skill learning', example: 'music, juggling', icon: 'נ¯' },
  { name: 'Recovery', desc: 'post-injury', mechanism: 'perilesional reorg', icon: 'נ¥' },
  { name: 'Bilingual', desc: 'two languages', result: 'cognitive reserve', icon: 'נ—£ן¸' },
]

export default function BrainExperiencePlasticity() {
  return (
    <BrainCard
      title="׳₪׳׳¡׳˜׳™׳•׳× ׳׳‘׳•׳¡׳¡׳× ׳—׳•׳•׳™׳”"
      subtitle="׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳׳—׳™׳™׳"
      icon="נ±"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
