import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Pleasure', desc: '׳”׳ ׳׳” ג€” reward', role: 'septal stimulation = intense pleasure', icon: 'נ˜' },
  { name: 'Rage', desc: '׳–׳¢׳ ג€” inhibition', role: 'suppresses hypothalamic aggression', icon: 'נ˜ ' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” hippocampus', role: 'connected to hippocampus via fornix', icon: 'נ§ ' },
  { name: 'NAc', desc: 'NAc ג€” connection', role: 'links to nucleus accumbens', icon: 'נ’' },
  { name: 'SelfStim', desc: '׳’׳™׳¨׳•׳™ ׳¢׳¦׳׳™ ג€” ICSS', role: 'most potent intracranial self-stimulation', icon: 'ג¡' },
]

export default function BrainSeptalNuclei() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳™ ׳”׳׳—׳™׳¦׳”"
      subtitle="Septal Nuclei ג€” ׳׳¨׳›׳– ׳”׳”׳ ׳׳” ׳•׳”׳“׳™׳›׳•׳™."
      icon="נ›¡ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
