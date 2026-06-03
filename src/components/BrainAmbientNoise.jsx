import BrainCard from './BrainCard'

const NOISES = [
  { name: '׳׳‘׳', type: 'white' },
  { name: '׳•׳¨׳•׳“', type: 'pink' },
  { name: '׳—׳•׳', type: 'brown' },
]

export default function BrainAmbientNoise() {
  return (
    <BrainCard
      title="נ ׳¨׳¢׳© ׳¨׳§׳¢"
      subtitle=""
      icon="נ§ "
      functions={NOISES}
      accent="success"
    />
  )
}
