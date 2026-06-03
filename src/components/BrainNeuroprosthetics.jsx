import BrainCard from './BrainCard'

const DEVICES = [
  { name: 'Cochlear', desc: 'bionic ear', mechanism: 'electrode ג†’ auditory nerve', icon: 'נ‘‚' },
  { name: 'Retinal', desc: 'bionic eye', mechanism: 'camera ג†’ electrode array', icon: 'נ‘ן¸' },
  { name: 'Motor', desc: 'limb control', mechanism: 'EMG ג†’ servo motor', icon: 'נ¦¾' },
  { name: 'Sensory', desc: 'touch feedback', mechanism: 'pressure ג†’ nerve', icon: 'ג‹' },
  { name: 'Cognitive', desc: 'memory prosthesis', target: 'hippocampus ג€” epilepsy', icon: 'נ§ ' },
]

export default function BrainNeuroprosthetics() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳₪׳¨׳•׳¡׳×׳˜׳™׳§׳”"
      subtitle="׳—׳׳§׳™ ׳—׳™׳׳•׳£ ׳—׳©׳׳׳™׳™׳ ׳׳׳•׳—"
      icon="נ¦¿"
      functions={DEVICES}
      accent="coral"
    />
  )
}
