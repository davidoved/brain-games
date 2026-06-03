import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Heart Rate', desc: '׳§׳¦׳‘ ׳׳‘ ג€” cardio', role: 'nucleus tractus solitarius', icon: 'ג₪ן¸' },
  { name: 'Breathing', desc: '׳ ׳©׳™׳׳” ג€” automatic', role: 'VRG + DRG ג€” rhythm', icon: 'נ«' },
  { name: 'Blood Pressure', desc: '׳׳—׳¥ ׳“׳ ג€” baroreflex', role: 'carotid/aortic sensors', icon: 'נ©¸' },
  { name: 'Vomiting', desc: '׳”׳§׳׳” ג€” emetic center', role: 'chemoreceptor trigger zone', icon: 'נ₪¢' },
  { name: 'Swallow', desc: '׳‘׳׳™׳¢׳” ג€” deglutition', role: 'coordinated ג€” pharynx/larynx', icon: 'נ½ן¸' },
]

export default function BrainMedullaOblongata() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳׳¨׳•׳"
      subtitle="׳”׳‘׳¡׳™׳¡ ג€” ׳׳‘, ׳ ׳©׳™׳׳”, ׳׳—׳¥ ׳“׳, ׳‘׳׳™׳¢׳”."
      icon="נ§¬"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
