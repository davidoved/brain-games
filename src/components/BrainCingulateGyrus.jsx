import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Emotion', desc: '׳¨׳’׳© ג€” regulation', role: 'anterior cingulate ג†’ emotional salience', icon: 'נ’—' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” affective component', role: 'perceives the unpleasantness of pain', icon: 'נ©¹' },
  { name: 'Conflict', desc: '׳§׳•׳ ׳₪׳׳™׳§׳˜ ג€” monitoring', role: 'ACC detects cognitive conflict/errors', icon: 'ג”ן¸' },
  { name: 'Autonomic', desc: '׳׳•׳˜׳•׳ ׳•׳׳™ ג€” regulation', role: 'posterior cingulate ג†’ visceromotor', icon: 'נ«€' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” spatial', role: 'retrosplenial cortex ג†’ navigation memory', icon: 'נ—÷ן¸' },
]

export default function BrainCingulateGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳§׳™׳ ׳’׳•׳׳˜׳™"
      subtitle="Cingulate Gyrus ג€” ׳’׳©׳¨ ׳‘׳™׳ ׳¨׳’׳©, ׳›׳׳‘ ׳•׳–׳™׳›׳¨׳•׳."
      icon="נ”„"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
