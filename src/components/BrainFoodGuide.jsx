import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Omega-3', desc: 'DHA ׳׳׳׳‘׳¨׳ ׳•׳×', role: 'fish, walnuts', icon: 'נ' },
  { name: 'Antioxidants', desc: '׳ ׳•׳’׳“׳™ ׳—׳׳¦׳•׳', role: 'blueberries, cocoa', icon: 'נ«' },
  { name: 'Choline', desc: '׳׳¦׳˜׳™׳׳›׳•׳׳™׳', role: 'eggs, liver', icon: 'נ¥' },
  { name: 'Hydration', desc: '׳”׳™׳“׳¨׳¦׳™׳”', role: '2% loss = impaired', icon: 'נ’§' }
]

export default function BrainFoodGuide() {
  return (
    <BrainCard
      title="׳׳–׳•׳ ׳׳׳•׳—"
      subtitle="׳׳” ׳׳׳›׳•׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘ ׳˜׳•׳‘."
      icon="נ¥—"
      functions={ITEMS}
      accent="accent"
    />
  )
}
