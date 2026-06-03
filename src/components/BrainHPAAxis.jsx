import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳’׳™׳¨׳•׳™ ׳¡׳˜׳¨׳¡', trigger: '׳׳¦׳™׳׳•׳×׳™ (׳˜׳™׳’׳¨) ׳׳• ׳ ׳×׳₪׳¡ (׳׳‘׳—׳). ׳§׳׳˜ ׳-amygdala ׳•-hippocampus.', brain: 'Amygdala ׳׳–׳”׳” ׳׳™׳•׳ ג†’ sends alarm', hormone: 'None yet', icon: 'נ˜°' },
  { name: 'CRH/AVP ׳׳”׳™׳₪׳•׳×׳׳׳•׳¡', trigger: 'Paraventricular nucleus (PVN) ׳©׳•׳—׳¨׳¨ CRH ׳•-AVP.', brain: 'Hypothalamus ג†’ pituitary signal', hormone: 'CRH + AVP ׳-pituitary', icon: 'נ“¡' },
  { name: 'ACTH ׳׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳×', trigger: 'CRH ׳’׳•׳¨׳ ׳׳©׳—׳¨׳•׳¨ ACTH ׳-pituitary anterior ׳׳“׳.', brain: 'Pituitary ג†’ bloodstream', hormone: 'ACTH ׳׳•׳¢׳‘׳¨ ׳‘׳“׳ ׳׳׳“׳¨׳ ׳', icon: 'נ’‰' },
  { name: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳‘׳׳•׳˜׳× ׳׳“׳¨׳ ׳', trigger: 'ACTH ׳׳’׳¨׳” adrenal cortex ׳׳™׳™׳¦׳¨ ׳§׳•׳¨׳˜׳™׳–׳•׳ (30 ׳“׳§׳•׳× ׳׳©׳™׳).', brain: 'Adrenal cortex', hormone: '׳§׳•׳¨׳˜׳™׳–׳•׳ ג€” ׳”׳•׳¨׳׳•׳ ׳”׳¡׳˜׳¨׳¡ ׳”׳¨׳׳©׳™', icon: 'ג¡' },
  { name: '׳×׳’׳•׳‘׳” ׳’׳•׳₪׳ ׳™׳×', trigger: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳¢׳׳” glucose, ׳׳“׳›׳ ׳׳¢׳¨׳›׳× ׳—׳™׳¡׳•׳, ׳׳¢׳׳” ׳׳—׳¥ ׳“׳, ׳׳“׳›׳ inflammation.', brain: '׳›׳‘׳“, ׳©׳¨׳™׳¨׳™׳, ׳׳¢׳¨׳›׳× ׳—׳™׳¡׳•׳', hormone: '׳’׳׳•׳§׳•׳– ׳–׳׳™׳, ׳׳•׳›׳ ׳•׳× ׳׳—׳™׳׳”/׳‘׳¨׳™׳—׳”', icon: 'נ’×' },
  { name: '׳׳©׳•׳‘ ׳©׳׳™׳׳™', trigger: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳’׳‘׳•׳” ג†’ ׳׳“׳›׳ PVN ׳•-pituitary ג†’ ׳”׳₪׳—׳×׳× CRH/ACTH.', brain: 'Hippocampus (׳׳•׳“׳¢ ׳׳¨׳׳•׳× ׳§׳•׳¨׳˜׳™׳–׳•׳)', hormone: '׳™׳¨׳™׳“׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ג€” ׳—׳–׳¨׳” ׳׳׳¦׳‘ ׳¨׳’׳™׳¢׳”', icon: 'נ›‘' },
  { name: '׳¡׳˜׳¨׳¡ ׳›׳¨׳•׳ ׳™', trigger: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳•׳’׳“׳¨ ׳׳׳•׳¨׳ ׳–׳׳ ג†’ hippocampal atrophy, immune suppression, ׳׳˜׳‘׳•׳׳™׳–׳ ׳׳©׳×׳ ׳”.', brain: 'Hippocampus ׳׳×׳›׳•׳•׳¥, PFC ׳ ׳₪׳’׳¢', hormone: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳•׳’׳“׳¨ chronically ג€” ׳“׳׳§׳×, ׳׳™׳ ׳¡׳•׳׳™׳ ׳¢׳׳™׳“', icon: 'ג³' },
]

export default function BrainHPAAxis() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ HPA ג€” ׳×׳’׳•׳‘׳× ׳”׳¡׳˜׳¨׳¡"
      subtitle="Hypothalamus ג†’ Pituitary ג†’ Adrenal ג€” ׳׳׳ ׳’׳ ׳•׳ ׳•׳¢׳“ ׳”׳©׳₪׳¢׳•׳× ׳›׳¨׳•׳ ׳™׳•׳×."
      icon="נ¡ן¸"
      functions={STAGES}
      accent="teal"
    />
  )
}
