import BrainCard from './BrainCard'

const TOPICS = [
  { name: 'Neural Networks', desc: '׳¨׳©׳×׳•׳× ׳¢׳¦׳‘׳™׳•׳× ׳׳׳׳›׳•׳×׳™׳•׳× - ׳‘׳”׳©׳¨׳׳× ׳”׳׳•׳—', brain: 'Perceptron ג†’ Deep Learning', comparison: '100 ׳˜׳¨׳™׳׳™׳•׳ synapses vs 175B parameters', icon: 'נ§ ' },
  { name: 'Deep Learning', desc: '׳׳׳™׳“׳” ׳¢׳׳•׳§׳” - ׳©׳›׳‘׳•׳× ׳¨׳‘׳•׳×', brain: 'CNN, RNN, Transformer', comparison: '׳”׳׳•׳— ׳׳•׳׳“ ׳-86B neurons, AI ׳-millions', icon: 'נ”¢' },
  { name: 'Backpropagation', desc: '׳”׳¢׳‘׳¨׳” ׳׳׳—׳•׳¨ - ׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳×', brain: '׳”׳׳•׳— ׳׳ ׳׳©׳×׳׳© ׳‘-backprop ׳׳“׳•׳™׳§', comparison: 'Hebbian learning ג‰  backprop', icon: 'נ”„' },
  { name: 'Reinforcement Learning', desc: '׳׳׳™׳“׳× ׳—׳™׳–׳•׳§ - ׳ ׳™׳¡׳•׳™ ׳•׳˜׳¢׳™׳™׳”', brain: 'Dopamine prediction error = TD error', comparison: 'AlphaGo = ׳׳•׳— ׳׳“׳•׳׳”', icon: 'נ®' },
  { name: 'Attention Mechanism', desc: '׳׳ ׳’׳ ׳•׳ ׳§׳©׳‘ - transformer', brain: '׳”׳©׳¨׳׳” ׳׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ ׳‘׳׳•׳—', comparison: 'Self-attention ג‰ˆ working memory', icon: 'נ‘ן¸' },
  { name: 'Neuromorphic Computing', desc: '׳׳—׳©׳•׳‘ ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™ - ׳׳—׳§׳” ׳׳•׳—', brain: 'Loihi, TrueNorth - ׳׳¢׳‘׳“׳™׳ ׳›׳׳• neurons', comparison: '1000x ׳™׳•׳×׳¨ ׳™׳¢׳™׳ ׳׳׳ ׳¨׳’׳™׳”', icon: 'ג¡' },
  { name: 'Brain-Computer Interface', desc: '׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘', brain: 'Neuralink, Synchron - ׳§׳•׳¨׳׳™׳ ׳׳•׳—', comparison: '1024 electrodes vs 86B neurons', icon: 'נ”—' },
  { name: 'GPT vs Brain', desc: 'LLM ׳׳•׳ ׳׳•׳— ׳׳ ׳•׳©׳™', brain: 'GPT-4: 1.8T params, Brain: 86B neurons', comparison: '׳׳•׳— ׳¦׳•׳¨׳ 20W, GPT ׳¦׳•׳¨׳ MW', icon: 'נ₪–' },
  { name: 'Consciousness in AI', desc: '׳”׳׳ AI ׳™׳›׳•׳ ׳׳”׳™׳•׳× ׳׳•׳“׳¢?', brain: 'Debate ׳₪׳™׳׳•׳¡׳•׳₪׳™ ׳₪׳×׳•׳—', comparison: 'No NCC in silicon - ׳¢׳“׳™׳™׳ ׳׳', icon: 'ג“' },
  { name: 'NeuroAI', desc: 'AI ׳׳•׳ ׳¢ ׳¢׳ ׳™׳“׳™ ׳׳“׳¢׳™ ׳”׳׳•׳—', brain: 'Barlow Twins, predictive coding', comparison: '׳”׳׳•׳— ׳׳ ׳‘׳ = AI ׳׳ ׳‘׳', icon: 'נ§×' },
  { name: 'Memory in AI', desc: '׳–׳™׳›׳¨׳•׳ ׳‘׳׳¢׳¨׳›׳•׳× AI', brain: 'Attention = working memory, LSTM = long-term', comparison: 'Memory Networks ג‰ˆ hippocampus', icon: 'נ’¾' },
  { name: 'Embodied AI', desc: 'AI ׳¢׳ ׳’׳•׳£', brain: '׳”׳׳•׳— ׳¦׳¨׳™׳ ׳’׳•׳£ - ׳׳ ׳¨׳§ ׳׳׳’׳•׳¨׳™׳×׳', comparison: 'Robotics + AI = closer to brain', icon: 'נ¦¾' },
  { name: 'Explainable AI', desc: 'AI ׳׳¡׳‘׳™׳¨ - ׳©׳§׳™׳₪׳•׳×', brain: '׳”׳׳•׳— ׳’׳ ׳׳ ׳׳¡׳‘׳™׳¨ ׳”׳›׳', comparison: 'Neuroscience helps interpret AI', icon: 'נ”' },
  { name: 'AI for Neuroscience', desc: 'AI ׳¢׳•׳–׳¨ ׳׳׳“׳¢׳™ ׳”׳׳•׳—', brain: 'Deep learning ׳׳–׳™׳”׳•׳™ ׳×׳׳™׳, ׳—׳™׳–׳•׳™ ׳׳—׳׳•׳×', comparison: 'AI ׳׳ ׳×׳— EEG, MRI ׳˜׳•׳‘ ׳™׳•׳×׳¨', icon: 'נ“' },
  { name: 'Future', desc: '׳”׳¢׳×׳™׳“ ׳©׳ ׳׳•׳— ׳•-AI', brain: 'Brain-inspired computing, AGI', comparison: 'Neuromorphic + Quantum = ?', icon: 'נ€' },
]

export default function BrainAI() {
  return (
    <BrainCard
      title="׳׳•׳— ׳•-AI"
      subtitle="׳”׳©׳•׳•׳׳” ׳•׳”׳©׳¨׳׳” ׳‘׳™׳ ׳׳•׳— ׳׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳׳׳׳›׳•׳×׳™׳×"
      icon="נ₪–"
      functions={TOPICS}
      accent="accent"
    />
  )
}
