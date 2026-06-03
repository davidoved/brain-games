import BrainCard from './BrainCard'

const SCIENTISTS = [
  { name: 'Santiago Ramֳ³n y Cajal', years: '1852-1934', country: '׳¡׳₪׳¨׳“', contrib: 'Neuron doctrine ג€” ׳”׳¨׳׳” ׳©׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳”׳ ׳™׳—׳™׳“׳•׳× ׳ ׳₪׳¨׳“׳•׳×, ׳׳ ׳¨׳©׳× ׳¨׳¦׳™׳₪׳”. ׳¦׳™׳™׳¨ ׳׳™׳•׳¨׳™׳ ׳׳“׳”׳™׳׳™׳ ׳©׳ ׳׳‘׳ ׳” ׳”׳׳•׳—.', discovery: 'dendritic spines, growth cones, axonal navigation', icon: 'נ¨' },
  { name: 'Camillo Golgi', years: '1843-1926', country: '׳׳™׳˜׳׳™׳”', contrib: 'Golgi stain ג€” ׳©׳™׳˜׳× ׳›׳¡׳£ ׳©׳׳₪׳©׳¨׳” ׳׳¨׳׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳©׳׳׳™׳. ׳₪׳¨׳¡ ׳ ׳•׳‘׳ 1906 ׳¢׳ Cajal.', discovery: 'Black reaction (silver staining), Golgi apparatus', icon: 'נ”¬' },
  { name: 'Donald Hebb', years: '1904-1985', country: '׳§׳ ׳“׳”', contrib: '"Neurons that fire together, wire together." ג€” ׳—׳•׳§ Hebb ג€” ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳׳׳™׳“׳” ׳¡׳™׳ ׳₪׳˜׳™׳×.', discovery: 'Hebbian learning, cell assembly, phase sequence', icon: 'נ”—' },
  { name: 'Eric Kandel', years: '1929-', country: '׳׳¨׳”"׳‘', contrib: 'Aplysia ג€” ׳׳׳™׳“׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳‘׳ ׳” ׳”׳₪׳™׳–׳™ ׳©׳ ׳”׳¡׳™׳ ׳₪׳¡׳”. ׳₪׳¨׳¡ ׳ ׳•׳‘׳ 2000.', discovery: 'molecular basis of memory, CREB, long-term facilitation', icon: 'נ' },
  { name: 'John O\'Keefe', years: '1939-', country: '׳‘׳¨׳™׳˜׳ ׳™׳”/׳׳¨׳”"׳‘', contrib: '׳×׳׳™ ׳׳§׳•׳ (place cells) ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” GPS ׳₪׳ ׳™׳׳™. ׳₪׳¨׳¡ ׳ ׳•׳‘׳ 2014.', discovery: 'place cells, cognitive map, boundaries', icon: 'נ§­' },
  { name: 'May-Britt & Edvard Moser', years: '1963-, 1962-', country: '׳ ׳•׳¨׳•׳•׳’׳™׳”', contrib: '׳×׳׳™ ׳¨׳©׳× (grid cells) ג€” ׳§׳•׳׳•׳¨׳“׳™׳ ׳˜׳•׳× ׳׳¨׳—׳‘׳™׳•׳×. ׳₪׳¨׳¡ ׳ ׳•׳‘׳ 2014 ׳¢׳ O\'Keefe.', discovery: 'grid cells, speed cells, head direction cells', icon: 'נ“' },
  { name: 'Vilayanur Ramachandran', years: '1951-', country: '׳”׳•׳“׳•/׳׳¨׳”"׳‘', contrib: 'Phantom limb, mirror neurons, synesthesia ג€” ׳—׳™׳‘׳•׳¨ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳” ׳׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”.', discovery: 'mirror box therapy, rubber hand illusion, anosognosia', icon: 'נ‘»' },
  { name: 'Oliver Sacks', years: '1933-2015', country: '׳‘׳¨׳™׳˜׳ ׳™׳”/׳׳¨׳”"׳‘', contrib: 'The Man Who Mistook His Wife for a Hat ג€” ׳¡׳™׳₪׳•׳¨׳™ ׳׳˜׳•׳₪׳׳™׳ ׳©׳”׳₪׳›׳• ׳׳¡׳₪׳¨׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×.', discovery: 'case studies as narrative, musical brain, proprioception', icon: 'נ“' },
  { name: 'Rita Levi-Montalcini', years: '1909-2012', country: '׳׳™׳˜׳׳™׳”', contrib: 'NGF ג€” Nerve Growth Factor ג€” ׳’׳•׳¨׳ ׳©׳׳ ׳™׳¢ ׳¦׳׳™׳—׳× ׳¢׳¦׳‘׳™׳. ׳₪׳¨׳¡ ׳ ׳•׳‘׳ 1986.', discovery: 'NGF, neurotrophins, survival signaling', icon: 'נ±' },
  { name: 'Francis Crick & Christof Koch', years: '1916-2004 / 1956-', country: '׳‘׳¨׳™׳˜׳ ׳™׳”/׳׳¨׳”"׳‘', contrib: ' neural correlates of consciousness ג€” ׳—׳™׳₪׳•׳© ׳׳—׳¨ ׳”׳‘׳¡׳™׳¡ ׳”׳ ׳•׳™׳¨׳•׳׳•׳’׳™ ׳©׳ ׳×׳•׳“׳¢׳”.', discovery: 'binding problem, neural synchrony, claustrum', icon: 'ג¨' },
]

export default function BrainFamousNeuroscientists() {
  return (
    <BrainCard
      title="׳׳“׳¢׳ ׳™ ׳׳•׳— ׳׳₪׳•׳¨׳¡׳׳™׳"
      subtitle="10 ׳׳“׳¢׳ ׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳‘׳ ׳×׳ ׳• ׳׳× ׳”׳׳•׳— ג€” ׳-Cajal ׳•׳¢׳“ Koch."
      icon="נ†"
      functions={SCIENTISTS}
      accent="coral"
    />
  )
}
