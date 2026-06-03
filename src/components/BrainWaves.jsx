import BrainCard from './BrainCard'

const WAVES = [
  { name: 'Gamma', freq: '30-100 Hz', state: '׳§׳©׳‘ ׳’׳‘׳•׳”, ׳×׳•׳‘׳ ׳”, ׳׳׳™׳“׳”', function: '׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢, ׳׳“׳™׳˜׳¦׳™׳”', icon: 'ג¡' },
  { name: 'Beta', freq: '13-30 Hz', state: '׳¢׳¨׳ ׳•׳×, ׳₪׳¢׳™׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', function: '׳—׳©׳™׳‘׳”, ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×', icon: 'נ§ ' },
  { name: 'Alpha', freq: '8-13 Hz', state: '׳¨׳’׳™׳¢׳”, ׳׳•׳“׳¢׳•׳×', function: '׳׳¢׳‘׳¨ ׳‘׳™׳ ׳¢׳¨׳•׳× ׳׳©׳™׳ ׳”', icon: 'נ˜' },
  { name: 'Theta', freq: '4-8 Hz', state: '׳׳ ׳•׳׳ ׳׳×, ׳—׳׳•׳׳ ׳•׳×', function: '׳–׳™׳›׳¨׳•׳, ׳™׳¦׳™׳¨׳×׳™׳•׳×', icon: 'נ’­' },
  { name: 'Delta', freq: '0.5-4 Hz', state: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', function: '׳©׳—׳–׳•׳¨ ׳’׳•׳£, ׳ ׳™׳§׳•׳™', icon: 'נ™' },
  { name: 'Mu', freq: '8-13 Hz', state: '׳¢׳™׳›׳•׳‘ ׳׳•׳˜׳•׳¨׳™', function: '׳×׳₪׳™׳¡׳× ׳₪׳¢׳•׳׳” ׳©׳ ׳׳—׳¨׳™׳', icon: 'נ‘¥' },
  { name: 'Sigma', freq: '11-16 Hz', state: 'Sleep Spindles', function: '׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', icon: 'נ”„' },
  { name: 'Lambda', freq: '׳׳™׳˜׳™ ׳׳׳•׳“', state: '׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳', function: '׳¡׳¨׳™׳§׳” ׳•׳™׳–׳•׳׳׳™׳×', icon: 'נ‘ן¸' },
  { name: 'Kappa', freq: '6-12 Hz', state: '׳”׳₪׳¨׳¢׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', function: '׳¡׳׳ ׳׳₪׳’׳™׳¢׳”', icon: 'ג ן¸' },
  { name: 'Gamma Synchrony', freq: '׳¡׳™׳ ׳›׳¨׳•׳ ׳’׳׳', state: '׳§׳©׳‘ ׳׳©׳•׳×׳£', function: '׳×׳§׳©׳•׳¨׳× ׳—׳‘׳¨׳×׳™׳×', icon: 'נ”—' },
  { name: 'Slow Cortical', freq: '< 1 Hz', state: '׳‘׳¨׳™׳¨׳× ׳¨׳©׳×', function: '׳׳•׳“׳¢׳•׳× ׳₪׳ ׳™׳׳™׳×', icon: 'נ”®' },
  { name: 'High Frequency', freq: '> 100 Hz', state: '׳₪׳¢׳™׳׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×', function: '׳¢׳™׳‘׳•׳“ ׳׳”׳™׳¨', icon: 'נ“¡' },
  { name: 'EEG Bands', freq: '׳›׳ ׳”׳’׳׳™׳', state: '׳׳“׳™׳“׳× EEG', function: '׳׳‘׳—׳•׳ ׳§׳׳™׳ ׳™', icon: 'נ“' },
  { name: 'Oscillations', freq: '׳×׳ ׳•׳“׳•׳×', state: '׳×׳§׳©׳•׳¨׳× ׳¢׳¦׳‘׳™׳×', function: '׳§׳™׳“׳•׳“ ׳׳™׳“׳¢', icon: 'ד€°ן¸' },
  { name: 'Neural Entrainment', freq: '׳¡׳™׳ ׳›׳¨׳•׳ ׳—׳™׳¦׳•׳ ׳™', state: '׳×׳’׳•׳‘׳” ׳׳’׳™׳¨׳•׳™', function: '׳˜׳™׳₪׳•׳ ׳‘׳’׳׳™׳', icon: 'נµ' },
]

export default function BrainWaves() {
  return (
    <BrainCard
      title="׳’׳׳™ ׳׳•׳—"
      subtitle="׳”׳₪׳¢׳™׳׳•׳× ׳”׳—׳©׳׳׳™׳× ׳©׳ ׳”׳׳•׳—"
      icon="ד€°ן¸"
      functions={WAVES}
      accent="coral"
    />
  )
}
