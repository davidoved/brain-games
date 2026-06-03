import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'SPECT', desc: 'Single Photon Emission', measure: '׳“׳ cerebral', icon: 'ג˜¢ן¸' },
  { name: 'Tracer', desc: '׳¡׳׳ ׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™', example: 'Tc-99m HMPAO', icon: 'נ’‰' },
  { name: 'Blood', desc: '׳–׳¨׳™׳׳× ׳“׳', correlation: 'activity גˆ blood flow', icon: 'ג₪ן¸' },
  { name: 'Dementia', desc: '׳׳‘׳—׳•׳ ׳“׳׳ ׳¦׳™׳”', pattern: 'temporo-parietal hypoperfusion', icon: 'נ§ ' },
  { name: 'Limitation', desc: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳ ׳׳•׳›׳”', compare: '׳₪׳—׳•׳× ׳-fMRI', icon: 'ג ן¸' },
]

export default function BrainSPECT() {
  return (
    <BrainCard
      title="SPECT"
      subtitle="׳”׳“׳׳™׳™׳× ׳₪׳׳™׳˜׳× ׳₪׳•׳˜׳•׳ ׳‘׳•׳“׳“"
      icon="ג˜¢ן¸"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
