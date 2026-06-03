import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Invasive', desc: 'microelectrode array', resolution: 'single neuron', risk: 'surgery, scar', icon: 'נ”¬' },
  { name: 'ECoG', desc: 'surface ג€” cortex', resolution: 'population', risk: 'craniotomy', icon: 'נ§ ' },
  { name: 'Non-invasive', desc: 'EEG, fNIRS', resolution: 'poor spatial', risk: 'none', icon: 'נ“¡' },
  { name: 'Cursor', desc: '2D control', use: 'paralyzed ג€” communication', icon: 'נ–±ן¸' },
  { name: 'Prosthetic', desc: 'robotic arm', use: 'motor cortex ג†’ movement', icon: 'נ¦¾' },
]

export default function BrainBrainComputerInterface() {
  return (
    <BrainCard
      title="BCI ג€” ׳׳•׳—-׳׳—׳©׳‘"
      subtitle="׳׳—׳©׳‘׳” ׳™׳©׳™׳¨׳” ג€” ׳׳•׳— ׳©׳•׳׳˜ ׳‘׳׳›׳•׳ ׳”"
      icon="נ§ נ’»"
      functions={TYPES}
      accent="coral"
    />
  )
}
