import BrainCard from './BrainCard'

const TECHS = [
  { name: 'Neuralink', status: '2024-2026: implantation ׳‘׳׳“׳', desc: '׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘ ׳׳׳—׳•׳˜׳™. Telepathy product ג€” ׳©׳׳™׳˜׳” ׳‘׳׳›׳©׳™׳¨׳™׳ ׳‘׳׳—׳©׳‘׳”.', timeline: '2024: N1 implant. 2026: telepathy. 2028: vision restoration.', icon: 'נ§ ', risk: '׳“׳׳™׳₪׳”, infection, privacy' },
  { name: 'Closed-Loop BCI', status: '2025: RNS, DBS', desc: '׳–׳™׳”׳•׳™ ׳₪׳¨׳›׳•׳¡ ׳•׳׳¢׳ ׳” ׳׳•׳˜׳•׳׳˜׳™ ג€” RNS (responsive neurostimulation).', timeline: '2013: RNS FDA. 2024: AI-enhanced. 2026: non-invasive closed-loop.', icon: 'ג¡', risk: 'false positive, dependency' },
  { name: 'Optogenetics', status: '2025: clinical trials', desc: ' control ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳¡׳₪׳¦׳™׳₪׳™׳™׳ ׳‘׳׳•׳¨ ג€” channelrhodopsin.', timeline: '2005: discovery. 2020: primates. 2025: humans (retinal). 2028: depression?', icon: 'נ’¡', risk: 'immunogenicity, off-target' },
  { name: 'Brain Organoids', status: '2025: DishBrain', desc: '׳׳•׳— ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳” ג€” DishBrain ׳׳׳“ ׳׳©׳—׳§ Pong.', timeline: '2013: organoids. 2022: DishBrain. 2026: drug screening. 2030: transplantation?', icon: 'נ§«', risk: 'sentience, ethics' },
  { name: 'AI Brain Decoding', status: '2024: MindEye', desc: 'fMRI + AI = ׳§׳¨׳™׳׳× ׳׳—׳©׳‘׳•׳× ג€” ׳׳—׳©׳‘׳•׳× ׳׳˜׳§׳¡׳˜ ׳•׳׳×׳׳•׳ ׳•׳×.', timeline: '2023: semantic decoding. 2024: visual reconstruction. 2026: real-time?', icon: 'נ₪–', risk: 'privacy, coercion, identity' },
  { name: 'Neuroprosthetics', status: '2024: bionic limbs', desc: '׳₪׳¨׳•׳˜׳–׳•׳× ׳׳•׳—׳™׳•׳× ג€” ׳™׳“׳™׳™׳ ׳©׳׳—׳•׳‘׳¨׳•׳× ׳™׳©׳™׳¨׳•׳× ׳׳׳•׳—.', timeline: '2012: robotic arm. 2020: sensation. 2024: intuitive control. 2028: full integration.', icon: 'נ¦¾', risk: 'infection, rejection' },
  { name: 'Psychedelic Therapy', status: '2024: FDA MDMA', desc: 'MDMA ׳-PTSD, psilocybin ׳׳“׳™׳›׳׳•׳ ג€” neuroplasticity ׳¢׳׳•׳§׳”.', timeline: '2024: MDMA FDA. 2025: psilocybin. 2027: LSD. 2030: personalized psychedelics.', icon: 'נ„', risk: 'HPPD, psychosis, misuse' },
  { name: 'Gene Therapy Brain', status: '2025: AAV vectors', desc: 'CRISPR ׳׳׳•׳— ג€” Luxturna ׳׳¨׳׳™׳™׳”, AADC Parkinson.', timeline: '2017: Luxturna. 2024: AADC. 2026: Alzheimer gene therapy. 2030: enhancement?', icon: 'נ§¬', risk: 'off-target, cancer, ethics' },
]

export default function BrainFutureTech() {
  return (
    <BrainCard
      title="׳¢׳×׳™׳“ ׳”׳׳•׳— ג€” ׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳׳×׳₪׳×׳—׳•׳×"
      subtitle="8 ׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳©׳™׳©׳ ׳• ׳׳× ׳”׳“׳¨׳ ׳©׳‘׳” ׳׳ ׳—׳ ׳• ׳׳‘׳™׳ ׳™׳ ׳•׳׳×׳§׳ ׳™׳ ׳׳× ׳”׳׳•׳—."
      icon="נ”®"
      functions={TECHS}
      accent="success"
    />
  )
}
