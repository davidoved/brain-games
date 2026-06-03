import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dura', desc: '׳§׳©׳” ג€” ׳¢׳¦׳׳” ׳›׳₪׳•׳׳”', role: 'venous sinuses ג€” CSF drainage', icon: 'נ›¡ן¸' },
  { name: 'Arachnoid', desc: '׳¢׳›׳‘׳™׳©׳™׳× ג€” CSF float', role: 'subarachnoid space ג€” vessels', icon: 'נ•¸ן¸' },
  { name: 'Pia', desc: '׳¨׳›׳” ג€” ׳¦׳׳•׳“׳” ׳׳׳•׳—', role: 'follows every sulcus & gyrus', icon: 'נ§ ' },
  { name: 'Subdural', desc: '׳׳“׳•׳¨׳” ׳×׳×׳™׳× ג€” hematoma', role: 'bridging veins tear ג€” bleeding', icon: 'נ©¸' },
  { name: 'Meningitis', desc: '׳“׳׳§׳× ג€” infection', role: 'bacterial/viral ג€” stiff neck', icon: 'נ¡ן¸' },
]

export default function BrainMeninges() {
  return (
    <BrainCard
      title="׳”׳§׳¨׳•׳׳•׳× ׳”׳׳•׳—׳™׳•׳×"
      subtitle="׳©׳׳•׳© ׳§׳¨׳•׳׳™׳ ג€” ׳”׳’׳ ׳”, CSF, ׳׳’׳¢."
      icon="נ¥¥"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
