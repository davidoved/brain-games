import BrainCard from './BrainCard'

const DISORDERS = [
  { name: 'Aphasia', desc: 'language impairment', types: 'Broca, Wernicke, global', icon: 'נ—£ן¸' },
  { name: 'Dysarthria', desc: 'motor speech', cause: 'weakness, incoordination', icon: 'נ‘„' },
  { name: 'Apraxia', desc: 'planning deficit', result: 'inconsistent errors', icon: 'נ§ ' },
  { name: 'Swallowing', desc: 'dysphagia', risk: 'aspiration pneumonia', icon: 'נ½ן¸' },
  { name: 'AAC', desc: 'augmentative communication', tools: 'boards, apps', icon: 'נ“±' },
]

export default function BrainSpeechTherapy() {
  return (
    <BrainCard
      title="׳§׳׳™׳ ׳׳•׳× ׳×׳§׳©׳•׳¨׳×"
      subtitle="׳©׳₪׳”, ׳‘׳׳™׳¢׳”, ׳×׳§׳©׳•׳¨׳×"
      icon="נ—£ן¸"
      functions={DISORDERS}
      accent="success"
    />
  )
}
