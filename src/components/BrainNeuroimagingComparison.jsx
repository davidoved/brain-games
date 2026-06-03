import BrainCard from './BrainCard'

const METHODS = [
  { name: 'fMRI', full: 'functional MRI', what: '׳–׳¨׳™׳׳× ׳“׳ ׳›׳₪׳¨׳•׳§׳¡׳™ ׳׳₪׳¢׳™׳׳•׳×', res: '1-3 ׳"׳', temporal: '1-2 ׳©׳ ׳™׳•׳×', pros: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳׳¨׳—׳‘׳™׳× ׳’׳‘׳•׳”׳”, ׳׳׳ ׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™׳•׳×', cons: '׳׳—׳™׳¨׳™ BOLD ג€” ׳׳ ׳₪׳¢׳™׳׳•׳× ׳™׳©׳™׳¨׳”, ׳¢׳׳™׳“׳” ׳‘׳¨׳¢׳©', icon: 'נ§²' },
  { name: 'EEG', full: 'Electroencephalography', what: '׳₪׳•׳˜׳ ׳¦׳™׳׳׳™׳ ׳—׳©׳׳׳™׳™׳ ׳׳”׳§׳׳™׳₪׳”', res: '׳¡"׳ (׳ ׳׳•׳)', temporal: '׳"׳© (׳’׳‘׳•׳”)', pros: '׳–׳׳ ׳׳׳™׳×׳™, ׳ ׳™׳™׳“, ׳–׳•׳', cons: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳׳¨׳—׳‘׳™׳× ׳ ׳׳•׳›׳”, ׳¨׳§ ׳§׳׳™׳₪׳”', icon: 'ד€°ן¸' },
  { name: 'MEG', full: 'Magnetoencephalography', what: '׳©׳“׳•׳× ׳׳’׳ ׳˜׳™׳™׳ ׳׳–׳¨׳׳™ ׳§׳׳™׳₪׳”', res: '5-8 ׳"׳', temporal: '׳"׳©', pros: '׳–׳׳ ׳׳׳™׳×׳™ + ׳¨׳–׳•׳׳•׳¦׳™׳” ׳˜׳•׳‘׳” ׳™׳•׳×׳¨ ׳-EEG', cons: '׳™׳§׳¨, ׳׳’׳ ׳˜׳•׳׳˜׳¨׳™׳ ׳¨׳’׳™׳©׳™׳', icon: 'נ§­' },
  { name: 'PET', full: 'Positron Emission Tomography', what: '׳׳˜׳׳‘׳•׳׳™׳–׳ ׳’׳׳•׳§׳•׳–/׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳', res: '4-8 ׳"׳', temporal: '׳“׳§׳•׳×', pros: '׳ ׳•׳™׳¨׳•׳›׳™׳׳™׳”, ׳§׳©׳™׳¨׳” ׳׳¨׳¦׳₪׳˜׳•׳¨׳™׳', cons: '׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™, ׳™׳§׳¨, ׳–׳׳ ׳׳™׳˜׳™', icon: 'ג˜¢ן¸' },
  { name: 'DTI', full: 'Diffusion Tensor Imaging', what: '׳›׳™׳•׳•׳ ׳×׳ ׳•׳¢׳× ׳׳™׳ ג€” ׳¡׳™׳‘׳™ ׳׳™׳׳׳™׳', res: '1-3 ׳"׳', temporal: 'N/A', pros: '׳׳₪׳•׳× ׳—׳•׳׳¨ ׳׳‘׳, ׳׳¡׳׳•׳׳™׳ ׳׳ ׳˜׳•׳׳™׳™׳', cons: 'crossing fibers ׳׳¡׳•׳‘׳›׳™׳', icon: 'נ•¸ן¸' },
  { name: 'SPECT', full: 'Single Photon Emission CT', what: '׳–׳¨׳™׳׳× ׳“׳', res: '8-12 ׳"׳', temporal: '׳“׳§׳•׳×', pros: '׳–׳׳™׳, ׳–׳•׳ ׳™׳•׳×׳¨ ׳-PET', cons: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳ ׳׳•׳›׳”, ׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™', icon: 'נ’‰' },
  { name: 'NIRS', full: 'Near-Infrared Spectroscopy', what: '׳—׳׳¦׳/׳“׳׳•׳§׳¡׳™-׳”׳׳•׳’׳׳•׳‘׳™׳', res: '1-3 ׳¡"׳', temporal: '0.1 ׳©׳ ׳™׳™׳”', pros: '׳ ׳™׳™׳“, ׳–׳•׳, ׳‘׳˜׳•׳— ׳׳×׳™׳ ׳•׳§׳•׳×', cons: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳ ׳׳•׳›׳”, ׳¨׳§ ׳§׳׳™׳₪׳”', icon: 'נ”´' },
  { name: 'ECoG', full: 'Electrocorticography', what: 'EEG ׳™׳©׳™׳¨ ׳׳”׳§׳׳™׳₪׳” (electrodes)', res: '׳"׳', temporal: '׳"׳©', pros: '׳”׳¨׳–׳•׳׳•׳¦׳™׳” ׳”׳’׳‘׳•׳”׳” ׳‘׳™׳•׳×׳¨', cons: '׳₪׳•׳׳©׳ ׳™ ג€” ׳ ׳™׳×׳•׳— ׳“׳¨׳•׳©', icon: 'ג¡' },
]

export default function BrainNeuroimagingComparison() {
  return (
    <BrainCard
      title="׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—׳™"
      subtitle="fMRI, EEG, MEG, PET, DTI, SPECT, NIRS, ECoG ג€” ׳”׳©׳•׳•׳׳” ׳׳§׳™׳₪׳”."
      icon="נ§²"
      functions={METHODS}
      accent="success"
    />
  )
}
