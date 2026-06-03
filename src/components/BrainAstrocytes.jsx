import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Homeostasis', desc: '׳׳™׳–׳•׳ ׳™׳•׳ ג€” K+, Ca2+', role: '׳׳•׳ ׳¢׳™׳ hyperexcitability', icon: 'ג–ן¸' },
  { name: 'Glutamate Uptake', desc: '׳¡׳₪׳™׳’׳” ג€” ׳׳ ׳™׳¢ excitotoxicity', role: 'GLT-1, GLAST transporters', icon: 'נ§½' },
  { name: 'Synaptic Support', desc: 'tripartite synapse ג€” ׳©׳׳™׳©׳™', role: '׳©׳—׳¨׳•׳¨ gliotransmitters', icon: 'נ”—' },
  { name: 'BBB', desc: 'induce ׳—׳¡׳ ׳“׳-׳׳•׳—', role: 'tight junctions ג€” endothelial', icon: 'נ›¡ן¸' },
  { name: 'Glymphatic', desc: '׳ ׳™׳§׳•׳™ ג€” ׳׳¢׳¨׳›׳× ׳ ׳™׳§׳•׳–', role: 'aquafer ג€” ׳׳•׳‘׳™׳׳™׳ CSF', icon: 'נ§¹' },
]

export default function BrainAstrocytes() {
  return (
    <BrainCard
      title="׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳"
      subtitle="׳×׳׳™ ׳›׳•׳›׳‘ ג€” ׳™׳•׳×׳¨ ׳׳ ׳•׳™׳¨׳•׳ ׳™׳!"
      icon="ג­"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
