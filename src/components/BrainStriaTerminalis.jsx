import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Amygdala', desc: '׳׳׳™׳’׳“׳׳” ג€” output', role: 'main output pathway of amygdala', icon: 'נ’—' },
  { name: 'Bed', desc: '׳’׳¨׳¢׳™׳ ׳׳™׳˜׳× ג€” BST', role: 'projects to bed nucleus of stria terminalis', icon: 'נ›ן¸' },
  { name: 'Fear', desc: '׳₪׳—׳“ ג€” anxiety', role: 'extended amygdala circuit for fear', icon: 'נ˜°' },
  { name: 'Hormones', desc: '׳”׳•׳¨׳׳•׳ ׳™׳ ג€” stress', role: 'HPA axis modulation', icon: 'נ§×' },
  { name: 'Sex', desc: '׳׳™׳ ג€” behavior', role: 'involved in sexual & social behavior', icon: 'ג₪ן¸' },
]

export default function BrainStriaTerminalis() {
  return (
    <BrainCard
      title="׳₪׳¡ ׳”׳׳¡׳•׳£"
      subtitle="Stria Terminalis ג€” ׳”׳₪׳׳˜ ׳©׳ ׳”׳׳׳™׳’׳“׳׳”."
      icon="ד€°ן¸"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
