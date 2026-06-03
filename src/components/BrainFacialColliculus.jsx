import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Landmark', desc: '׳¦׳™׳•׳ ׳“׳¨׳ ג€” anatomical', role: 'bulge on floor of fourth ventricle', icon: 'נ“' },
  { name: 'CN7', desc: '׳¢׳¦׳‘ ׳₪׳ ׳™׳ ג€” fibers', role: 'facial nerve fibers loop around abducens nucleus', icon: 'נ­' },
  { name: 'CN6', desc: '׳¢׳¦׳‘ ׳׳–׳™׳– ג€” nucleus', role: 'underlying structure is abducens nucleus', icon: 'נ‘ן¸' },
  { name: 'Internuclear', desc: '׳‘׳™׳-׳’׳¨׳¢׳™׳ ׳™ ג€” ophthalmoplegia', role: 'MLF lesion near CN6 ג†’ INO', icon: 'ג ן¸' },
  { name: 'Floor', desc: '׳¨׳¦׳₪׳” ג€” rhomboid', role: 'part of rhomboid fossa in pons', icon: 'נ”·' },
]

export default function BrainFacialColliculus() {
  return (
    <BrainCard
      title="׳”׳’׳‘׳¢׳•׳ ׳”׳₪׳ ׳™׳"
      subtitle="Facial Colliculus ג€” ׳¦׳™׳•׳ ׳“׳¨׳ ׳׳ ׳˜׳•׳׳™ ׳‘׳׳•׳—."
      icon="נ“"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
