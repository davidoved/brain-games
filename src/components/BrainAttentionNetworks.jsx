import BrainCard from './BrainCard'

const NETWORKS = [
  { name: 'Dorsal', role: '׳¨׳™׳›׳•׳– ׳׳›׳•׳•׳ ג€” "top-down"', example: '׳§׳•׳¨׳ ׳׳׳׳¨ ג€” ׳׳×׳¢׳׳ ׳׳¨׳¢׳©', color: '#2ec4b6' },
  { name: 'Ventral', role: '׳§׳©׳‘ ׳׳•׳₪׳ ׳” ג€” "bottom-up"', example: '׳¨׳¢׳© ׳₪׳×׳׳•׳׳™ ג€” ׳׳•׳©׳ ׳×׳©׳•׳׳× ׳׳‘', color: '#ef4444' },
  { name: 'Default', role: '׳‘׳§׳¨׳” ׳‘׳™׳ ׳¨׳©׳×׳•׳×', example: '׳׳¢׳‘׳¨ ׳‘׳™׳ ׳׳©׳™׳׳” ׳׳—׳׳•׳ ׳‘׳”׳§׳™׳¥', color: '#a855f7' },
]

export default function BrainAttentionNetworks() {
  return (
    <BrainCard
      title="׳¨׳©׳×׳•׳× ׳§׳©׳‘"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳‘׳•׳—׳¨ ׳׳” ׳׳”׳×׳׳§׳“ ׳‘׳•"
      icon="נ‘ן¸"
      functions={NETWORKS}
      accent="accent"
    />
  )
}
