import BrainCard from './BrainCard'

const SYSTEMS = [
  { name: '׳˜׳׳₪׳¨׳˜׳•׳¨׳”', center: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” preoptic area', mech: '׳×׳¨׳׳•׳¡׳˜׳˜. ׳§׳•׳¨ = ׳§׳•׳¨׳˜׳§׳¦׳™׳” + ׳¨׳¢׳™׳“׳•׳×. ׳—׳•׳ = ׳”׳–׳¢׳” + vasodilation.', disorders: '׳—׳•׳ ׳’׳‘׳•׳” (׳₪׳™׳¨׳•׳§׳¡׳™׳”), ׳”׳™׳₪׳•׳×׳¨׳׳™׳”, heat stroke', icon: 'נ¡ן¸' },
  { name: '׳¨׳¢׳‘ ׳•׳©׳•׳‘׳¢', center: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” arcuate nucleus', mech: 'Ghrelin (׳¨׳¢׳‘) vs Leptin (׳©׳•׳‘׳¢). NPY/AgRP vs POMC/CART.', disorders: '׳”׳©׳׳ ׳”, ׳׳ ׳•׳¨׳§׳¡׳™׳”, Prader-Willi', icon: 'נ½ן¸' },
  { name: '׳¦׳׳', center: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” lamina terminalis (OVLT)', mech: 'Osmoreceptors ׳׳–׳”׳™׳ osmolality ׳׳•׳’׳‘׳¨. ADH (vasopressin) ׳׳”׳™׳₪׳•׳×׳׳׳•׳¡.', disorders: '׳¡׳•׳›׳¨׳× insipidus, polydipsia, dehydration', icon: 'נ’§' },
  { name: '׳׳—׳¥ ׳“׳', center: 'NTS, RVLM, CVLM, baroreceptors', mech: 'Baroreflex ג€” ond ׳׳©׳ ׳” heart rate ׳•-vascular tone.', disorders: '׳”׳™׳₪׳¨/׳”׳™׳₪׳•-׳×׳ ׳©׳™׳”, orthostatic hypotension', icon: 'נ©¸' },
  { name: '׳ ׳©׳™׳׳”', center: 'medulla (DRG, VRG) + pons (AP, pneumotaxic)', mech: 'Central/peripheral chemoreceptors ג€” CO2, O2, pH.', disorders: 'Ondine\'s curse, sleep apnea, hyperventilation', icon: 'נ«' },
  { name: '׳׳—׳–׳•׳¨ ׳©׳™׳ ׳”-׳¢׳¨׳ ׳•׳×', center: 'Suprachiasmatic nucleus (SCN)', mech: ' melatonin ׳׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳ ג€” ׳׳“׳›׳ SCN.', disorders: 'Jet lag, shift work disorder, DSPD, ASPS', icon: 'נ™' },
]

export default function BrainHomeostasis() {
  return (
    <BrainCard
      title="׳”׳•׳׳™׳׳•׳¡׳˜׳–׳™׳¡ ׳•׳”׳׳•׳—"
      subtitle="6 ׳׳¢׳¨׳›׳•׳× ׳‘׳§׳¨׳” ג€” ׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳›׳×׳¨׳׳•׳¡׳˜׳˜ ׳‘׳™׳•׳׳•׳’׳™."
      icon="ג–ן¸"
      functions={SYSTEMS}
      accent="success"
    />
  )
}
