
export const advancedNeuroanatomy = [
  {
    structure: 'Dendritic Spines & Spine Morphology',
    hebrew: 'קוצים דנדריטיים ומורפולוגיית קוצים',
    detail: 'The dendritic spine is the primary postsynaptic compartment for excitatory synaptic transmission. Categories: mushroom (mature, stable), thin (plastic, learning), stubby (immature/inhibitory), filopodia (exploratory). Spine head volume correlates with AMPA receptor density and PSD-95 concentration.',
    mechanism: 'Spine neck length determines synaptic compartmentalization — longer necks increase electrical isolation, enabling local NMDA receptor-dependent LTP. F-actin treadmilling maintains structural integrity; cofilin-mediated actin severing enables rapid spine remodeling during plasticity.',
    clinical: 'FXS: immature, elongated spines due to excessive mGluR5 signaling. In Alzheimer\'s, spine loss precedes neuronal death.',
    research: 'Harris KM, Spacek J. Dendritic spine structure. Cold Spring Harb Perspect Biol. 2014.'
  },
  {
    structure: 'Axon Initial Segment (AIS)',
    hebrew: 'פלח ההתחלתי של האקסון',
    detail: 'AIS contains high-density Na_v1.6 and K_v7 channels, demarcated by ankyrin-G scaffolding. Action potential initiation occurs here due to lowest threshold.',
    mechanism: 'AIS plasticity: high activity triggers AIS relocation away from soma, increasing threshold (homeostatic mechanism regulated by CaMKII).',
    clinical: 'Epilepsy: SCN1A/SCN2A mutations alter threshold. Bipolar disorder GWAS identifies ANK3 as risk locus.',
    research: 'Kole MHP, Brette R. The electrical significance of axon location. Trends Neurosci. 2018.'
  },
  {
    structure: 'Perineuronal Nets (PNNs)',
    hebrew: 'רשתות פרינאורונליות',
    detail: 'PNNs ensheath mature PV+ interneurons, composed of CSPGs, hyaluronan, tenascin-R, and link proteins. Mark closure of critical periods.',
    mechanism: 'PNNs stabilize synapses by restricting receptor diffusion and limiting spine motility. ChABC digestion reopens critical periods. Provide local cation reservoir modulating interneuron excitability.',
    clinical: 'Schizophrenia: reduced PNN density in PFC. ChABC therapy explored for spinal cord injury.',
    research: 'Carulli D, et al. Activity-dependent regulation of N-cadherin. Neuron. 2010.'
  }
];



export const neuropharmacology = [
  {
    target: 'NMDA Receptor (GluN1/GluN2)',
    hebrew: 'קולטן NMDA',
    detail: 'Tetrameric ionotropic glutamate receptor (GluN1 + GluN2A-D). Both ligand-gated and voltage-dependent: Mg2+ blocks at resting potential; depolarization relieves block. Requires glycine/D-serine as co-agonist.',
    mechanism: 'Ca2+ influx activates CaMKII, phosphorylating AMPAR GluA1 at S831. Excessive Ca2+ activates nNOS and calpain, triggering excitotoxicity. Memantine: uncompetitive antagonist with fast off-rate.',
    clinical: 'Ketamine produces rapid antidepressant effects via mTORC1 activation and synaptogenesis. GluN2B antagonists showed efficacy but halted due to hepatotoxicity.',
    research: 'Hardingham GE, Bading H. Synaptic versus extrasynaptic NMDA receptor signalling. Nat Rev Neurosci. 2010.'
  },
  {
    target: 'GABA-A Receptor Pharmacology',
    hebrew: 'פרמקולוגיית GABA-A',
    detail: 'Pentameric ligand-gated chloride channels. Combinations: α1β2γ2 (BZ-sensitive), α2β3γ2 (anxiolytic), α5β3γ2 (cognition — hippocampal). GABA binding triggers chloride influx.',
    mechanism: 'Benzodiazepines bind at α/γ interface, allosterically enhancing GABA affinity (PAMs). Zolpidem is α1-selective. Neurosteroids (allopregnanolone) bind between α and β transmembrane domains.',
    clinical: 'Brexanolone: FDA-approved for postpartum depression. SAGE-217 (zuranolone): oral neurosteroid for MDD. α5-NAMs enhance cognition in schizophrenia.',
    research: 'Rudolph U, Möhler H. GABA-based therapeutic approaches. Annu Rev Pharmacol Toxicol. 2014.'
  },
  {
    target: 'Orexin/Hypocretin System',
    hebrew: 'מערכת אורקסין/היפוקרטין',
    detail: 'Orexin-A/B produced by ~70,000 neurons in lateral hypothalamus. Project to arousal network: locus coeruleus, tuberomammillary nucleus, VTA.',
    mechanism: 'Narcolepsy type 1: autoimmune destruction of orexin neurons (HLA-DQB1*06:02). CSF orexin-A < 110 pg/mL diagnostic. Orexin receptor antagonists (suvorexant, lemborexant, daridorexant) are DORAs for insomnia.',
    clinical: 'Suvorexant (Belsomra): FDA-approved. Preserves normal sleep architecture. Intranasal orexin-A in development for narcolepsy.',
    research: 'Sakurai T. The neural circuit of orexin. Nat Rev Neurosci. 2014.'
  }
];



export const molecularNeuroscience = [
  {
    topic: 'CREB-Mediated Transcription & Memory',
    hebrew: 'CREB ותיעתול זיכרון',
    detail: 'CREB: master transcription factor for long-term memory. Activity-dependent phosphorylation at Ser133 recruits CBP/p300 (HAT), acetylating histones and opening chromatin.',
    mechanism: 'IEGs (c-fos, Arc, BDNF, zif268) are CREB targets. Arc mRNA transported to dendrites, locally translated, promoting AMPAR endocytosis and synaptic tagging. BDNF exon IV transcription is CREB-dependent.',
    clinical: 'Rubinstein-Taybi syndrome (CREBBP mutation): intellectual disability. HDAC inhibitors enhance memory.',
    research: 'Kandel ER. The molecular biology of memory. Science. 2012.'
  },
  {
    topic: 'BDNF-TrkB Signaling',
    hebrew: 'BDNF-TrkB',
    detail: 'BDNF synthesized as proBDNF (cleaved by plasmin/tPA to mature BDNF). Mature BDNF binds TrkB, triggering PLCγ, PI3K-Akt, and Ras-MAPK pathways. ProBDNF binds p75NTR, inducing apoptosis.',
    mechanism: 'BDNF Val66Met polymorphism: Met allele impairs activity-dependent secretion. Associated with impaired hippocampal memory and increased depression/anxiety risk.',
    clinical: 'TrkB agonists (7,8-DHF, LM22A-4) show rapid antidepressant-like effects. AAV-BDNF gene therapy in preclinical development.',
    research: 'Bath KG, Lee F. Variant BDNF (Val66Met). Science. 2006.'
  },
  {
    topic: 'mTORC1 & Local Protein Synthesis',
    hebrew: 'mTORC1 וסינתזת חלבון מקומית',
    detail: 'mTORC1 integrates nutrient, energy, and growth factor signals. Activated by BDNF/TrkB, insulin/IGF-1, and glutamate. Phosphorylates 4E-BP1 and S6K1.',
    mechanism: 'Local mTORC1 at dendrites drives translation of CaMKIIα, Arc, BDNF, and AMPAR subunits. FMRP suppresses these mRNAs; loss in FXS causes excessive local protein synthesis. Rapamycin restores normal translation.',
    clinical: 'TSC1/2 mutations: constitutive mTORC1 hyperactivation. mTOR inhibitors (everolimus) reduce seizures. Everolimus FDA-approved for TSC-associated seizures.',
    research: 'Santini E, et al. Exaggerated translation causes synaptic aberrations. Nature. 2013.'
  },
  {
    topic: 'Microglia & Synaptic Pruning',
    hebrew: 'מיקרוגליה וגיזום סינפטי',
    detail: 'Microglia prune synapses via complement cascade: C1q tags weak synapses; C3b opsonizes; microglial CR3 recognizes C3b and phagocytoses.',
    mechanism: 'TGF-β from astrocytes induces C1q. MHC class I participates in activity-dependent elimination. Microglial P2Y12 senses ATP; CX3CR1 mediates microglia-neuron communication.',
    clinical: 'Alzheimer\'s: C1q and C3 upregulated around plaques; C3 knockout rescues synapse loss. Schizophrenia: increased C4 copy number causing excessive adolescent pruning.',
    research: 'Schafer DP, et al. Microglia sculpt postnatal neural circuits. Neuron. 2012.'
  },
  {
    topic: 'Astrocyte-Neuron Lactate Shuttle (ANLS)',
    hebrew: 'מעבורת לקטט כוכבית-נוירונלית',
    detail: 'Astrocytes glycolytically metabolize glucose to lactate, shuttled to neurons via MCT transporters. Neurons oxidize lactate during high activity.',
    mechanism: 'Glutamate uptake stimulates glycolysis. Lactate activates neuronal gene expression and NMDAR signaling via HCAR1. L-lactate is a signaling molecule.',
    clinical: 'MCT2 deficiency impairs long-term memory. Alzheimer\'s: astrocytic Aβ impairs glycolysis. Lactate infusions promising in TBI and stroke.',
    research: 'Pellerin L, Magistretti PJ. Glutamate uptake stimulates glycolysis. PNAS. 1994.'
  }
];



export const advancedNeuroimaging = [
  {
    modality: 'fMRI: BOLD Signal Biophysics',
    hebrew: 'fMRI: ביופיזיקת אות BOLD',
    detail: 'BOLD measures oxyhemoglobin (diamagnetic) vs deoxyhemoglobin (paramagnetic) ratio. Activation increases blood flow disproportionately to oxygen consumption, increasing T2* signal.',
    mechanism: 'Neurovascular unit couples activity to blood flow: glutamate activates NMDAR → NO synthase; astrocytic Ca2+ waves trigger PGE2 and EETs, dilating capillaries. HRF peaks at ~4-6 s.',
    clinical: 'Resting-state fMRI identifies networks: DMN, salience network. DMN hyperconnectivity in Alzheimer\'s; hypoconnectivity in ADHD. Tau PET combined with amyloid PET enables in vivo AD staging.',
    research: 'Logothetis NK. What we can do with fMRI. Nature. 2008.'
  },
  {
    modality: 'MEG & Magnetically-Silent Currents',
    hebrew: 'MEG וזרמים מגנטית-שקטים',
    detail: 'MEG measures magnetic fields from intracellular dendritic currents. SQUID sensors detect fields as weak as 10 fT. Superior temporal resolution (~1 ms) vs EEG. Blind to radially-oriented currents.',
    mechanism: 'Source localization uses minimum-norm estimates or beamforming. Theta-gamma cross-frequency coupling (CFC) is a biomarker for working memory load.',
    clinical: 'MEG localizes epileptic foci pre-surgically. Schizophrenia: impaired 40 Hz auditory steady-state response reflects GABA-A interneuron dysfunction.',
    research: 'Hämäläinen M, et al. Magnetoencephalography. Rev Mod Phys. 1993.'
  },
  {
    modality: 'Diffusion MRI & Connectomics',
    hebrew: 'דיפוזיית MRI וקונקטומיקה',
    detail: 'DWI measures Brownian motion of water. In white matter, diffusion is anisotropic. DTI models this as a tensor; FA quantifies directionality. Advanced: CSD for crossing fibers, NODDI for neurite density.',
    mechanism: 'Tractography reconstructs white matter pathways. HCP mapped ~180 cortical areas. Structural connectomes show rich-club organization. Graph-theoretic metrics: global efficiency, modularity.',
    clinical: 'Reduced FA in corpus callosum and cingulum in Alzheimer\'s predicts decline. Schizophrenia: reduced connectivity in arcuate and uncinate fasciculi.',
    research: 'Behrens TEJ, et al. Characterization of uncertainty in diffusion MRI. Magn Reson Med. 2003.'
  }
];



export const computationalNeuroscience = [
  {
    concept: 'Neural Coding: Rate vs. Temporal',
    hebrew: 'קידוד נוירונלי: קצב לעומת זמני',
    detail: 'Rate coding: information in average firing rate. Temporal coding: information in precise spike timing relative to oscillatory phase. Burst coding: short bursts carry more information.',
    mechanism: 'Phase precession: place cells fire at progressively earlier phases of theta oscillation, creating compressed temporal sequences. Synchrony coding: neurons encoding the same object fire synchronously to bind features.',
    clinical: 'Parkinson\'s: excessive beta-band (13-30 Hz) synchronization in basal ganglia correlates with bradykinesia. DBS at 130 Hz disrupts pathological beta. Schizophrenia: impaired gamma phase-locking.',
    research: 'O\'Keefe J, Recce ML. Phase relationship between hippocampal place units. Hippocampus. 1993.'
  },
  {
    concept: 'Predictive Coding & Free Energy',
    hebrew: 'קידוד חזוי ואנרגיה חופשית',
    detail: 'Brain is an inference machine minimizing prediction error (free energy). Hierarchical Bayesian models generate predictions; only mismatch is propagated upward.',
    mechanism: 'Top-down predictions subtracted from bottom-up input. Precision-weighting (by ACh and NE) determines relative influence. High precision = trust sensory evidence.',
    clinical: 'Hallucinations in schizophrenia: impaired precision causes internally-generated predictions treated as sensory evidence. Autism: excessive sensory precision, weak top-down predictions.',
    research: 'Friston K. The free-energy principle. Nat Rev Neurosci. 2010.'
  }
];



export const advancedNeurodegeneration = [
  {
    disease: 'Alzheimer\'s: Amyloid Cascade',
    hebrew: 'אלצהיימר: מפלי עמילואיד',
    detail: 'APP cleaved by BACE1 and γ-secretase generates Aβ peptides. Aβ42 forms soluble oligomers (true toxic species). Oligomers bind NMDAR causing excitotoxicity and form membrane pores.',
    mechanism: 'Tau propagates trans-synaptically in prion-like manner. Six tau isoforms (3R/4R). Hyperphosphorylation dissociates tau from microtubules. Lecanemab slowed decline by 27% over 18 months.',
    clinical: 'TREM2 mutations (R47H) increase AD risk 3-fold. APOE ε4: strongest genetic risk factor (OR ~15 homozygotes). Impairs Aβ clearance via reduced receptor-mediated endocytosis.',
    research: 'Selkoe DJ, Hardy J. The amyloid hypothesis. EMBO Mol Med. 2016.'
  },
  {
    disease: 'Parkinson\'s: α-Synuclein',
    hebrew: 'פרקינסון: אלפא-סינוקלאין',
    detail: 'PD: loss of nigrostriatal dopaminergic neurons and Lewy bodies (α-synuclein aggregates). α-synuclein is presynaptic protein involved in SNARE complex assembly. Mutations (A53T, A30P) and multiplication cause familial PD.',
    mechanism: 'α-synuclein misfolds into β-sheet oligomers forming fibrils. Disrupts mitochondrial function (Complex I inhibition) and synaptic vesicle pores. Spreading hypothesis: misfolded α-synuclein seeds templated misfolding in connected neurons (Braak staging).',
    clinical: 'Levodopa remains gold standard but causes motor fluctuations. DBS (STN/GPi) provides significant benefit. Tofersen (ASO against SOD1) FDA-approved 2023 for SOD1-ALS. Emerging: α-synuclein immunotherapy (prasinezumab), GLP-1 agonists.',
    research: 'Spillantini MG, et al. Alpha-synuclein in Lewy bodies. Nature. 1997.'
  },
  {
    disease: 'ALS: TDP-43, SOD1, and C9orf72',
    hebrew: 'ALS: TDP-43, SOD1 ו-C9orf72',
    detail: 'ALS: motor neuron degeneration. ~10% familial; 90% sporadic. Major genes: SOD1 (gain of toxic function), TARDBP/TDP-43 (RNA-binding protein mislocalization), FUS, C9orf72 (GGGGCC expansion — most common genetic cause).',
    mechanism: 'TDP-43 mislocalizes to cytoplasm, causing nuclear loss-of-function (cryptic exon inclusion, STMN2 loss) and cytoplasmic gain-of-toxic-function. C9orf72 expansion produces toxic dipeptide repeat proteins via RAN translation.',
    clinical: 'Riluzole extends survival ~3 months. Edaravone slows early disease. Tofersen (ASO against SOD1) FDA-approved 2023 — first genetic therapy for ALS. Nusinersen (SMN2 splice modulator) revolutionized SMA.',
    research: 'Neumann M, et al. Ubiquitinated TDP-43 in ALS. Science. 2006.'
  }
];



export const neuroepigenetics = [
  {
    concept: 'DNA Methylation in Neurons',
    hebrew: 'מתילציה של DNA בנוירונים',
    detail: 'Neurons show unique epigenetic landscapes: high levels of non-CpG methylation (mCH). DNMT3A is primary de novo methyltransferase. MeCP2 binds methylated DNA and recruits HDACs and chromatin remodelers.',
    mechanism: 'Activity-dependent demethylation: TET1/2/3 oxidize 5-methylcytosine to 5-hydroxymethylcytosine (5hmC), enriched at enhancers in neurons. BDNF promoter IV demethylation after fear conditioning enables expression during memory consolidation.',
    clinical: 'Rett syndrome (MECP2 mutation): severe neurodevelopmental disorder. DNMT inhibitors (5-azacytidine) show preclinical promise for FXS and Rett.',
    research: 'Lister R, et al. Global epigenomic reconfiguration during CNS development. Science. 2013.'
  },
  {
    concept: 'Histone Modifications',
    hebrew: 'שינויי היסטונים',
    detail: 'Neuronal chromatin: H3K4me3 (active promoters), H3K27ac (active enhancers), H3K9me2/3 (repression), H3K27me3 (Polycomb). Histone variant H2A.Z enriched at plasticity gene promoters.',
    mechanism: 'HATs (CBP/p300, PCAF) acetylate histones, opening chromatin. HDACs (HDAC2, HDAC3) repress transcription. HDAC2 upregulated in depression and PTSD; HDAC inhibitors produce rapid antidepressant effects.',
    clinical: 'HDAC inhibitors (sodium butyrate, vorinostat) enhance memory in AD models. Clinical trials ongoing for cognitive impairment.',
    research: 'Guan JS, et al. HDAC2 negatively regulates memory formation. Nature. 2009.'
  }
];



export const advancedCognitiveNeuroscience = [
  {
    concept: 'Working Memory & Prefrontal Cortex',
    hebrew: 'זיכרון עבודה וקליפת המוח הקדמית',
    detail: 'Working memory: ability to hold and manipulate information over short periods. Model (Baddeley & Hitch): phonological loop, visuospatial sketchpad, episodic buffer, central executive. dlPFC critical for manipulation; PPC for maintenance.',
    mechanism: 'Persistent activity in PFC during WM delays. Synaptic theory: information stored in short-term synaptic potentiation rather than sustained firing. Theta-gamma coupling in PFC-hippocampus supports multi-item WM. Capacity: ~4 items (Cowan).',
    clinical: 'Schizophrenia: severe WM impairment (dlPFC hypofunction). ADHD: reduced WM capacity. Dopamine D1 in PFC has inverted-U effect on WM.',
    research: 'Goldman-Rakic PS. Cellular basis of working memory. Neuron. 1995.'
  },
  {
    concept: 'Decision Making & Reward Prediction Error',
    hebrew: 'קבלת החלטות ושגיאת חיזוי תגמול',
    detail: 'Dopamine reward prediction error (RPE): VTA/SNc neurons fire phasically when rewards are better than expected (positive RPE), pause when worse (negative RPE), baseline when matched.',
    mechanism: 'VTA projects to ventral striatum (nucleus accumbens) for reward learning and dorsal striatum for habit formation. Actor-critic model: striatum "critic" evaluates RPE; dorsolateral striatum "actor" selects actions. OFC encodes outcome value.',
    clinical: 'Addiction hijacks RPE: drugs produce supraphysiological dopamine. Parkinson\'s patients on dopamine agonists develop impulse control disorders due to exaggerated reward sensitivity.',
    research: 'Schultz W, Dayan P, Montague PR. A neural substrate of prediction and reward. Science. 1997.'
  },
  {
    concept: 'Consciousness & Global Workspace Theory',
    hebrew: 'תודעה ותיאוריית החלל העולמי',
    detail: 'Global Workspace Theory (Baars, Dehaene): conscious content is information broadcast globally to multiple specialized modules. Unconscious processing is modular and local.',
    mechanism: 'Neural signatures: late (>200 ms) ERPs (P3b), long-distance gamma synchronization (30-80 Hz), massive depolarization in frontoparietal networks. Information Integration Theory (Tononi): consciousness corresponds to integrated information (Φ).',
    clinical: 'Disorders of consciousness: vegetative state vs minimally conscious state. fMRI and EEG detect "covert consciousness" in unresponsive patients. Propofol and ket anesthesia reduce Φ and long-range connectivity.',
    research: 'Dehaene S, Changeux JP. Experimental and theoretical approaches to conscious processing. Neuron. 2011.'
  }
];



export const advancedSynapticPhysiology = [
  {
    concept: 'AMPA Receptor Trafficking & LTP/LTD',
    hebrew: 'מסעות AMPAR ו-LTP/LTD',
    detail: 'AMPARs are tetrameric glutamate-gated ion channels (GluA1-4). Most synapses contain GluA2-containing AMPARs (Ca2+-impermeable). LTP: insertion of GluA1-containing AMPARs via exocytosis. LTD: clathrin-mediated endocytosis.',
    mechanism: 'LTP: NMDAR Ca2+ → CaMKII autophosphorylation → stargazin/TARP phosphorylation → enhanced AMPAR trafficking via GRIP/ABP. LTD: moderate NMDAR activation → calcineurin/PP1 → AMPAR dephosphorylation at S845 → endocytosis.',
    clinical: 'Ampakines (CX516) enhance cognition in schizophrenia by prolonging AMPAR EPSCs. Perampanel: non-competitive AMPAR antagonist for epilepsy.',
    research: 'Shepherd JD, Huganir RL. The cell biology of AMPA receptors. Nat Rev Neurosci. 2007.'
  },
  {
    concept: 'Presynaptic Active Zone & Vesicle Release',
    hebrew: 'אזור פעיל פרה-סינפטי ושחרור וסיקולים',
    detail: 'Active zone contains Ca_v2.1/2.2 channels, SNARE proteins (syntaxin, SNAP-25, synaptobrevin), and scaffolds (RIM, Munc13, Bassoon). Vesicle docking requires priming by Munc13.',
    mechanism: 'AP invades terminal → Ca_v2.1/2.2 open → local Ca2+ microdomain triggers fusion. SNARE complex drives membrane fusion. Complexin clamps fusion until Ca2+ binds synaptotagmin-1 (Ca2+ sensor), releasing clamp.',
    clinical: 'Botulinum toxin cleaves SNAREs, preventing fusion — used for dystonia. Lambert-Eaton: autoantibodies against Ca_v2.1. Tetanus toxin cleaves synaptobrevin, causing spastic paralysis.',
    research: 'Südhof TC. Neurotransmitter release. Annu Rev Neurosci. 2013.'
  },
  {
    concept: 'Metabotropic Glutamate Receptors (mGluRs)',
    hebrew: 'קולטני גלוטמט מטבוטרופיים',
    detail: 'mGluRs are GPCRs. Group I (mGluR1/5): Gq-coupled, activate PLC → IP3/DAG. Group II (mGluR2/3): Gi/o-coupled, inhibit adenylyl cyclase. Group III (mGluR4/6/7/8): Gi/o, primarily presynaptic.',
    mechanism: 'mGluR5 enriched perisynaptically, couples to Homer proteins. Cerebellar LTD requires mGluR1 → PKC → TRPC3 → sustained Ca2+ elevation. Group II agonists (LY404039) show antipsychotic and anxiolytic effects.',
    clinical: 'mGluR5 NAMs (MTEP, fenobam) efficacious in FXS (reducing excessive protein synthesis) and L-dopa induced dyskinesia. mGluR2/3 agonists tested for schizophrenia with limited efficacy.',
    research: 'Niswender CM, Conn PJ. Metabotropic glutamate receptors. Annu Rev Pharmacol Toxicol. 2010.'
  }
];



export const brainComputerInterfaces = [
  {
    technology: 'Intracortical Microelectrode Arrays',
    hebrew: 'מערכי מיקרואלקטרודות תוך-קורטיקליות',
    detail: 'Utah arrays: 100 silicon needles with platinum recording sites, inserted into motor cortex. Record extracellular action potentials (single-unit activity). Signal quality degrades over months due to glial encapsulation.',
    mechanism: 'Spike sorting algorithms (PCA, template matching, Kilosort) isolate single neurons. Decoding algorithms (Kalman filter, recurrent neural networks) map neural activity to movement intentions.',
    clinical: 'BrainGate: paralyzed patients control cursors and robotic arms. Neuralink N1: 1024 electrodes per thread, wireless transmission. Synchron Stentrode: endovascular electrode array (no craniotomy).',
    research: 'Hochberg LR, et al. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. Nature. 2006.'
  },
  {
    technology: 'Non-Invasive BCIs: EEG & fNIRS',
    hebrew: 'BCI לא-פולשניים: EEG ו-fNIRS',
    detail: 'EEG-based BCIs: motor imagery (mu/beta rhythm desynchronization) enables cursor control. P300 speller: flashing characters elicit P300 ERP; users focus on target character. fNIRS measures hemodynamic responses via near-infrared light.',
    mechanism: 'Common spatial patterns (CSP) algorithm optimizes spatial filters for motor imagery classification. Deep learning (CNNs, RNNs) improves decoding accuracy. Hybrid BCIs combine EEG with eye tracking or muscle signals.',
    clinical: 'EEG-BCI for stroke rehabilitation: motor imagery drives robotic orthoses or functional electrical stimulation (FES), promoting Hebbian plasticity. fNIRS-BCI for communication in locked-in syndrome.',
    research: 'Wolpaw JR, et al. Brain-computer interfaces for communication and control. Clin Neurophysiol. 2002.'
  }
];


export const advancedNeurophysiology = [
  {
    concept: 'Ion Channel Biophysics & Gating',
    hebrew: 'ביופיזיקת ערוצי יונים ופתיחה',
    detail: 'Voltage-gated ion channels (VGICs) are transmembrane proteins with four domains (I-IV), each containing six transmembrane helices (S1-S6). S4 is the voltage sensor (positively charged arginine/lysine residues). S5-S6 and the P-loop form the selectivity filter. Na_v channels have fast inactivation via the IFMT motif ("hinged lid" mechanism).',
    mechanism: 'Gating currents: movement of S4 charges within the membrane electric field. Channel opening is a voltage-dependent conformational change. K_v channels use a "ball-and-chain" mechanism for N-type inactivation. Single-channel recordings (patch-clamp) reveal stochastic opening/closing with conductance states: Na_v ~15 pS, K_v ~10 pS, Ca_v ~0.2 pS.',
    clinical: 'Channelopathies: SCN1A (Dravet syndrome — febrile seizures), KCNQ2 (benign familial neonatal seizures), CACNA1A (familial hemiplegic migraine, episodic ataxia). Long QT syndrome (K_v11.1/hERG mutations) causes fatal arrhythmias.',
    research: 'Hodgkin AL, Huxley AF. A quantitative description of membrane current. J Physiol. 1952.'
  },
  {
    concept: 'Action Potential Propagation & Saltatory Conduction',
    hebrew: 'התפשטות פוטנציאל פעולה והולכה מלחיתית',
    detail: 'Action potentials propagate unidirectionally due to refractory periods (absolute: Na_v inactivation; relative: K_v activation). Conduction velocity depends on axon diameter (proportional to diameter^0.5 for unmyelinated; proportional to diameter for myelinated) and myelin thickness (optimal g-ratio ~0.6).',
    mechanism: 'In unmyelinated axons, APs propagate via local current flow depolarizing adjacent membrane. In myelinated axons, current flows only at nodes of Ranvier (Na_v1.6 density ~1000/μm²). Internodal capacitance is minimized by myelin, enabling saltatory conduction (~150 m/s vs ~1 m/s).',
    clinical: 'Demyelinating diseases (MS, GBS): conduction block due to exposed K_v1.2 channels at juxtaparanodes. Temperature sensitivity (Uhthoff phenomenon): warming exacerbates symptoms by further blocking conduction in demyelinated fibers.',
    research: 'Waxman SG. Determinants of conduction velocity in myelinated nerve fibers. Muscle Nerve. 1980.'
  },
  {
    concept: 'Calcium Signaling & Exocytosis',
    hebrew: 'מיעבדי סידן ואקסוציטוזה',
    detail: 'Presynaptic Ca2+ channels (Ca_v2.1 P/Q-type, Ca_v2.2 N-type) open during AP invasion. Ca2+ enters through ~10 channels within 50 nm of the active zone, creating a nanodomain of ~10-100 μM. Synaptotagmin-1 has two C2 domains that bind Ca2+ and phospholipids, triggering vesicle fusion.',
    mechanism: 'Ca2+ triggers SNARE complex zippering. Complexin clamps partially assembled SNAREs; Ca2+-synaptotagmin displaces complexin. Vesicle release probability is steeply dependent on Ca2+ concentration (cooperativity of ~4-5 Ca2+ ions per fusion event). Short-term plasticity: paired-pulse facilitation (residual Ca2+), depression (vesicle depletion).',
    clinical: 'Lambert-Eaton myasthenic syndrome: autoantibodies against Ca_v2.1 reduce quantal release. Familial hemiplegic migraine type 1: Ca_v2.1 gain-of-function increases glutamate release.',
    research: 'Südhof TC. Calcium control of neurotransmitter release. Cold Spring Harb Perspect Biol. 2012.'
  }
];

export const neuroimmunology = [
  {
    concept: 'Blood-Brain Barrier & Neurovascular Unit',
    hebrew: 'מחסום הדם-מוח והיחידה הנוירו-ווסקולרית',
    detail: 'The BBB is composed of brain microvascular endothelial cells connected by tight junctions (claudin-5, occludin, ZO-1), pericytes, and astrocytic end-feet. The neurovascular unit (NVU) includes neurons, astrocytes, pericytes, endothelial cells, and microglia.',
    mechanism: 'Tight junctions restrict paracellular transport. Transcellular transport occurs via receptor-mediated transcytosis (insulin receptor, transferrin receptor, LRP1). ABC transporters (P-glycoprotein/MDR1, BCRP) efflux lipophilic drugs. Astrocytes secrete factors (SHH, Wnt) that maintain BBB integrity.',
    clinical: 'BBB disruption in MS (tight junction downregulation), stroke (MMP-mediated basement membrane degradation), and Alzheimer\'s (vascular amyloidosis). P-glycoprotein dysfunction contributes to drug resistance in epilepsy and brain tumors. Focused ultrasound with microbubbles can transiently open the BBB for drug delivery.',
    research: 'Zlokovic BV. The blood-brain barrier in neurodegenerative disorders. Neuron. 2008.'
  },
  {
    concept: 'Meningeal Lymphatic Vessels & Glymphatic System',
    hebrew: 'כלי הלימפה המנינגיאליים ומערכת הגלימפה',
    detail: 'The glymphatic system is a waste clearance pathway: CSF enters via periarterial spaces, exchanges with interstitial fluid through astrocytic AQP4 water channels, and exits via perivenous spaces. Meningeal lymphatic vessels (rediscovered 2015) drain macromolecules and immune cells from the CNS to cervical lymph nodes.',
    mechanism: 'During sleep, glymphatic clearance increases ~60% due to a ~60% increase in interstitial space volume. AQP4 polarization (endfeet enrichment) is critical; AQP4 knockout impairs beta-amyloid clearance. Driving force: arterial pulsation and CSF pressure gradients.',
    clinical: 'Impaired glymphatic function in Alzheimer\'s: reduced AQP4 polarization and clearance of Aβ and tau. Sleep deprivation accelerates amyloid plaque deposition in mouse models.',
    research: 'Louveau A, et al. Structural and functional features of CNS lymphatic vessels. Nature. 2015.'
  },
  {
    concept: 'Cytokines & Neuroinflammation',
    hebrew: 'ציטוקינים ודלקת נוירונלית',
    detail: 'CNS cytokines include IL-1β, IL-6, TNF-α, IL-10, and TGF-β. Microglia are the primary CNS cytokine producers. Cytokine signaling occurs via JAK-STAT pathways or NF-κB.',
    mechanism: 'IL-1β: produced as pro-IL-1β by inflammasome activation (NLRP3); cleaved by caspase-1. IL-1R signaling in hippocampus impairs LTP and memory. IL-6: acute elevation enhances memory; chronic elevation (depression, aging) impairs neurogenesis and cognition. TNF-α: low levels promote synaptic scaling; high levels induce apoptosis.',
    clinical: 'Depression: "cytokine hypothesis" — elevated IL-6 and CRP predict treatment resistance. Anti-inflammatory agents (NSAIDs, minocycline, TNF inhibitors) show adjunctive antidepressant effects. COVID-19: "cytokine storm" causes neuropsychiatric symptoms.',
    research: 'Dantzer R, et al. From inflammation to sickness and depression. Nat Rev Neurosci. 2008.'
  }
];

export const systemsNeuroscience = [
  {
    concept: 'Basal Ganglia Circuits & Reinforcement Learning',
    hebrew: 'מעגלים בסיסיים ולמידת חיזוק',
    detail: 'The basal ganglia comprise the striatum (caudate, putamen, nucleus accumbens), globus pallidus (GPi, GPe), subthalamic nucleus (STN), and substantia nigra (SNc, SNr). Two pathways: direct (D1-expressing MSNs → SNr/GPi, facilitates movement) and indirect (D2-expressing MSNs → GPe → STN → SNr/GPi, suppresses movement).',
    mechanism: 'Reinforcement learning in BG: dopamine from SNc encodes reward prediction error (RPE). Phasic dopamine potentiates corticostriatal synapses onto D1-MSNs (Go pathway) when RPE > 0; depresses D2-MSN synapses (NoGo pathway). LTD at D2-MSNs is mediated by mGluR5 and endocannabinoid signaling.',
    clinical: 'Parkinson\'s: dopamine depletion causes direct pathway hypofunction and indirect pathway hyperfunction → bradykinesia, rigidity. DBS of STN/GPi restores balance. Huntington\'s: early loss of D2-MSNs → chorea. Addiction: drugs hijack the RPE system.',
    research: 'Gerfen CR, Surmeier DJ. Modulation of striatal projection systems by dopamine. Annu Rev Neurosci. 2011.'
  },
  {
    concept: 'Hippocampal-Prefrontal Interactions & Memory',
    hebrew: 'אינטראקציות היפוקמפוס-קליפה מוחית וזיכרון',
    detail: 'The hippocampus and medial prefrontal cortex (mPFC) interact during memory consolidation. Sharp-wave ripples (SWRs, 150-250 Hz) in CA1 during sleep replay spatial sequences in compressed timescale (~10x real-time). mPFC neurons show reactivation during sleep following learning.',
    mechanism: 'SWRs are generated by CA3 recurrent collaterals exciting CA1 pyramidal cells. Replay sequences: reverse replay after reaching goals; forward replay before decision points. mPFC-hippocampus coupling occurs via theta (4-8 Hz) and gamma (30-80 Hz) phase-locking. NMDAR-dependent plasticity at thalamocortical synapses in mPFC is required for systems consolidation.',
    clinical: 'Schizophrenia: impaired hippocampal-prefrontal connectivity (reduced theta-gamma coupling). PTSD: overgeneralization of fear memories due to impaired hippocampal pattern separation. Aging: reduced SWR rate correlates with memory decline.',
    research: 'Buzsáki G. Hippocampal sharp wave-ripple: A cognitive biomarker for episodic memory and planning. Hippocampus. 2015.'
  },
  {
    concept: 'Cerebellar Computation & Motor Learning',
    hebrew: 'חישוב מוחי הקטן ולמידה מוטורית',
    detail: 'The cerebellum contains ~50% of all brain neurons in only ~10% of brain volume. Canonical microcircuit: mossy fibers (granule cells) and climbing fibers (inferior olive) converge on Purkinje cells (PCs). PCs are the sole output, projecting to deep cerebellar nuclei (DCN).',
    mechanism: 'Marr-Albus-Ito theory: climbing fibers provide error signals that induce LTD at parallel fiber-PC synapses when conjunctively active. Cerebellar LTD requires mGluR1, TRPC3, PKC, and Ca2+. The cerebellum also contributes to cognitive functions (timing, attention, language) via cerebello-thalamo-cortical loops.',
    clinical: 'Cerebellar ataxia: SCA types (polyglutamine expansions), Friedreich ataxia (frataxin mutation). Cerebellar cognitive affective syndrome (Schmahmann syndrome): executive dysfunction, impaired spatial cognition after cerebellar lesions.',
    research: 'Ito M. Control of mental activities by internal models in the cerebellum. Nat Rev Neurosci. 2008.'
  }
];

export const developmentalNeuroscience = [
  {
    concept: 'Neural Tube Patterning & Neurogenesis',
    hebrew: 'תבנית צינור עצבי ונוירוגנזה',
    detail: 'The neural tube forms from the ectoderm via neurulation (week 3-4 in humans). Patterning: forebrain (prosencephalon), midbrain (mesencephalon), hindbrain (rhombencephalon), spinal cord. Dorsal-ventral: BMP/Wnt (dorsal, sensory) vs. Shh (ventral, motor).',
    mechanism: 'Shh from the notochord and floor plate forms a ventral-to-dorsal gradient. High Shh → Nkx2.2/Nkx6.1 → motor neurons. Low Shh → Pax6/Dbx2 → interneurons. BMP from the roof plate induces sensory neurons. Neurogenesis: radial glia divide asymmetrically in the ventricular zone, producing neurons that migrate along radial glial fibers.',
    clinical: 'Holoprosencephaly: failure of forebrain cleavage due to Shh pathway mutations (SHH, ZIC2, SIX3). Anencephaly: failure of anterior neuropore closure. Spina bifida: failure of posterior neuropore closure — preventable by periconceptional folic acid.',
    research: 'Jessell TM. Neuronal specification in the spinal cord. Neuron. 2000.'
  },
  {
    concept: 'Critical Periods & Experience-Dependent Plasticity',
    hebrew: 'תקופות קריטיות ופלסטיות תלוית חוויה',
    detail: 'Critical periods are developmental windows during which neural circuits are maximally plastic. Classic example: ocular dominance plasticity in visual cortex — monocular deprivation during the critical period causes the deprived eye to lose cortical representation.',
    mechanism: 'Closure mechanisms: (1) PNN formation around PV+ interneurons, (2) myelin maturation (inhibiting axon sprouting via Nogo-A, MAG, OMgp binding to NgR1), (3) epigenetic silencing of plasticity genes (BDNF methylation, HDAC upregulation). Reopening strategies: dark exposure, fluoxetine (SSRI), environmental enrichment, and ChABC-mediated PNN digestion.',
    clinical: 'Amblyopia (lazy eye): treatable during childhood critical period. Adult amblyopia was considered untreatable, but perceptual learning, video game training, and tDCS show partial recovery. Autism: altered critical period timing may contribute to sensory hypersensitivity.',
    research: 'Hensch TK. Critical period plasticity in local cortical circuits. Nat Rev Neurosci. 2005.'
  },
  {
    concept: 'Neurogenesis in the Adult Brain',
    hebrew: 'נוירוגנזה במוח הבוגר',
    detail: 'Adult neurogenesis occurs in two regions: the subventricular zone (SVZ) lining the lateral ventricles (generates olfactory bulb interneurons via the rostral migratory stream) and the subgranular zone (SGZ) of the dentate gyrus (generates granule cells). Newborn neurons in the hippocampus mature over ~2-3 months.',
    mechanism: 'Neural stem cells (radial glia-like, type 1 cells) in SGZ give rise to intermediate progenitors (type 2/3), which differentiate into neuroblasts and mature granule cells. Survival depends on BDNF, IGF-1, VEGF, and neuronal activity. Newborn neurons have enhanced excitability, lower activation thresholds, and increased synaptic plasticity for several weeks.',
    clinical: 'Depression: reduced hippocampal neurogenesis in animal models and postmortem studies. Antidepressants (SSRIs, ECT) increase neurogenesis; blocking neurogenesis abolishes behavioral effects of antidepressants in mice. Exercise and enriched environment enhance neurogenesis.',
    research: 'Gage FH, Kempermann G. Neurogenesis in the adult hippocampus. Nat Rev Neurosci. 2016.'
  }
];

export const neuroOncology = [
  {
    concept: 'Glioblastoma Multiforme (GBM) Biology',
    hebrew: 'ביולוגיה של גליובלסטומה מולטיפורמה',
    detail: 'GBM is the most common and aggressive primary brain tumor (WHO grade IV). Molecular subtypes: proneural (PDGFRA amplification), neural, classical (EGFR amplification, CDKN2A deletion), and mesenchymal (NF1 loss). Hallmark features: pseudopalisading necrosis, microvascular proliferation, and invasion along white matter tracts.',
    mechanism: 'The "glioma stem cell" hypothesis: CD133+/Nestin+ cells drive tumor recurrence and radioresistance. These cells reside in perivascular niches. EGFRvIII (constitutively active mutant) and IDH1 mutations (R132H) are key drivers. IDH-mutant gliomas have a better prognosis and distinct epigenetic profile (G-CIMP).',
    clinical: 'Standard of care: maximal safe resection, concurrent temozolomide (TMZ) and radiotherapy, adjuvant TMZ. Median survival: ~15 months. Bevacizumab (anti-VEGF) improves progression-free survival but not overall survival. Tumor-treating fields (TTF/Optune): alternating electric fields that disrupt mitosis.',
    research: 'Weller M, et al. Glioma. Nat Rev Dis Primers. 2015.'
  },
  {
    concept: 'Brain Metastases & the Tumor Microenvironment',
    hebrew: 'גרורות מוח ומיקרו-סביבת הגידול',
    detail: 'Brain metastases are the most common intracranial tumors (10x more common than primary brain tumors). Primary sources: lung (40-50%), breast (15-25%), melanoma (5-20%), colon/rectum (5-10%).',
    mechanism: 'The BBB is both a barrier and facilitator: tumor cells cross using L1CAM-mediated adhesion to brain endothelium and transcellular migration. Astrocytes promote metastatic survival by secreting IL-6, CCL2, and MMPs. Microglia polarize to M2 phenotype (pro-tumoral) via tumor-derived factors.',
    clinical: 'Stereotactic radiosurgery (SRS) and whole-brain radiotherapy (WBRT) are standard. HER2+ breast cancer brain metastases respond to trastuzumab deruxtecan (T-DXd). BRAF/MEK inhibitors (dabrafenib + trametinib) for melanoma brain metastases.',
    research: 'Valiente M, et al. Serpins promote cancer cell survival in the brain. Cell. 2014.'
  }
];


export const neuropsychiatry = [
  {
    concept: 'Major Depressive Disorder: Monoamine & Beyond',
    hebrew: 'דיכאון קליני: מונואמינים ומעבר',
    detail: 'The monoamine hypothesis (1960s): depression results from deficiency of serotonin, norepinephrine, and dopamine. However, antidepressants increase monoamines within hours but take weeks to work. The "neurotrophic hypothesis" proposes that depression is a disorder of synaptic plasticity and neuroplasticity, with reduced BDNF, neurogenesis, and dendritic arborization.',
    mechanism: 'Chronic stress elevates glucocorticoids, which downregulate BDNF expression (via GR binding to BDNF promoter IV), reduce neurogenesis, and cause dendritic atrophy in hippocampus and PFC. SSRIs increase BDNF, restore neurogenesis, and reverse atrophy. Ketamine produces rapid antidepressant effects (hours) via mTORC1 activation, increased synaptic protein synthesis, and spine formation in mPFC. Psilocybin (5-HT2A agonist) shows sustained antidepressant effects after 1-2 doses.',
    clinical: 'Treatment-resistant depression (TRD): ~30% of patients. Ketamine/esketamine (Spravato) FDA-approved for TRD. TMS (10 Hz left DLPFC) and ECT remain effective. Lithium remains the gold standard for bipolar depression and suicide prevention. Inflammation: elevated CRP/IL-6 predicts resistance to SSRIs but response to bupropion and anti-inflammatory augmentation.',
    research: 'Duman RS, Aghajanian GK. Synaptic dysfunction in depression. Science. 2012.'
  },
  {
    concept: 'Schizophrenia: Dopamine & Glutamate Hypotheses',
    hebrew: 'סכיזופרניה: השערות דופמין וגלוטמט',
    detail: 'Dopamine hypothesis (revised): excessive striatal dopamine (positive symptoms) and reduced cortical dopamine (negative/cognitive symptoms). Glutamate hypothesis: NMDAR hypofunction, particularly on PV+ fast-spiking interneurons, disrupts gamma oscillations and E/I balance. The "two-hit" hypothesis: genetic vulnerability + environmental insult (prenatal infection, cannabis use, urban upbringing, childhood trauma).',
    mechanism: 'Dopamine dysregulation: elevated striatal D2 receptor availability (PET imaging). Amphetamine worsens psychosis by increasing dopamine release. Clozapine (most effective antipsychotic) has highest D2 occupancy but also modulates 5-HT2A, muscarinic, and histamine receptors. NMDAR hypofunction: ketamine and PCP produce schizophrenia-like symptoms. NMDAR antibodies cause autoimmune encephalitis with psychosis.',
    clinical: 'First-generation antipsychotics (haloperidol, chlorpromazine): D2 antagonists; effective for positive symptoms but cause extrapyramidal symptoms and tardive dyskinesia. Second-generation (risperidone, olanzapine, clozapine): serotonin-dopamine antagonism; better for negative symptoms but cause metabolic syndrome. Emerging: muscarinic agonists (KarXT), glutamate modulators, and anti-inflammatory agents.',
    research: 'Howes OD, Kapur S. The dopamine hypothesis of schizophrenia: version III. Schizophr Bull. 2009.'
  },
  {
    concept: 'Bipolar Disorder: Circadian & Cellular Mechanisms',
    hebrew: 'הפרעה דו-קוטבית: מנגנונים צירקדיאניים ותאיים',
    detail: 'Bipolar disorder (BD) is characterized by recurrent episodes of mania/hypomania and depression. Heritability: ~60-80%. GWAS identifies risk loci in: CACNA1C (Ca_v1.2), ANK3, ODZ4, TRANK1, and circadian genes (CLOCK, BMAL1, PER3). Circadian rhythm disruption is a core feature and trigger for episodes.',
    mechanism: 'Ca_v1.2 (CACNA1C) mutations increase L-type calcium current, enhancing excitability and CREB activation. Lithium inhibits glycogen synthase kinase-3β (GSK-3β), stabilizing circadian proteins and promoting neurogenesis. Lithium also inhibits inositol monophosphatase (IMPase), reducing IP3 signaling. Valproate is an HDAC inhibitor. Sleep deprivation triggers mania by altering circadian gene expression and monoamine dynamics.',
    clinical: 'Lithium: reduces suicide risk by ~80%, prevents episode recurrence. Requires monitoring of serum levels (0.6-1.0 mEq/L), thyroid, and kidney function. Valproate and carbamazepine are alternatives. Second-generation antipsychotics (quetiapine, lurasidone) approved for bipolar depression. Interpersonal and social rhythm therapy (IPSRT) stabilizes circadian rhythms.',
    research: 'Barnett JH, Smoller JW. The genetics of bipolar disorder. Neuroscience. 2009.'
  }
];

export const advancedNeuroplasticity = [
  {
    concept: 'Homeostatic Synaptic Plasticity',
    hebrew: 'פלסטיות סינפטית הומיאוסטטית',
    detail: 'Homeostatic plasticity maintains neural circuit stability in the face of Hebbian plasticity (which is inherently destabilizing). Mechanisms: synaptic scaling (multiplicative change in all synaptic weights), presynaptic homeostasis (changes in vesicle release probability), and intrinsic plasticity (changes in neuronal excitability).',
    mechanism: 'Synaptic scaling: chronic reduction in network activity upregulates AMPARs at all synapses (via TNF-α release from glia, activating CaMKII and increasing GluA1 insertion). Chronic hyperactivity causes AMPAR downregulation. Presynaptic homeostasis: the retrograde signaling molecule BMP regulates vesicle release. Turrigiano & Nelson demonstrated synaptic scaling in cultured cortical neurons.',
    clinical: 'Homeostatic plasticity failure contributes to epilepsy (runaway excitation) and autism (E/I imbalance). TNF-α antagonists (etanercept) improve cognition in Alzheimer\'s models by restoring synaptic scaling. Sleep deprivation impairs homeostatic downscaling, leading to synaptic saturation.',
    research: 'Turrigiano G. Homeostatic synaptic plasticity. Annu Rev Neurosci. 2012.'
  },
  {
    concept: 'Structural Plasticity: Dendritic & Axonal Remodeling',
    hebrew: 'פלסטיות מבנית: עיצוב דנדריטים ואקסונים',
    detail: 'Structural plasticity encompasses changes in dendritic arbor morphology, spine density/shape, and axonal sprouting. In the adult brain, dendrites remain dynamic: spine turnover rates are ~5-15% per week in cortex and ~10-20% in hippocampus. Motor learning increases spine formation in motor cortex.',
    mechanism: 'Dendritic growth is regulated by neurotrophins (BDNF/TrkB, NT-3), activity (NMDAR/CaMKII), and transcription factors (CREB, MEF2). The Rho GTPase family (RhoA, Rac1, Cdc42) regulates actin cytoskeleton: Rac1 promotes dendritic growth; RhoA restricts it. Axonal sprouting after injury is inhibited by myelin-derived factors (Nogo, MAG, OMgp) and the glial scar (CSPGs).',
    clinical: 'Stroke rehabilitation: constraint-induced movement therapy (CIMT) promotes cortical reorganization in the perilesional area. Spinal cord injury: chondroitinase ABC digestion of CSPGs combined with neurotrophin administration promotes axonal regeneration in animal models.',
    research: 'Holtmaat A, Svoboda K. Experience-dependent structural synaptic plasticity in the mammalian brain. Nat Rev Neurosci. 2009.'
  }
];

export const glialBiology = [
  {
    concept: 'Oligodendrocyte Precursor Cells (OPCs) & NG2 Glia',
    hebrew: 'תאי קדם-אוליגודנדרוציטים (OPCs) וגליה NG2',
    detail: 'OPCs (also called NG2 glia or polydendrocytes) comprise ~5-8% of all CNS cells. They express the chondroitin sulfate proteoglycan NG2 and the PDGFRα receptor. OPCs differentiate into mature oligodendrocytes that myelinate axons, but a subset remains as resident OPCs throughout life.',
    mechanism: 'OPC differentiation is regulated by pro-differentiation signals (thyroid hormone T3, IGF-1, FGF withdrawal) and inhibitory signals (Wnt/β-catenin, Notch, ID proteins, LINGO-1). Neuronal activity promotes OPC differentiation and myelination via BDNF, glutamate, and adenosine release. OPCs also receive synaptic input from neurons via AMPA receptors.',
    clinical: 'Remyelination failure in MS: OPCs are present in lesions but fail to differentiate. Wnt/β-catenin pathway hyperactivation blocks differentiation. Anti-LINGO-1 antibody (opicinumab) showed promise but mixed trial results. OPCs may also contribute to glioma formation (glioma stem cells share OPC markers).',
    research: 'Nishiyama A, et al. Polydendrocytes (NG2 cells). Glia. 2009.'
  },
  {
    concept: 'Astrocyte Heterogeneity & Reactive Astrogliosis',
    hebrew: 'הטרוגניות כוכבית ואסטרוגליוסיס ריאקטיבי',
    detail: 'Astrocytes are transcriptionally and functionally heterogeneous across brain regions. Cortical astrocytes differ from cerebellar Bergmann glia and tanycytes (hypothalamic). Single-cell RNA-seq reveals multiple astrocyte subtypes. Reactive astrogliosis is a spectrum response to CNS injury, ranging from mild hypertrophy to scar formation.',
    mechanism: 'Astrocyte reactivity is context-dependent: neuroinflammation (via NF-κB and STAT3) drives "A1" astrocytes (neurotoxic: upregulate complement, release TNF-α). Ischemic preconditioning or TGF-β signaling drives "A2" astrocytes (neuroprotective: upregulate trophic factors). Scar-forming astrocytes upregulate GFAP, vimentin, and nestin, forming a dense barrier around lesions.',
    clinical: 'Alexander disease: GFAP mutation causes Rosenthal fiber accumulation and white matter degeneration. Hepatic encephalopathy: ammonia detoxification by astrocytes leads to osmotic swelling and cognitive impairment. Targeting A1 astrogliosis (with Nrf2 activators or NF-κB inhibitors) is a therapeutic strategy for neurodegeneration.',
    research: 'Liddelow SA, et al. Neurotoxic reactive astrocytes are induced by activated microglia. Nature. 2017.'
  }
];

export const neuroendocrinology = [
  {
    concept: 'Hypothalamic-Pituitary-Adrenal (HPA) Axis & Stress',
    hebrew: 'ציר HPA ולחץ',
    detail: 'The HPA axis mediates the neuroendocrine response to stress. Parvocellular neurons in the paraventricular nucleus (PVN) release CRH and AVP into the portal circulation. CRH stimulates ACTH release from the anterior pituitary, which drives cortisol synthesis in the adrenal cortex.',
    mechanism: 'Negative feedback: cortisol binds glucocorticoid receptors (GR) in hippocampus, hypothalamus, and pituitary, suppressing CRH and ACTH. Chronic stress impairs negative feedback (reduced GR expression in hippocampus), leading to sustained HPA activation. Cortisol-bound GR translocates to the nucleus, acting as a transcription factor — upregulating SGK1, FKBP5 and downregulating BDNF.',
    clinical: 'Chronic stress and elevated cortisol cause hippocampal atrophy, impaired memory, and increased depression risk. Cushing\'s syndrome: excessive cortisol causes depression, cognitive impairment, and hippocampal atrophy. PTSD: altered HPA feedback with lower basal cortisol but enhanced stress reactivity.',
    research: 'McEwen BS. Protective and damaging effects of stress mediators. N Engl J Med. 1998.'
  },
  {
    concept: 'Thyroid Hormone & Brain Development',
    hebrew: 'הורמון בלוטת התריס ופיתוח המוח',
    detail: 'Thyroid hormone (TH: T3, T4) is essential for brain development. TH crosses the BBB via MCT8 and OATP1C1 transporters. In neurons, T3 binds TRα1 (thyroid hormone receptor alpha 1), regulating transcription of genes involved in myelination, neurogenesis, and synaptogenesis.',
    mechanism: 'TH regulates OPC differentiation via TRα1-mediated upregulation of myelin basic protein (MBP) and proteolipid protein (PLP). TH also regulates GABAergic and glutamatergic neurotransmission. During development, TH regulates the timing of cortical layer formation (inside-out patterning). Congenital hypothyroidism causes irreversible intellectual disability if not treated within the first weeks of life.',
    clinical: 'Congenital hypothyroidism (cretinism): severe intellectual disability, short stature, and developmental delay — preventable by newborn screening and levothyroxine treatment. Subclinical hypothyroidism in adults is associated with depression and cognitive slowing. Lithium treatment can induce hypothyroidism.',
    research: 'Bernal J. Thyroid hormones in brain development. Vitam Horm. 2005.'
  },
  {
    concept: 'Oxytocin & Vasopressin: Social Neuroscience',
    hebrew: 'אוקסיטוצין ווסופרסין: נוירו-מדע חברתי',
    detail: 'Oxytocin (OXT) and arginine vasopressin (AVP) are neuropeptides synthesized in magnocellular neurons of the PVN and supraoptic nucleus (SON). OXT is released into the bloodstream from the posterior pituitary and centrally from axon collaterals. OXT receptors (OXTR) are Gq-coupled GPCRs expressed in amygdala, hippocampus, striatum, and anterior cingulate cortex.',
    mechanism: 'OXT facilitates social recognition, pair bonding, and maternal behavior by modulating dopamine release in the nucleus accumbens and reducing amygdala reactivity to social stimuli. Intranasal OXT crosses the BBB (though debated) and enhances trust, empathy, and gaze to the eye region in humans. AVP (via V1aR) regulates social recognition and aggression in males. Genetic variation in AVPR1A (RS3 polymorphism) predicts pair-bonding behavior.',
    clinical: 'Autism spectrum disorder: some trials show modest improvements in social cognition with intranasal OXT, but effects are variable and transient. OXT is being explored for social anxiety, PTSD, and schizophrenia negative symptoms. AVPR1A antagonists (relcovaptan, balovaptan) were tested for autism but results were mixed.',
    research: 'Donaldson ZR, Young LJ. Oxytocin, vasopressin, and the neurogenetics of sociality. Science. 2008.'
  }
];

export const advancedNeurogenetics = [
  {
    concept: 'Copy Number Variations (CNVs) & Neurodevelopment',
    hebrew: 'שינויים במספר עותקים (CNVs) ונוירו-פיתוח',
    detail: 'CNVs are deletions or duplications of genomic segments >1 kb. Pathogenic CNVs confer large effect sizes for neurodevelopmental disorders. The 22q11.2 deletion (DiGeorge/velocardiofacial syndrome) is the strongest known genetic risk factor for schizophrenia (OR ~20-30). The 16p11.2 duplication increases autism risk; the deletion increases obesity and schizophrenia risk.',
    mechanism: '22q11.2 deletion encompasses ~40 genes including COMT (catechol-O-methyltransferase, regulating prefrontal dopamine), TBX1 (T-box transcription factor), and DGCR8 (microRNA biogenesis). COMT Val158Met polymorphism within the deletion modulates cognitive phenotype. 16p11.2 encompasses KCTD13 (regulates neuronal proliferation), MAPK3, and SEZ6L2.',
    clinical: '22q11.2DS patients have IQ ~70, cardiac defects, thymic hypoplasia, hypocalcemia, and ~25-30% develop schizophrenia. Early identification allows for monitoring and intervention. CNV screening is recommended for individuals with ASD, ID, or schizophrenia with developmental features.',
    research: 'Marshall CR, et al. Structural variation of chromosomes in autism spectrum disorder. Am J Hum Genet. 2008.'
  },
  {
    concept: 'Mitochondrial Dynamics in Neurons',
    hebrew: 'דינמיקה מיטוכונדרית בנוירונים',
    detail: 'Neurons are highly dependent on mitochondrial ATP production due to their metabolic demands and inability to switch to glycolysis under normal conditions. Mitochondria are transported anterogradely (toward synapses) and retrogradely (toward soma) via microtubule-based motors: kinesin-1 (KIF5) for anterograde transport and dynein for retrograde transport.',
    mechanism: 'Mitochondrial fission (mediated by Drp1) and fusion (mediated by Mfn1/2 and Opa1) regulate mitochondrial quality control. Fission isolates damaged mitochondria for mitophagy (PINK1/Parkin pathway). Fusion mixes contents, diluting damaged components. Synaptic mitochondria have higher capacity for Ca²⁺ buffering, protecting against excitotoxicity.',
    clinical: 'Mitochondrial encephalomyopathies: MELAS (mtDNA tRNA mutation), MERRF, LHON (Leber hereditary optic neuropathy). Parkinson\'s: PINK1 and Parkin mutations impair mitophagy, causing accumulation of damaged mitochondria. Alzheimer\'s: mitochondrial dysfunction precedes amyloid deposition.',
    research: 'Saxton WM, Hollenbeck PJ. The axonal transport of mitochondria. J Cell Sci. 2012.'
  }
];


export const connectomics = [
  {
    concept: 'Structural Connectome',
    hebrew: 'קונקטומה מבנית',
    detail: 'The complete map of neural connections in the brain, derived from diffusion MRI tractography. The human connectome comprises ~86 billion neurons and ~100 trillion synapses, yet tractography resolves only macroscopic white-matter bundles (~1mm scale).',
    mechanism: 'Diffusion tensor imaging (DTI) measures water diffusion anisotropy to infer axonal orientation. Advanced methods (CSD, multi-shell) resolve crossing fibers. Graph-theoretic analysis reveals small-world topology: high local clustering with short global path lengths, optimizing information integration.',
    clinical: 'Disrupted connectomics in schizophrenia: reduced global efficiency, altered rich-club organization of hub regions. Traumatic brain injury produces diffuse axonal injury visible on DTI before conventional MRI.',
    research: 'Sporns O. Networks of the Brain. MIT Press, 2011. Hagmann P, et al. Mapping the structural core of human cerebral cortex. PLoS Biol. 2008.'
  },
  {
    concept: 'Functional Connectome & Resting-State Networks',
    hebrew: 'קונקטומה פונקציונלית ורשתות במנוחה',
    detail: 'Functional connectivity measures temporal correlations in BOLD signal between spatially distant regions during rest. Default mode network (DMN), salience network (SN), frontoparietal control network (FPCN), and dorsal attention network (DAN) constitute canonical resting-state networks.',
    mechanism: 'Independent component analysis (ICA) and seed-based correlation identify coherent networks. Dynamic functional connectivity (dFC) using sliding-window correlations reveals non-stationary network reconfigurations. Hierarchical modular organization supports both segregation and integration.',
    clinical: 'Alzheimer's: DMN hyperconnectivity early, followed by hypoconnectivity. Depression: hyperconnectivity within DMN (rumination) and reduced SN-FPCN coupling. ADHD: altered DMN suppression during tasks.',
    research: 'Biswal BB, et al. Resting-state fMRI. NeuroImage. 2010. Buckner RL, et al. The brain's default network. Ann N Y Acad Sci. 2008.'
  },
  {
    concept: 'Rich-Club Organization',
    hebrew: 'ארגון מועדון עשיר',
    detail: 'High-degree hub regions (e.g., precuneus, insula, superior frontal cortex) are more densely interconnected among themselves than expected by chance, forming a "rich club" that serves as a backbone for global communication.',
    mechanism: 'Rich-club topology minimizes wiring cost while maximizing communication efficiency. Attack vulnerability: rich-club hubs are critical — their dysfunction disproportionately disrupts global integration. Oligodendrocyte-myelination patterns mirror rich-club architecture.',
    clinical: 'Schizophrenia: reduced rich-club connectivity correlates with cognitive deficit severity. Epilepsy: hub regions are frequent seizure onset zones.',
    research: 'van den Heuvel MP, Sporns O. Rich-club organization of the human connectome. J Neurosci. 2011.'
  }
];

export const optogeneticsChemogenetics = [
  {
    concept: 'Optogenetics',
    hebrew: 'אופטוגנטיקה',
    detail: 'Light-activated ion channels (channelrhodopsin-2, ChR2; halorhodopsin, NpHR; archaerhodopsin, Arch) expressed in genetically defined neuronal populations enable millisecond-precision control of neural activity with cell-type specificity.',
    mechanism: 'ChR2 (blue light, 470nm): cation channel depolarizes neurons. NpHR (yellow light, 589nm): chloride pump hyperpolarizes. Combined with Cre-Lox recombination, opsins can be targeted to specific cell types (PV+, SST+, VIP+ interneurons; DA neurons via TH-Cre). Fiber photometry and two-photon holography extend spatial precision.',
    clinical: 'Preclinical: optogenetic stimulation of PFC-mPFC projections rescues depression-like behavior. Parkinson's: STN DBS mechanisms clarified via optogenetic dissection of axonal vs somatic stimulation. Clinical trials for blindness (optogenetic vision restoration in retinitis pigmentosa) are underway.',
    research: 'Boyden ES, et al. Millisecond-timescale, genetically targeted optical control of neural activity. Nat Neurosci. 2005. Deisseroth K. Optogenetics. Nat Methods. 2011.'
  },
  {
    concept: 'Chemogenetics (DREADDs)',
    hebrew: 'כימוגנטיקה (DREADDs)',
    detail: 'Designer Receptors Exclusively Activated by Designer Drugs (DREADDs) — engineered GPCRs (hM3Dq, hM4Di, hM3Ds) activated by inert ligand clozapine-N-oxide (CNO) or its metabolite deschloroclozapine. hM3Dq activates Gq → PLC → Ca²⁺; hM4Di activates Gi → ↓cAMP.',
    mechanism: 'Unlike optogenetics, chemogenetics does not require implanted optics, enabling chronic, non-invasive modulation. hM3Dq excites; hM4Di inhibits. kappa-opioid DREADDs (KORD) paired with salvinorin B enable dual independent control. PSAM/PSEM system offers ligand-gated ion channel approach.',
    clinical: 'Preclinical: hM4Di inhibition of accumbal D1 neurons reduces cocaine seeking. hM3Dq activation of PFC improves working memory in aged mice. Clinical translation limited by CNS penetration of ligands.',
    research: 'Armbruster BN, et al. Evolving the lock to fit the key. PNAS. 2007. Roth BL. DREADDs for Neuroscientists. Neuron. 2016.'
  }
];

export const singleCellOmics = [
  {
    concept: 'Single-Cell RNA Sequencing (scRNA-seq) in Neuroscience',
    hebrew: 'ריצוף RNA תא בודד במדעי המוח',
    detail: 'scRNA-seq profiles transcriptomes of individual cells, revealing cell-type diversity far exceeding classical morphology. The adult mouse cortex contains >100 transcriptionally distinct neuronal types. Human cortex shows greater diversity and primate-specific cell types.',
    mechanism: 'Droplet-based methods (10x Genomics) capture thousands of cells; patch-seq combines electrophysiology with transcriptomics. Spatial transcriptomics (Visium, MERFISH, seqFISH) preserves anatomical context. Pseudotime analysis infers developmental trajectories (e.g., neurogenesis, gliogenesis).',
    clinical: 'Autism: convergent transcriptomic signatures across heterogeneous genetic etiologies in upper-layer excitatory neurons and microglia. Alzheimer's: disease-associated microglia (DAM) state defined by scRNA-seq; TREM2-dependent activation.',
    research: 'Tasic B, et al. Shared and distinct transcriptomic cell types across neocortical areas. Nature. 2018. Mathys H, et al. Single-cell transcriptomic analysis of AD. Nature. 2019.'
  },
  {
    concept: 'Epigenomics at Single-Cell Resolution',
    hebrew: 'אפיגנומיקה ברזולוציית תא בודד',
    detail: 'scATAC-seq maps chromatin accessibility; scDNA methylation sequencing (snmC-seq) reveals cell-type-specific methylation patterns. Neuronal cell types exhibit distinct epigenomic landscapes that define their identity and plasticity potential.',
    mechanism: 'Multi-omics integration (scRNA + scATAC + methylation) via SHARE-seq or Paired-Tag enables comprehensive regulatory mapping. Enhancer-gene links predicted by correlation of accessibility and expression. Experience-dependent epigenomic remodeling in neurons involves rapid chromatin modification at activity-regulated enhancers.',
    clinical: 'Major depression: altered neuronal subtype-specific methylation at neuroplasticity genes. Addiction: cell-type-specific chromatin remodeling in D1 vs D2 MSNs in nucleus accumbens.',
    research: 'Luo C, et al. Single-cell methylomes identify neuronal subtypes and regulatory elements. Science. 2017. Domcke S, et al. A reference map of human lung cell epigenomes. Cell. 2020.'
  }
];

export const sleepNeuroscience = [
  {
    concept: 'Sleep Architecture & Circadian Regulation',
    hebrew: 'ארכיטקטורת שינה וויסות מחזורי',
    detail: 'Sleep consists of NREM (stages N1-N3, with slow-wave sleep / SWS in N3) and REM. The two-process model: Process S (homeostatic sleep pressure, adenosine-mediated) and Process C (circadian, SCN-driven). Ultradian cycles of ~90 minutes governed by flip-flop switches between wake-promoting and sleep-promoting populations.',
    mechanism: 'VLH orexin/hypocretin neurons stabilize wakefulness; their loss causes narcolepsy. VLPO GABA/galanin neurons promote sleep. SWS features delta (0.5-4 Hz) and slow (<1 Hz) oscillations generated by synchronized UP/DOWN states in thalamocortical loops. REM: PGO waves, muscle atonia via pontine-subcoeruleus inhibition of spinal motor neurons. Memory consolidation: systems consolidation theory (hippocampal-neocortical dialogue during SWS).',
    clinical: 'Sleep deprivation: impaired glymphatic clearance (2-fold reduction), β-amyloid accumulation. Insomnia: hyperarousal model involving elevated cortisol and CRH. Sleep apnea: intermittent hypoxia causes oxidative stress and tau phosphorylation.',
    research: 'Rasch B, Born J. About sleep's role in memory. Physiol Rev. 2013. Xie L, et al. Sleep drives metabolite clearance from the adult brain. Science. 2013.'
  },
  {
    concept: 'Glymphatic System',
    hebrew: 'מערכת הגלימפה',
    detail: 'A macroscopic waste clearance system utilizing perivascular channels formed by astroglial endfeet to facilitate CSF-ISF exchange. Most active during sleep, driven by arterial pulsation and sleep-state-dependent expansion of extracellular space (increases by ~60% in natural sleep).',
    mechanism: 'Aquaporin-4 (AQP4) channels on astrocytic endfeet are essential for glymphatic influx. CSF enters along penetrating arterioles, mixes with ISF, and exits along veins carrying metabolic waste (β-amyloid, tau, lactate). Noradrenergic tone suppresses glymphatic function during wakefulness.',
    clinical: 'Alzheimer's: reduced glymphatic clearance contributes to amyloid accumulation. AQP4 polymorphisms modulate AD risk. Traumatic brain injury: acute glymphatic impairment predicts chronic neurodegeneration. Sleep disruption in aging exacerbates waste accumulation.',
    research: 'Iliff JJ, et al. A paravascular pathway facilitates CSF flow through the brain. Sci Transl Med. 2012. Mestre H, et al. Cerebrospinal fluid influx. Nat Commun. 2018.'
  }
];

export const painNeuroscience = [
  {
    concept: 'Nociception & Pain Processing Pathways',
    hebrew: 'נוקיצפציה ומסלולי עיבוד כאב',
    detail: 'Nociceptors are free nerve endings (Aδ myelinated and C unmyelinated fibers) expressing TRPV1 (heat/capsaicin), TRPM8 (cold/menthol), TRPA1 (mechanical/chemical), and ASIC (acid). Dorsal horn laminae I-II (substantia gelatinosa) process incoming signals.',
    mechanism: 'Gate control theory (Melzack & Wall): inhibitory interneurons in dorsal horn modulate transmission. Ascending pathways: spinothalamic (sensory-discriminative), spinoreticular (affective/motivational), spinoparabrachial (emotional salience). Descending modulation: PAG → RVM → dorsal horn (opioid-mediated inhibition via μ-receptors). Chronic pain: central sensitization (wind-up, LTP in lamina I neurons), microglial activation in dorsal horn, and cortical reorganization.',
    clinical: 'Neuropathic pain: ectopic firing from demyelinated axons; Nav1.7/Nav1.8 channelopathies (erythromelalgia, paroxysmal extreme pain disorder). Fibromyalgia: altered descending inhibition and amplified sensory processing.',
    research: 'Basbaum AI, et al. Cellular and molecular mechanisms of pain. Cell. 2009. Woolf CJ. Central sensitization. Pain. 2011.'
  },
  {
    concept: 'Placebo & Nocebo Neurobiology',
    hebrew: 'ביולוגיה של פלצבו ונוצבו',
    detail: 'Placebo analgesia is not merely psychological: it engages endogenous opioid and cannabinoid systems, prefrontal top-down modulation of pain processing, and dopaminergic reward circuits. Nocebo hyperalgesia involves cholecystokinin (CCK) and anxiety-mediated amplification.',
    mechanism: 'Prefrontal cortex (dlPFC, OFC) activates periaqueductal gray (PAG) → RVM → dorsal horn opioid release. Expectation-driven dopamine release in nucleus accumbens predicts placebo magnitude. Conditioning strengthens placebo responses via amygdala-hippocampus interaction. Genetic factors: COMT Val158Met and OPRM1 A118G polymorphisms modulate placebo responsiveness.',
    clinical: 'Placebo response rates in clinical pain trials have increased over decades (likely due to enhanced patient expectation and trial design). Understanding placebo mechanisms is essential for developing novel analgesics that target endogenous modulatory circuits.',
    research: 'Benedetti F. Placebo Effects. Oxford University Press, 2014. Wager TD, et al. Placebo-induced changes in fMRI. J Neurosci. 2004.'
  }
];

export const consciousnessNeuroscience = [
  {
    concept: 'Integrated Information Theory (IIT)',
    hebrew: 'תיאורית המידע המשולב',
    detail: 'IIT (Tononi) defines consciousness as integrated information (Φ, phi) — the amount of irreducible cause-effect power a system has upon itself. A system is conscious to the extent it generates a maximally irreducible conceptual structure.',
    mechanism: 'Φ measures the degree to which a system's parts interact to produce information that is more than the sum of its parts. Complexes (local maxima of Φ) correspond to conscious entities. The theory makes testable predictions: loss of consciousness (anesthesia, sleep, vegetative state) should reduce Φ; feed-forward networks have Φ ≈ 0 regardless of complexity. Recent extensions (IIT 3.0/4.0) incorporate causal structure over time.',
    clinical: 'Disorders of consciousness (DoC): vegetative state (VS/UWS) vs minimally conscious state (MCS). TMS-EEG perturbational complexity index (PCI) correlates with clinical consciousness level. Anesthetic agents (propofol, ketamine, dexmedetomidine) produce distinct signatures of Φ reduction.',
    research: 'Tononi G. Consciousness as integrated information. Biol Bull. 2008. Casali AG, et al. A theoretically based index of consciousness. Sci Transl Med. 2013.'
  },
  {
    concept: 'Global Neuronal Workspace Theory (GNWT)',
    hebrew: 'תיאורית מרחב העצבים הגלובלי',
    detail: 'GNWT (Dehaene, Changeux, Naccache) posits that conscious access occurs when information is broadcast globally across a network of interconnected areas (prefrontal, parietal, cingulate, temporal) via long-range excitatory neurons. Unconscious processing remains modular and local.',
    mechanism: 'Ignition: a sudden, late (>200-300ms), and synchronized burst of activity in frontoparietal network when a stimulus crosses the threshold for conscious access. Subliminal stimuli activate sensory areas but fail to ignite global workspace. All-or-none dynamics distinguish conscious from preconscious processing. Experimental markers: P3b event-related potential, late (>300ms) frontoparietal fMRI activation, and long-distance phase synchronization in gamma/beta bands.',
    clinical: 'Coma/vegetative patients: preserved local sensory processing but absent global ignition. fMRI-based mental imagery paradigms (imagine playing tennis / navigating your home) detect covert consciousness in behaviorally unresponsive patients.',
    research: 'Dehaene S, et al. Conscious, preconscious, and subliminal processing. Neuron. 2006. Dehaene S, Changeux JP. Experimental and theoretical approaches to conscious processing. Neuron. 2011.'
  }
];

export const neurodevelopmentalDisorders = [
  {
    concept: 'Autism Spectrum Disorder (ASD) — Neurobiological Mechanisms',
    hebrew: 'הפרעת הספקטרום האוטיסטי — מנגנונים נוירוביולוגיים',
    detail: 'ASD is characterized by altered early brain development: accelerated head growth in infancy, overgrowth of frontal and temporal cortices, increased local connectivity with reduced long-range connectivity, and altered excitation/inhibition (E/I) balance favoring excitation.',
    mechanism: 'Synaptic pathology: mutations in SHANK3, NLGN3, NRXN1 disrupt synaptic scaffolding and cell adhesion. mTOR hyperactivation in TSC, PTEN mutations. Critical period abnormalities: delayed closure in auditory cortex, premature closure in visual cortex. Microglial dysregulation: altered synaptic pruning, neuroinflammation. Oxytocin/vasopressin signaling abnormalities affect social salience processing.',
    clinical: 'No pharmacological cure; early behavioral intervention (ABA, ESDM) improves outcomes. Targeted treatments: oxytocin nasal spray (modest social improvement), mTOR inhibitors (everolimus for TSC-associated ASD), bumetanide (NKCC1 chloride importer inhibitor) for GABAergic E/I rebalancing.',
    research: 'Geschwind DH. Genetics of autism. Cell. 2011. Rubenstein JLR, Merzenich MM. Model of autism. Genes Brain Behav. 2003.'
  },
  {
    concept: 'ADHD — Dopaminergic Dysfunction & Executive Networks',
    hebrew: 'הפרעת קשב וריכוז — תפקוד לקוי דופמינרגי ורשתות ביצועיות',
    detail: 'ADHD involves dysregulation of frontostriatal dopamine circuits and locus coeruleus norepinephrine systems. Delayed cortical maturation (peak thickness ~3 years later than controls) particularly in prefrontal regions. Default mode network fails to suppress during tasks ("task-negative" network intrusion).',
    mechanism: 'Dopamine transporter (DAT) overexpression in striatum leads to excessive dopamine clearance. D2/D3 receptor hypofunction reduces reward sensitivity and reinforcement learning. Mesocortical pathway (VTA → PFC) dysfunction impairs working memory and inhibitory control. Atomoxetine (NET inhibitor) and methylphenidate (DAT blocker) normalize catecholamine availability.',
    clinical: 'Stimulants (methylphenidate, amphetamines) first-line treatment, effective in ~70%. Non-stimulants (atomoxetine, guanfacine, clonidine) for non-responders or comorbid tics. Neurofeedback targeting theta/beta ratio shows modest efficacy.',
    research: 'Castellanos FX, et al. Developmental trajectories of brain volume abnormalities in ADHD. Arch Gen Psychiatry. 2002. Sonuga-Barke EJS. Dual pathway model of ADHD. Psychol Bull. 2003.'
  }
];

export const neuroaesthetics = [
  {
    concept: 'Neural Basis of Aesthetic Experience',
    hebrew: 'הבסיס העצבי של חוויה אסתטית',
    detail: 'Aesthetic appreciation involves a distributed network: visual association areas (LOC, fusiform gyrus) for form processing; mesolimbic reward system (NAc, VTA, OFC) for hedonic valuation; and DMN for self-referential meaning-making. The "aesthetic triad" (Chatterjee): sensory-motor, emotion-valuation, and meaning-knowledge systems.',
    mechanism: 'Peak aesthetic experience correlates with increased DMN connectivity and reduced DAN engagement — "being moved" state. Fluency theory: moderate processing ease produces maximal pleasure (Wundt curve). Neuroimaging of art viewing reveals activation in anterior insula (aesthetic emotion), subcallosal cingulate (reward), and parahippocampal gyrus (context/memory).',
    clinical: 'Frontotemporal dementia: selective preservation of musical appreciation despite semantic impairment. Parkinson's: altered aesthetic judgment correlates with dopaminergic state. Stroke (right hemisphere): acquired deficits in aesthetic judgment.',
    research: 'Chatterjee A, Vartanian O. Neuroaesthetics. Trends Cogn Sci. 2014. Ishizu T, Zeki S. Toward a brain-based theory of beauty. PLoS One. 2011.'
  }
];

export const neurovascularUnit = [
  {
    concept: 'Neurovascular Unit & Neurovascular Coupling',
    hebrew: 'יחידה עורקית-עצבית וקישור עורקי-עצבי',
    detail: 'The neurovascular unit (NVU) comprises neurons, astrocytes, pericytes, endothelial cells, smooth muscle cells, and basement membrane. Neurovascular coupling — the mechanism linking neural activity to local blood flow — underlies the BOLD fMRI signal.',
    mechanism: 'Glutamate release → astrocytic Ca²⁺ waves → arachidonic acid metabolites (epoxyeicosatrienoic acids, EETs) and potassium (K⁺) siphoning → smooth muscle relaxation → vasodilation. NO from endothelial NOS and neuronal NOS contributes. Pericytes regulate capillary diameter and can contract, directing blood flow. Dysfunction: hemodynamic response becomes decoupled from neural activity in aging and pathology.',
    clinical: 'Stroke: NVU breakdown leads to edema, hemorrhagic transformation. Vascular dementia: chronic hypoperfusion causes white matter lesions and cognitive decline. Amyloid angiopathy: Aβ deposition in vessel walls disrupts NVU function. COVID-19: endothelial dysfunction and microvascular injury contribute to neurological symptoms.',
    research: 'Iadecola C. The neurovascular unit. Nat Neurosci. 2017. Attwell D, et al. Glial and neuronal control of brain blood flow. Nature. 2010.'
  }
];

export const channelopathies = [
  {
    concept: 'Neuronal Channelopathies',
    hebrew: 'תעלוניות נוירונליות',
    detail: 'Genetic disorders of voltage-gated and ligand-gated ion channels affecting CNS and PNS. Epilepsy: SCN1A (Nav1.1, Dravet syndrome), SCN2A (Nav1.2, early infantile epileptic encephalopathy), KCNQ2/KCNQ3 (Kv7.2/7.3, benign familial neonatal seizures), CACNA1A (Cav2.1, episodic ataxia type 2).',
    mechanism: 'Loss-of-function in inhibitory channels (SCN1A in PV+ interneurons) causes network hyperexcitability. Gain-of-function in excitatory channels lowers action potential threshold. KCNT1 (Slack potassium channel) mutations cause severe epilepsy with psychiatric features. GABA-A receptor subunit mutations (GABRA1, GABRB3) alter inhibitory neurotransmission.',
    clinical: 'Precision medicine: sodium channel blockers (phenytoin, carbamazepine) paradoxically worsen SCN1A-related Dravet syndrome (by further suppressing inhibitory interneurons). Treatment requires stiripentol (enhances GABA-A) and valproate. Gene therapy (ASOs) targeting SCN1A haploinsufficiency is in clinical trials.',
    research: 'Catterall WA. Voltage-gated sodium channels at 60. J Physiol. 2012. Meisler MH, et al. Sodium channelopathies in neurodevelopmental disorders. Nat Rev Neurosci. 2021.'
  }
];



export const computationalNeuroscience = [
  {
    concept: 'Neural Coding & Information Theory',
    hebrew: 'קידוד עצבי ותורת המידע',
    detail: 'Neural coding studies how information is represented in neural activity. Rate coding: firing frequency encodes stimulus intensity. Temporal coding: precise spike timing carries additional information (sub-millisecond precision in auditory processing). Population coding: distributed across neuron ensembles.',
    mechanism: 'Mutual information I(S;R) = H(S) - H(S|R) quantifies how much stimulus entropy S is reduced by observing response R. The brain achieves ~1-3 bits/spike information transmission. Sparse coding: only a small fraction of neurons fire for any given stimulus, maximizing memory capacity via pattern separation.',
    clinical: 'Decoding algorithms for brain-computer interfaces: Kalman filters, Gaussian process factor analysis, and recurrent neural networks predict intended movements from motor cortex recordings. Deep brain decoding achieves 90%+ accuracy for arm reaching trajectories.',
    research: 'Rieke F, et al. Spikes: Exploring the Neural Code. MIT Press, 1997. Quiroga RQ, et al. Invariant visual representation by single neurons. Nature. 2005.'
  },
  {
    concept: 'Neural Network Models & Deep Learning Analogies',
    hebrew: 'מודלי רשתות עצביות ואנלוגיות ללמידה עמוקה',
    detail: 'Artificial neural networks were originally inspired by biological neurons but have diverged. However, recent convergence: deep networks trained on visual tasks develop representations strikingly similar to ventral stream hierarchy (V1 → V2 → V4 → IT).',
    mechanism: 'Predictive coding frameworks model cortex as a hierarchical Bayesian inference machine, where each level predicts input from below and passes forward only prediction errors. This explains feedforward/feedback connectivity, hallucinations (increased prior precision), and attention (modulating prediction error precision).',
    clinical: 'Computational psychiatry: aberrant precision in predictive coding models hallucinations and delusions in schizophrenia. Reinforcement learning models explain dopaminergic dysfunction in addiction and Parkinson's.',
    research: 'Rao RP, Ballard DH. Predictive coding in the visual cortex. Nat Neurosci. 1999. Yamins DLK, et al. Performance-optimized hierarchical models predict neural responses. PNAS. 2014.'
  }
];

export const brainComputerInterfaces = [
  {
    concept: 'Invasive BCIs: Utah Arrays & Neuropixels',
    hebrew: 'ממשקי מוח-מחשב פולשניים',
    detail: 'The Utah array (Blackrock Neurotech) contains 96 electrodes in a 4x4mm grid, recording single-unit and multi-unit activity from cortical layer 5. Neuropixels 2.0 probes contain 5,000+ sites along a 10mm shank, enabling simultaneous recording from thousands of neurons across brain regions.',
    mechanism: 'Action potential detection via threshold crossing (~4-5x noise RMS) followed by spike sorting (template matching, Kilosort algorithm). Local field potentials (LFPs) reflect synchronized dendritic processing. Closed-loop stimulation: detection of seizure onset followed by targeted electrical pulses.',
    clinical: 'BrainGate trial (Donoghue): tetraplegic participants control cursors and robotic arms via motor cortex recordings. Speech BCIs (Edward Chang, UCSF): decoding phonemes and words from ventral premotor cortex at 60+ words/minute. Visual prosthetics: cortical implants bypassing retina (Second Sight Orion).',
    research: 'Hochberg LR, et al. Reach and grasp by people with tetraplegia. Nature. 2012. Willett FR, et al. A high-performance speech neuroprosthesis. Nature. 2023.'
  },
  {
    concept: 'Non-invasive BCIs: EEG, MEG, fNIRS',
    hebrew: 'ממשקי מוח-מחשב לא פולשניים',
    detail: 'EEG-based BCIs use event-related potentials (P300 speller, SSVEP), motor imagery (mu/beta rhythm modulation), or steady-state visual evoked potentials. Spatial resolution limited by volume conduction (~2-3cm at cortex). MEG offers superior temporal resolution but requires magnetically shielded room.',
    mechanism: 'P300 speller: flashing rows/columns of characters; the target elicits a P300 ERP 300ms post-stimulus, decoded by linear discriminant analysis. Motor imagery: left vs right hand imagination modulates contralateral sensorimotor rhythms (8-13 Hz mu, 18-26 Hz beta). Common Spatial Patterns (CSP) algorithm optimizes spatial filters for classification.',
    clinical: 'Stroke rehabilitation: BCI-controlled FES (functional electrical stimulation) of paralyzed limbs, promoting Hebbian plasticity. ADHD: neurofeedback training of theta/beta ratio. ALS patients communicate via P300 spellers when speech is lost.',
    research: 'Wolpaw JR, et al. Brain-computer interfaces for communication and control. Clin Neurophysiol. 2002. Shih JJ, et al. Brain-computer interfaces in medicine. Mayo Clin Proc. 2012.'
  }
];

export const neurodegenerationMechanisms = [
  {
    concept: 'Protein Misfolding & Proteostasis in Neurodegeneration',
    hebrew: 'קיפול חלבונים לקוי ופרוטאוסטזה בניוון עצבי',
    detail: 'Neurodegenerative diseases share a common theme: accumulation of misfolded proteins. Alzheimer's: Aβ plaques (extracellular) and tau neurofibrillary tangles (intracellular). Parkinson's: α-synuclein Lewy bodies. ALS: TDP-43 and SOD1 aggregates. Huntington's: mutant huntingtin with expanded polyglutamine (polyQ) repeats.',
    mechanism: 'Proteostasis network: molecular chaperones (HSP70, HSP90) assist folding; ubiquitin-proteasome system (UPS) and autophagy-lysosome pathway (ALP) degrade misfolded proteins. ER stress triggers unfolded protein response (UPR). When overwhelmed, protein aggregates seed prion-like propagation via template-directed misfolding — transfer between cells via exosomes.',
    clinical: 'Therapeutic strategies: chaperone activators (arimoclomol for ALS), proteasome enhancers, autophagy inducers (rapamycin analogs), anti-amyloid antibodies (aducanumab, lecanemab, donanemab). Lecanemab (Clarity-AD trial) showed 27% slowing of cognitive decline in early Alzheimer's.',
    research: 'Soto C, Pritzkow S. Protein misfolding, aggregation, and conformational strains. Nat Rev Neurosci. 2018. van Dyck CH, et al. Lecanemab in early Alzheimer's disease. N Engl J Med. 2023.'
  },
  {
    concept: 'Mitochondrial Dysfunction in Neurodegeneration',
    hebrew: 'תפקוד לקוי של המיטוכונדריה בניוון עצבי',
    detail: 'Neurons are highly energy-dependent (2% of body weight, 20% of energy use) and rely almost exclusively on aerobic metabolism. Mitochondrial dysfunction is a central feature of Parkinson's (complex I inhibition), Alzheimer's (impaired oxidative phosphorylation), and ALS (SOD1 mutants aggregate in mitochondria).',
    mechanism: 'Mitochondrial quality control: biogenesis (PGC-1α/NRF-1 pathway), dynamics (fusion via MFN1/2 and OPA1; fission via DRP1), and mitophagy (PINK1/Parkin pathway). PINK1 accumulates on damaged mitochondria, phosphorylates ubiquitin, recruiting Parkin E3 ligase to label outer membrane proteins for autophagic degradation.',
    clinical: 'Parkin mutations cause early-onset familial Parkinson's (autosomal recessive, <40 years). PINK1 mutations similarly. Mitochondrial replacement therapy (cytoplasmic transfer) explored. NAD+ precursors (NMN, NR) and mitochondrial-targeted antioxidants (MitoQ, SkQ1) in clinical trials.',
    research: 'Pickrell AM, Youle RJ. The roles of PINK1, parkin, and mitochondrial fidelity. Neuron. 2015. Schapira AHV, et al. Mitochondrial dysfunction in neurodegeneration. Brain. 2018.'
  }
];

export const advancedNeuroimaging = [
  {
    concept: 'Multimodal Neuroimaging Integration',
    hebrew: 'שילוב דימוי מוחי רב-מודאלי',
    detail: 'Combining MRI (anatomy), fMRI (function), DTI (connectivity), PET (metabolism/receptors), EEG/MEG (electrophysiology), and NIRS (hemodynamics) provides complementary information. Multimodal fusion overcomes limitations of single modalities.',
    mechanism: 'EEG-fMRI fusion: EEG provides temporal precision, fMRI provides spatial resolution. Dynamic causal modeling (DCM) infers effective connectivity from fMRI time series. PET tracers: [18F]FDG (glucose metabolism), [18F]DOPA (dopamine synthesis), [11C]PIB/[18F]florbetapir (amyloid), [18F]AV-1451 (tau), [11C]raclopride (D2 receptors).',
    clinical: 'Alzheimer's diagnosis: amyloid PET (visual) + tau PET (topographic staging: Braak I-VI) + FDG-PET (hypometabolism pattern) + structural MRI (atrophy). Parkinson's: DOPA-PET shows putaminal dopaminergic deficit; distinguishes from essential tremor and drug-induced parkinsonism.',
    research: 'Catana C. Towards motion-corrected PET/MR imaging. PET Clin. 2015. Sander CY, et al. Advances in PET/MRI. J Magn Reson Imaging. 2021.'
  },
  {
    concept: 'Ultrahigh-Field MRI (7T & 9.4T)',
    hebrew: 'MRI בשדות על-גבוהים (7T ו-9.4T)',
    detail: '7T MRI provides 2-3x higher SNR than 3T, enabling sub-millimeter resolution. Visible: hippocampal subfields (CA1-4, DG), cortical layers, small vessel disease, and iron deposition. 9.4T research scanners achieve ~0.3mm resolution.',
    mechanism: 'Higher field strength increases magnetization (proportional to B₀) but also RF inhomogeneity and specific absorption rate (SAR). Parallel transmission (pTx) coils mitigate B₁ field distortions. Susceptibility-weighted imaging (SWI) at 7T exquisitely sensitive to venous structures and microhemorrhages. Quantitative susceptibility mapping (QSM) measures tissue iron content.',
    clinical: 'Multiple sclerosis: 7T detects cortical lesions invisible at 3T. Epilepsy: visualization of hippocampal sclerosis and subtle malformations of cortical development. Parkinson's: substantia nigra hyperintensity on neuromelanin-sensitive imaging correlates with dopaminergic cell loss.',
    research: 'Uğurbil K. Imaging at ultrahigh magnetic fields. IEEE Trans Nucl Sci. 2014. Trattnig S, et al. 7T clinical MRI. Eur Radiol. 2021.'
  }
];

export const synapticPlasticityDeep = [
  {
    concept: 'Spike-Timing-Dependent Plasticity (STDP)',
    hebrew: 'פלסטיות תלוית תזמון פוטנציאלי פעולה (STDP)',
    detail: 'STDP: synaptic strength depends on precise timing of pre- and postsynaptic spikes. LTP when presynaptic spike precedes postsynaptic by 0-20ms; LTD when reversed. Discovered in hippocampal and cortical slices.',
    mechanism: 'Hebbian coincidence detection via NMDA receptors: postsynaptic depolarization relieves Mg²⁺ block, allowing Ca²⁺ influx. Ca²⁺ concentration determines direction: brief high Ca²⁺ (strong depolarization + presynaptic glutamate) → CaMKII activation → AMPA receptor phosphorylation and insertion (LTP). Moderate/sustained Ca²⁺ → calcineurin → AMPA receptor endocytosis (LTD). Triplet STDP extends to triplets of spikes.',
    clinical: 'STDP disrupted in Fragile X syndrome (exaggerated LTD due to mGluR5 hypersensitivity). Therapeutic time window: transcranial magnetic stimulation protocols that exploit STDP windows to potentiate or depress specific circuits.',
    research: 'Bi GQ, Poo MM. Synaptic modifications in cultured hippocampal neurons. J Neurosci. 1998. Feldman DE. The spike-timing dependence of plasticity. Neuron. 2012.'
  },
  {
    concept: 'Metaplasticity & Synaptic Tagging',
    hebrew: 'מטה-פלסטיות ותיוג סינפטי',
    detail: 'Metaplasticity: the plasticity of synaptic plasticity itself — the threshold for LTP/LTD shifts based on prior activity. BCM theory (Bienenstock-Cooper-Munro): modification threshold slides as a function of postsynaptic activity history. Low activity → easier LTP; high activity → easier LTD (homeostasis).',
    mechanism: 'Synaptic tagging and capture (STC): weak tetanization sets a "synaptic tag" (local protein synthesis, PKA activation) lasting ~1 hour. Strong tetanization at separate inputs triggers global protein synthesis (BDNF, Arc, CaMKII). These plasticity-related proteins (PRPs) can be captured by tagged synapses, enabling late-phase LTP (protein synthesis-dependent, >24 hours).',
    clinical: 'Memory enhancement: pharmacological interventions that lower the BCM threshold (e.g., ampakines that slow AMPA receptor deactivation) or enhance PRP synthesis. Sleep deprivation impairs STC, explaining memory deficits.',
    research: 'Abraham WC. Metaplasticity: tuning synapses and networks. Nat Rev Neurosci. 2008. Frey U, Morris RGM. Synaptic tagging. Nat Rev Neurosci. 1998.'
  }
];

export const neuralOscillations = [
  {
    concept: 'Cross-Frequency Coupling & Neural Communication',
    hebrew: 'צימוד תדרים חוצה ותקשורת עצבית',
    detail: 'Cross-frequency coupling (CFC) refers to statistical dependencies between rhythms of different frequencies. Phase-amplitude coupling (PAC): phase of slow oscillation (theta, 4-8 Hz) modulates amplitude of fast oscillation (gamma, 30-80 Hz). This mechanism may multiplex information in neural networks.',
    mechanism: 'Theta-gamma PAC in hippocampus: each theta cycle (150ms) contains ~7 gamma cycles, potentially allowing multiplexing of multiple items in working memory. Theta phase precession: hippocampal place cells fire at progressively earlier theta phases as the animal traverses the place field, compressing temporal sequences into spike trains. Communication-through-coherence (CTC): oscillatory phase alignment between regions modulates effective connectivity.',
    clinical: 'Schizophrenia: impaired theta-gamma PAC in prefrontal-hippocampal circuits correlates with working memory deficits. Alzheimer's: loss of cross-frequency coupling precedes cognitive decline. Epilepsy: pathological high-frequency oscillations (HFOs, 80-500 Hz) mark seizure onset zones.',
    research: 'Canolty RT, Knight RT. The functional role of cross-frequency coupling. Trends Cogn Sci. 2010. Lisman J, Jensen O. The theta-gamma neural code. Neuron. 2013.'
  }
];

export const cognitiveReserve = [
  {
    concept: 'Cognitive Reserve & Brain Maintenance',
    hebrew: 'עתודה קוגניטיבית ותחזוקת המוח',
    detail: 'Cognitive reserve (Stern): the brain's resilience to pathology, enabling some individuals with substantial Alzheimer's pathology to remain asymptomatic. Brain maintenance (Nyberg): the absence of pathology accumulation in the first place. Both determine trajectories of cognitive aging.',
    mechanism: 'Reserve proxies: education, occupational complexity, bilingualism, cognitive engagement, physical fitness. Neural mechanisms: greater synaptic density, more efficient network routing (alternative pathways), enhanced compensatory recruitment (overactivation in prefrontal regions). Genetic: APOE ε4 reduces reserve; BDNF Val66Met modulates activity-dependent secretion.',
    clinical: 'Interventions: cognitive training (ACTIVE trial: 10-year follow-up showed 29% lower dementia incidence), physical exercise (aerobic increases hippocampal volume), social engagement, Mediterranean diet. Personalized risk: polygenic risk scores + lifestyle factors.',
    research: 'Stern Y. Cognitive reserve in ageing and Alzheimer's disease. Lancet Neurol. 2012. Livingston G, et al. Dementia prevention, intervention, and care. Lancet. 2020.'
  }
];

export const neuropharmacology = [
  {
    concept: 'Psychedelic Neuropharmacology: 5-HT₂A Receptor Mechanisms',
    hebrew: 'נוירופרמקולוגיה פסיכדלית: מנגנוני קולטן 5-HT₂A',
    detail: 'Classic psychedelics (LSD, psilocybin, DMT, mescaline) are 5-HT₂A receptor agonists. Recent clinical trials show rapid, sustained antidepressant effects of psilocybin (single dose effective for weeks). Unlike SSRIs (weeks), psychedelics produce rapid plasticity changes.',
    mechanism: '5-HT₂A receptors are highly expressed on layer 5 pyramidal neuron apical dendrites. Agonism increases excitability and dendritic calcium spikes, promoting network destabilization and neuroplasticity. Psychedelics increase brain entropy (decreased DMN connectivity, increased global integration). Structural changes: increased dendritic spine density in frontal cortex (rodents, 24h post-psilocybin).',
    clinical: 'FDA Breakthrough Therapy designation for psilocybin in treatment-resistant depression (TRD) and major depressive disorder (MDD). Phase 3 trials ongoing. MDMA-assisted therapy for PTSD (MAPS, now Lykos): 67% of participants no longer met PTSD criteria. Ketamine (NMDA antagonist, not classic psychedelic): rapid antidepressant via mTORC1 and synaptogenesis.',
    research: 'Carhart-Harris RL, Nutt DJ. Serotonin and brain function. J Psychopharmacol. 2010. Ly C, et al. Psychedelics promote structural and functional neural plasticity. Cell Rep. 2018.'
  },
  {
    concept: 'Neuromodulation: rTMS, tDCS, tACS, DBS',
    hebrew: 'נוירו-מודולציה: rTMS, tDCS, tACS, DBS',
    detail: 'Non-invasive neuromodulation: repetitive transcranial magnetic stimulation (rTMS) uses magnetic pulses to induce electrical currents in cortex. Theta-burst stimulation (TBS): intermittent TBS (iTBS) potentiates; continuous TBS (cTBS) depresses. FDA-approved for treatment-resistant depression (10 Hz to left DLPFC).',
    mechanism: 'tDCS (transcranial direct current stimulation): subthreshold modulation of resting membrane potential — anodal excitation, cathodal inhibition. tACS (alternating current): entrains endogenous oscillations at target frequency. DBS (deep brain stimulation): high-frequency stimulation (>100 Hz) of STN or GPi in Parkinson's; subcallosal cingulate for TRD. Mechanism: local inhibition, axonal activation, network-level reset.',
    clinical: 'rTMS: depression (left DLPFC), OCD (dmPFC), smoking cessation (insula). tDCS: working memory enhancement, motor learning, chronic pain. DBS: Parkinson's (STN/GPi), essential tremor (Vim), dystonia, epilepsy (anterior thalamic nucleus), TRD (SCC), Tourette's. Closed-loop adaptive DBS (aDBS) senses local field potentials and adjusts stimulation in real time.',
    research: 'Lisanby SH, et al. Daily left prefrontal rTMS for depression. Neuropsychopharmacology. 2009. Little S, et al. Adaptive deep brain stimulation. Brain. 2013.'
  }
];

export const stemCellNeuroscience = [
  {
    concept: 'Neural Stem Cells & Regenerative Approaches',
    hebrew: 'תאי גזע עצביים וגישות התחדשותיות',
    detail: 'Neural stem cells (NSCs) persist in adult subventricular zone (SVZ, lining lateral ventricles) and hippocampal dentate gyrus subgranular zone (SGZ). These generate new neurons (neurogenesis) throughout life, though rates decline with age.',
    mechanism: 'NSC niche regulation: astrocytes provide Wnt, Shh, and BMP signals; endothelial cells supply VEGF; microglia modulate via cytokines. Asymmetric division produces one stem cell and one neuroblast. Neuroblasts migrate (rostral migratory stream to olfactory bulb in rodents) and differentiate. iPSC-derived neural cells enable patient-specific disease modeling.',
    clinical: 'Stroke: intracerebral transplantation of NSCs improves recovery in preclinical models. Parkinson's: fetal mesencephalic transplantation showed variable results (some patients developed graft-induced dyskinesias). iPSC-derived dopaminergic neurons in clinical trials (Takahashi, Kyoto University). Spinal cord injury: olfactory ensheathing cell transplantation (limited evidence).',
    research: 'Gage FH, Temple S. Neural stem cells. Annu Rev Neurosci. 2013. Doi D, et al. Preclinical modeling and iPSC therapy for Parkinson's disease. npj Parkinsons Dis. 2020.'
  }
];

export const prionDiseases = [
  {
    concept: 'Prion Diseases & Protein Templating',
    hebrew: 'מחלות פריון ותבנית חלבונים',
    detail: 'Prion diseases (Creutzfeldt-Jakob disease, variant CJD, Gerstmann-Sträussler-Scheinker, fatal familial insomnia, kuru) are caused by conformational conversion of PrP^C (cellular prion protein) into PrP^Sc (scrapie isoform), an infectious, protease-resistant β-sheet-rich aggregate.',
    mechanism: 'PrP^Sc seeds conversion of native PrP^C via template-directed refolding. Propagation follows first-order kinetics with strain-specific conformations (analogous to viral quasispecies). Neurotoxicity: PrP^Sc accumulation, but actual toxicity may involve membrane-anchored PrP intermediates or loss of PrP^C neuroprotective functions (Cu²⁺ transport, antioxidant defense). Sporadic CJD: somatic mutation or stochastic PrP misfolding.',
    clinical: 'Rapidly progressive dementia, myoclonus, ataxia, characteristic EEG (periodic sharp wave complexes), MRI cortical ribboning and basal ganglia hyperintensity. vCJD: younger onset, psychiatric prodrome, "pulvinar sign" on MRI. No cure; mortality ~100% within 1 year. RT-QuIC (real-time quaking-induced conversion): CSF/blood diagnostic assay with >95% sensitivity/specificity.',
    research: 'Prusiner SB. Prions. PNAS. 1998. Ironside JW. Variant CJD. Brain Pathol. 2010.'
  }
];

export const neuroOncologyAdvanced = [
  {
    concept: 'Glioblastoma Multiforme (GBM): Molecular Subtypes',
    hebrew: 'גליאובלסטומה מולטיפורמה: תת-סוגים מולקולריים',
    detail: 'GBM is the most common and aggressive primary brain tumor (median survival 15 months). WHO grade IV. Molecular subtypes: proneural (PDGFRA, IDH1 mutant — better prognosis), neural, classical (EGFR amplification, CDKN2A loss), mesenchymal (NF1 loss). IDH-wildtype (primary GBM, 90%) vs IDH-mutant (secondary, 10%, from lower-grade glioma).',
    mechanism: 'Hallmarks: angiogenesis (VEGF), invasion (MMPs, integrins), evasion of apoptosis (p53 mutation), limitless replication (telomerase), genomic instability. Glioma stem cells (GSCs) drive recurrence and radioresistance. Tumor-treating fields (TTF, Optune): alternating electric fields (200 kHz) disrupt mitotic spindle formation, extending survival by ~5 months.',
    clinical: 'Standard: maximal safe resection + temozolomide chemoradiation + adjuvant temozolomide (Stupp protocol, 2005). Bevacizumab (anti-VEGF): reduces edema and progression-free survival but not overall survival. CAR-T therapy targeting EGFRvIII in trials. Personalized vaccines (DCVax-L): autologous dendritic cells pulsed with tumor lysate.',
    research: 'Stupp R, et al. Radiotherapy plus concomitant and adjuvant temozolomide. N Engl J Med. 2005. Verhaak RGW, et al. Integrated genomic analysis of GBM. Cancer Cell. 2010.'
  }
];

export const networkNeuroscience = [
  {
    concept: 'Graph Theory in Brain Network Analysis',
    hebrew: 'תורת הגרפים בניתוח רשתות המוח',
    detail: 'Brain networks modeled as graphs: nodes = brain regions (parcellation); edges = structural (DTI tractography) or functional (fMRI/EEG correlation) connectivity. Key metrics: degree (number of connections), clustering coefficient (local interconnectedness), path length (global integration), modularity (community structure), centrality (hub importance).',
    mechanism: 'Small-world topology: high clustering (like regular lattice) + short path length (like random graph). Achieved by rewire-only 5% of connections (Watts-Strogatz model). Economical brain: minimizes wiring cost (metabolic + spatial) while maximizing information integration. Rich-club organization: high-degree hubs densely interconnected. Nestedness: core-periphery architecture supporting both stability and adaptability.',
    clinical: 'Schizophrenia: reduced global efficiency, lower clustering, disrupted rich-club. Alzheimer's: small-world → random network (loss of hubs in posterior cingulate/precuneus). Epilepsy: seizure generalization correlates with path length reduction. TBI: acute network decoupling followed by slow reorganization.',
    research: 'Bullmore E, Sporns O. Complex brain networks. Nat Rev Neurosci. 2009. Rubinov M, Sporns O. Complex network measures of brain connectivity. NeuroImage. 2010.'
  }
];

export const multisensoryIntegration = [
  {
    concept: 'Multisensory Integration & the Superior Temporal Sulcus',
    hebrew: 'שילוב רב-חושי וחריץ הרקתי העליון',
    detail: 'Multisensory integration combines inputs from different sensory modalities into unified percepts. Superior temporal sulcus (STS) is a key convergence zone for auditory, visual, and somatosensory processing. The McGurk effect demonstrates auditory-visual speech integration: seeing /ga/ while hearing /ba/ produces perception of /da/.',
    mechanism: 'Inverse effectiveness: weakest unisensory responses show greatest multisensory enhancement. Spatial/temporal principle: integration is strongest when stimuli are close in space and time (<100ms). STS neurons receive convergent inputs from auditory cortex (superior temporal gyrus) and visual cortex (V5/MT, fusiform face area). Bayesian causal inference models determine whether stimuli originate from common source.',
    clinical: 'Autism: altered temporal binding window (wider, less precise), contributing to sensory overload and social communication deficits. Dyslexia: impaired audiovisual integration of letter-sound pairs. Spatial neglect: cross-modal extinction — tactile stimulation on contralesional side extinguished by visual stimulus on ipsilesional side.',
    research: 'Stein BE, Stanford TR. Multisensory integration. Annu Rev Neurosci. 2008. Beauchamp MS. See me, hear me, touch me. Neuron. 2005.'
  }
];

export const bloodBrainBarrier = [
  {
    concept: 'Blood-Brain Barrier: Structure, Function, & Drug Delivery',
    hebrew: 'מחסום הדם-מוח: מבנה, תפקוד, ואספקת תרופות',
    detail: 'The BBB is formed by tight junctions between brain endothelial cells (claudin-5, occludin, ZO-1), supported by pericytes, astrocytic endfeet, and basement membrane. It restricts paracellular passage of >98% of small molecules and nearly all large molecules. Transport occurs via specific transporters, receptors, or adsorptive-mediated transcytosis.',
    mechanism: 'Nutrient transporters: GLUT1 (glucose), MCT1 (lactate), LAT1 (large amino acids). Efflux pumps: P-glycoprotein (ABCB1), BCRP (ABCG2), MRPs — actively remove xenobiotics. Receptor-mediated transcytosis: transferrin receptor, LDL receptor, LRP1. Strategies to bypass BBB: focused ultrasound + microbubbles (transiently opens tight junctions), convection-enhanced delivery (CED), nanoparticle carriers, Trojan horse approaches (antibodies against endogenous receptors).',
    clinical: 'Alzheimer's: BBB breakdown precedes cognitive decline; APOE ε4 carriers show accelerated BBB dysfunction. Multiple sclerosis: BBB breakdown is the initiating event (gadolinium enhancement on MRI). Brain tumors: BBB is partially intact in infiltrating margins, limiting chemotherapy. Focused ultrasound BBB opening in clinical trials for Alzheimer's and GBM.',
    research: 'Obermeier B, Daneman R, Ransohoff RM. Development, maintenance and disruption of the blood-brain barrier. Nat Med. 2013. Pardridge WM. The blood-brain barrier. Neurobiol Dis. 2012.'
  }
];

export const neuroethology = [
  {
    concept: 'Comparative Neuroethology: Echolocation & Magnetoreception',
    hebrew: 'נוירואתולוגיה השוואתית: הדהוד וחישוף מגנטי',
    detail: 'Bats and toothed whales evolved sophisticated biosonar systems. Echolocating bats (Microchiroptera) emit ultrasonic clicks (20-200 kHz) and process echoes with microsecond precision to determine object distance, size, shape, and texture. The inferior colliculus contains delay-tuned neurons that encode target distance.',
    mechanism: 'Cochlear nucleus → superior olivary complex (binaural processing) → inferior colliculus (spectral/temporal integration) → auditory cortex. Doppler-shift compensation: horseshoe bats adjust call frequency to maintain echo within optimal frequency range. Magnetoreception: birds and sea turtles detect Earth's magnetic field via cryptochrome-containing photoreceptors in retina (radical pair mechanism) and magnetite-containing cells in beak/nasal cavity.',
    clinical: 'Understanding extreme sensory specialization informs cochlear implant design and sensory substitution devices. Magnetoreception research may inspire novel biosensors. Comparative approaches to neural plasticity: songbirds (zebra finch) as models for vocal learning and critical periods.',
    research: 'Moss CF, Surlykke A. Probing the natural scene by echolocation in bats. Front Behav Neurosci. 2010. Mouritsen H. Model for neural signaling of magnetoreception. PNAS. 2012.'
  }
];



export const neuroethicsPhilosophy = [
  {
    concept: 'Neuroethics: Cognitive Liberty & Mental Privacy',
    hebrew: 'נוירואתיקה: חירות קוגניטיבית ופרטיות מנטלית',
    detail: 'Neuroethics addresses the ethical implications of neuroscience advances. Cognitive liberty: the right to alter one's own mental states (nootropics, psychedelics, neurostimulation). Mental privacy: protection against unauthorized brain decoding — EEG/fMRI "mind-reading" can already decode simple thoughts, images, and intentions with >70% accuracy in controlled settings.',
    mechanism: 'Decoding mental content via multivariate pattern analysis (MVPA) of fMRI data: visual imagery reconstruction (Miyawaki 2008), semantic concept mapping (Huth 2016), intention prediction (Haynes 2007). Brain-computer interfaces for communication raise questions about authenticity, informed consent, and cognitive enhancement equity.',
    clinical: 'Coercive pharmacotherapy in psychiatric settings raises autonomy concerns. Neuroimaging in legal contexts: fMRI lie detection (admissibility controversial; accuracy ~70-90% but high false-positive rates). Predictive neuroimaging: identifying future violent behavior or recidivism risk — potential for discrimination.',
    research: 'Farah MJ. Neuroethics: the ethical, legal, and societal impact of neuroscience. Annu Rev Psychol. 2012. Ienca M, Andorno R. Towards new human rights in the age of neuroscience and neurotechnology. Life Sci Soc Policy. 2017.'
  },
  {
    concept: 'The Hard Problem of Consciousness & Neural Correlates',
    hebrew: 'הבעיה הקשה של תודעה ומתאמים עצביים',
    detail: 'The "hard problem" (Chalmers 1995): why does subjective experience (qualia) exist at all? How does physical brain activity produce the felt quality of redness, pain, or joy? This is distinct from the "easy problems" of explaining cognitive functions (attention, memory, reporting).',
    mechanism: 'Neural correlates of consciousness (NCC): the minimal set of neural events sufficient for conscious experience. Candidates: recurrent processing in visual cortex (Lamme), frontoparietal global workspace (Dehaene), thalamocortical loops, 40 Hz gamma synchronization (Singer). But correlation ≠ explanation. Panpsychism and integrated information theory (IIT) offer alternative frameworks but remain contentious.',
    clinical: 'Vegetative state vs minimally conscious state: fMRI reveals covert consciousness in ~15-20% of behaviorally unresponsive patients. Locked-in syndrome: fully conscious but almost completely paralyzed — challenges our assumptions about behavioral output as proxy for consciousness.',
    research: 'Chalmers DJ. Facing up to the problem of consciousness. J Conscious Stud. 1995. Koch C, et al. Neural correlates of consciousness. Nat Rev Neurosci. 2016.'
  }
];

export const evolutionaryNeuroscience = [
  {
    concept: 'Encephalization & Brain Scaling Laws',
    hebrew: 'התמוגגות מוחית וחוקי קנה מידה של המוח',
    detail: 'Encephalization quotient (EQ): actual brain size / predicted brain size for body mass. Humans EQ ~7.8 (highest among mammals). Brain size scales allometrically: across species, brain mass ∝ body mass^0.75 (predicted by metabolic constraints). Cetaceans (dolphins, orcas EQ ~2.5-5.3) and elephants (EQ ~1.5-2.5) also show high values.',
    mechanism: 'Social brain hypothesis (Dunbar): neocortex size correlates with social group size across primates. Human neocortex is ~76% of brain volume (vs 30% in shrews). Brain expansion driven by: delayed development (neoteny), increased neuron number (not size), cortical folding (gyrification), and white matter proportional growth. Metabolic cost: brain consumes ~20% of resting energy but is only 2% of body weight.',
    clinical: 'Microcephaly genes (ASPM, MCPH1, CDK5RAP2) evolved under positive selection in human lineage, suggesting their role in cortical expansion. Zika virus-induced microcephaly reveals critical developmental windows.',
    research: 'Jerison HJ. Evolution of the Brain and Intelligence. Academic Press, 1973. Dunbar RIM. The social brain hypothesis. Evol Anthropol. 1998. Herculano-Houzel S. The Human Advantage. MIT Press, 2016.'
  },
  {
    concept: 'Comparative Cognition: Cephalopods, Corvids, & Cetaceans',
    hebrew: 'קוגניציה השוואתית: רכיכות, עורביים, ויונקים ימיים',
    detail: 'Intelligence evolved independently (convergent evolution) in distantly related lineages. Cephalopods (octopus, cuttlefish): ~500 million neurons, two-thirds in arms; solve puzzles, use tools, show camouflage signaling. Corvids (crows, ravens): plan for future, understand causality, manufacture tools — despite no primate-like prefrontal cortex. Cetaceans: signature whistles (names), cooperative problem-solving, mirror self-recognition.',
    mechanism: 'Octopus: distributed processing — each arm has semi-autonomous "mini-brain." Vertical lobe (analogous to hippocampus) supports learning. RNA editing (ADAR enzymes) enables extensive proteomic diversity, potentially supporting behavioral flexibility. Corvids: nidopallium caudolaterale (NCL) functions analogously to PFC — receives convergent input, supports working memory and flexible behavior.',
    clinical: 'Understanding convergent intelligence informs AI architecture (multiple routes to complex cognition) and conservation ethics (cognitive capacity as basis for moral status). Octopus models for neural regeneration: arms can regenerate with restored nervous function.',
    research: 'Mather JA. Cephalopod intelligence. Curr Biol. 2019. Nieder A. The neuronal correlates of consciousness in corvids. Science. 2020. Marino L. Cetacean brains. Anat Rec. 2007.'
  }
];

export const neuroeconomics = [
  {
    concept: 'Neuroeconomics: Value Representation & Choice Architecture',
    hebrew: 'נוירו-כלכלה: ייצוג ערך וארכיטקטורת בחירה',
    detail: 'Neuroeconomics bridges neuroscience, psychology, and economics to study decision-making. Expected utility theory (von Neumann-Morgenstern) fails to explain actual behavior: humans are loss-averse (Kahneman-Tversky prospect theory), discount future rewards hyperbolically, and are influenced by framing effects.',
    mechanism: 'Orbitofrontal cortex (OFC) encodes subjective value across goods. Ventromedial prefrontal cortex (vmPFC) integrates value with internal state (hunger, thirst). Striatum (dorsal: action selection; ventral: reward prediction error — dopaminergic RPE signal). Anterior insula signals risk and ambiguity. Lateral intraparietal area (LIP) accumulates evidence during perceptual decisions (drift-diffusion model).',
    clinical: 'Addiction: exaggerated valuation of drug cues in ventral striatum, blunted response to natural rewards. Pathological gambling: impaired loss aversion, heightened risk-seeking. Frontotemporal dementia: altered social valuation leading to inappropriate financial decisions.',
    research: 'Glimcher PW. Foundations of Neuroeconomic Analysis. Oxford, 2011. Kable JW, Glimcher PW. The neural correlates of subjective value. Nat Neurosci. 2007. Schultz W. Dopamine reward prediction error. Curr Opin Neurobiol. 2013.'
  },
  {
    concept: 'Temporal Discounting & Intertemporal Choice',
    hebrew: 'הנחת זמנית ובחירה בין-זמנית',
    detail: 'Humans and animals discount delayed rewards: a reward received later is valued less. Hyperbolic discounting: preference reversals (prefer $10 now over $15 in a month, but prefer $15 in 13 months over $10 in 12 months). This is "irrational" by exponential discounting standards but may reflect uncertainty about the future.',
    mechanism: 'Medial prefrontal cortex (mPFC) and ventral striatum represent delayed reward value. hippocampus contributes to future simulation. Impulsivity correlates with steeper discounting. Dopamine manipulations (L-DOPA, haloperidol) modulate temporal discounting. Serotonin depletion increases impulsive choice. tDCS to DLPFC can reduce temporal discounting.',
    clinical: 'Addiction: steep discounting of future rewards is a predictor of relapse. ADHD: increased delay aversion. Obesity: steeper discounting of delayed food rewards. Interventions: "future self-continuity" exercises, commitment devices, and episodic future thinking (mental simulation) reduce discounting.',
    research: 'McClure SM, et al. Separate neural systems value immediate and delayed rewards. Science. 2004. Peters J, Büchel C. The neural mechanisms of intertemporal choice. Trends Neurosci. 2011.'
  }
];

export const socialNeuroscience = [
  {
    concept: 'Theory of Mind & Mentalizing Networks',
    hebrew: 'תיאוריה של תודעה ורשתות המנטליזציה',
    detail: 'Theory of mind (ToM): the ability to attribute mental states (beliefs, desires, intentions) to others. False-belief task (Wimmer & Perner, 1983): children typically pass by age 4-5. Autism spectrum disorder involves ToM impairments, though recent research suggests a broader social motivation deficit.',
    mechanism: 'Mentalizing network: medial prefrontal cortex (mPFC), temporoparietal junction (TPJ), posterior superior temporal sulcus (pSTS), precuneus, and temporal poles. Mirror neuron system (IFG, IPL) supports action understanding but is insufficient for full ToM. Simulation theory: we understand others by simulating their mental states using our own cognitive architecture. Theory-theory: we deploy a naive theory of psychology. Both likely contribute.',
    clinical: 'Autism: reduced TPJ-mPFC connectivity during mentalizing tasks. Schizophrenia: hyper-mentalizing (over-attribution of intention) in paranoia. Psychopathy: intact cognitive ToM but impaired affective empathy (understanding but not sharing emotions). FTD: loss of ToM due to temporal pole atrophy.',
    research: 'Frith CD, Frith U. The neural basis of mentalizing. Neuron. 2006. Schurz M, et al. Fractionating theory of mind. Neurosci Biobehav Rev. 2014.'
  },
  {
    concept: 'Empathy, Compassion, & the Brain',
    hebrew: 'אמפתיה, חמלה, והמוח',
    detail: 'Empathy has dissociable components: affective empathy (sharing another's emotional state — insula, anterior cingulate) and cognitive empathy (understanding another's perspective — mPFC, TPJ). Compassion (loving-kindness, care) is distinct from empathy — it involves positive affect and prosocial motivation rather than vicarious distress.',
    mechanism: 'Affective empathy: mirror mechanism — observing pain in others activates anterior insula and anterior cingulate cortex (aMCC), overlapping with one's own pain matrix. But not complete overlap: somatosensory cortex less activated, and prefrontal regions regulate empathic response. Compassion meditation (Tibetan Buddhist tradition): 10,000+ hours of practice increases amygdala response to suffering (increased engagement) while maintaining lower physiological distress — "engaged but not overwhelmed."',
    clinical: 'Empathy deficit in psychopathy: reduced amygdala response to fearful faces. Burnout/compassion fatigue: healthcare workers show reduced empathic response due to chronic stress. Interventions: compassion-focused therapy (CFT), loving-kindness meditation increase prosocial behavior and well-being. Oxytocin nasal spray increases in-group trust but can increase out-group aggression.',
    research: 'de Vignemont F, Singer T. The empathic brain. Trends Cogn Sci. 2006. Klimecki OM, et al. Differential pattern of functional plasticity after compassion and empathy training. Cereb Cortex. 2014. Singer T, Klimecki OM. Empathy and compassion. Curr Biol. 2014.'
  }
];

export const activeInference = [
  {
    concept: 'Free Energy Principle & Active Inference',
    hebrew: 'עקרון האנרגיה החופשית והסקה פעילה',
    detail: 'The free energy principle (Friston) proposes that all self-organizing systems minimize variational free energy — a bound on the surprise (negative log-evidence) of sensory states. For biological systems, this is equivalent to minimizing prediction error via perception (updating internal models) and action (changing the world to match predictions).',
    mechanism: 'Active inference extends predictive processing by including action. Agents have prior preferences (encoded as prior probabilities over states) and act to realize preferred observations. Policy selection minimizes expected free energy, which combines epistemic value (information gain — reducing uncertainty) and pragmatic value (realizing preferred outcomes). This provides a normative framework for exploration-exploitation trade-offs, habit formation, and planning.',
    clinical: 'Depression: elevated precision of negative priors and reduced epistemic drive (exploration). Hallucinations in schizophrenia: aberrant precision weighting — sensory noise given excessive precision, or high-level priors insufficiently constrained by bottom-up evidence. Active inference models explain why dopamine (encoding precision) is disrupted in both disorders.',
    research: 'Friston K. The free-energy principle. Nat Rev Neurosci. 2010. Parr T, Friston KJ. Working memory, attention, and salience. Neurosci Biobehav Rev. 2017. Pezzulo G, et al. Active inference and narrative. Biol Psychiatry. 2022.'
  }
];

export const dendriticComputation = [
  {
    concept: 'Dendritic Computation & Nonlinear Integration',
    hebrew: 'עיבוד דנדריטי ואינטגרציה לא-לינארית',
    detail: 'Dendrites are not passive cables: they perform sophisticated computations. Layer 5 pyramidal neuron apical dendrites contain voltage-gated calcium channels that support regenerative "calcium spikes" — all-or-none events triggered by coincident basal and apical input. This enables two-layer computation: soma integrates basal inputs; apical dendrite integrates top-down/contextual inputs.',
    mechanism: 'NMDA spikes: local, regenerative depolarizations in dendritic branches triggered by clustered synaptic input. Each branch acts as a "subunit" that can perform nonlinear threshold operations. A single neuron with ~30 dendritic branches can implement ~30 independent threshold units — vastly expanding computational capacity. Plateau potentials in apical dendrites of L5 neurons: triggered by coincidence of backpropagating action potentials and apical excitation, associated with burst firing and synaptic plasticity.',
    clinical: 'Fragile X syndrome: loss of FMRP impairs dendritic protein synthesis and spine maturation, reducing nonlinear integration. Schizophrenia: reduced dendritic spine density in PFC, particularly on pyramidal neurons. Ketamine's rapid antidepressant effects may involve restoration of dendritic spine function in layer 5.',
    research: 'Branco T, Häusser M. The single dendritic branch as a fundamental functional unit. Science. 2010. Larkum ME. Are dendrites conceptually useful? Neuroscience. 2013. London M, Häusser M. Dendritic computation. Annu Rev Neurosci. 2005.'
  }
];

export const synapticVesicleCycle = [
  {
    concept: 'Synaptic Vesicle Cycle & Release Machinery',
    hebrew: 'מחזור הכדוריות הסינפטיות ומנגנון השחרור',
    detail: 'Neurotransmitter release is a precisely orchestrated membrane trafficking event. Synaptic vesicles (SVs, ~40nm diameter) cluster in the active zone, dock via RIM and Munc13 proteins, and undergo priming (ATP-dependent maturation). Calcium influx through voltage-gated Ca²⁺ channels (Ca_v2.1 P/Q-type, Ca_v2.2 N-type) triggers fusion via synaptotagmin-1 (Ca²⁺ sensor).',
    mechanism: 'SNARE complex: synaptobrevin (VAMP) on SV + syntaxin + SNAP-25 on presynaptic membrane → zippering drives membrane fusion. Complexin clamps SNAREs to prevent premature fusion; Ca²⁺-bound synaptotagmin displaces complexin. Clathrin-mediated endocytosis retrieves vesicle membrane within seconds. Reserve pool (distant), readily releasable pool (RRP, docked), and recycling pool maintain sustained release. Synapsin tethers reserve pool to actin cytoskeleton.',
    clinical: 'Botulinum toxin: cleaves SNARE proteins (different serotypes target SNAP-25, syntaxin, or synaptobrevin), blocking acetylcholine release at neuromuscular junction. Lambert-Eaton myasthenic syndrome: autoantibodies against P/Q-type Ca²⁺ channels reduce release. Tetanus toxin: cleaves synaptobrevin in inhibitory interneurons, causing spastic paralysis. Synaptopathies: mutations in synaptic proteins cause epilepsy and autism.',
    research: 'Südhof TC. Neurotransmitter release. Annu Rev Neurosci. 2004. Jahn R, Fasshauer D. Molecular machines governing exocytosis. Nature. 2012.'
  }
];

export const microgliaDeep = [
  {
    concept: 'Microglia: Beyond Immunity — Synaptic Sculpting',
    hebrew: 'מיקרוגליה: מעבר לחיסוניות — עיצוב סינפטי',
    detail: 'Microglia are the brain's resident immune cells, but they are also critical for neural development and plasticity. They comprise ~10% of brain cells and are the only CNS cells with hematopoietic origin. In the healthy brain, microglia constantly survey their environment with highly motile processes (every ~1 hour entire territory is surveyed).',
    mechanism: 'Complement cascade (C1q, C3) tags weak/less-active synapses for elimination. Microglia express complement receptor CR3 and phagocytose tagged synapses — developmental synaptic pruning. "Eat-me" signals: phosphatidylserine exposure, fractalkine (CX3CL1) signaling. Microglia also release BDNF, IGF-1, and cytokines that modulate synaptic function. Disease-associated microglia (DAM): two states — TREM2-dependent activated DAM found near plaques in Alzheimer's; TREM2-independent DAM in aging.',
    clinical: 'Complement C4 overexpression (genome-wide association) increases schizophrenia risk by ~50% — excessive synaptic pruning during adolescence. Autism: microglial activation and altered synaptic pruning. CSF1R inhibitors (microglia depletion) in trials for neurodegeneration but risk impairing necessary pruning and repair.',
    research: 'Schafer DP, Stevens B. Microglia prune synapses. Trends Neurosci. 2013. Hong S, et al. Complement and microglia mediate synaptic loss in Alzheimer's. Science. 2016. Keren-Shaul H, et al. A unique microglia type associated with AD. Cell. 2017.'
  }
];

export const neurotrophins = [
  {
    concept: 'BDNF, NGF, & Neurotrophin Signaling',
    hebrew: 'BDNF, NGF, ומסלולי סיגנלינג של נוירוטרופינים',
    detail: 'Neurotrophins are secreted growth factors essential for neuronal survival, differentiation, and plasticity. BDNF (brain-derived neurotrophic factor): most abundant in CNS; critical for LTP, neurogenesis, and stress resilience. NGF (nerve growth factor): primarily PNS/sympathetic and basal forebrain cholinergic neurons. NT-3 and NT-4/5 have more restricted distributions.',
    mechanism: 'BDNF binds TrkB receptor → dimerization → autophosphorylation → activation of PLCγ, PI3K/Akt, and MAPK/ERK pathways. Akt promotes cell survival (inhibits BAD, activates mTOR). ERK promotes gene transcription (CREB). ProBDNF (precursor) binds p75NTR → promotes apoptosis and LTD (opposite of mature BDNF). Activity-dependent BDNF release: high-frequency stimulation triggers vesicular BDNF release from dendrites. Val66Met polymorphism: Met carriers have impaired activity-dependent secretion and reduced hippocampal volume.',
    clinical: 'Depression: serum BDNF is reduced and antidepressants (SSRIs, ECT) increase BDNF. Exercise increases BDNF and hippocampal volume. Alzheimer's: BDNF reduction correlates with atrophy. Gene therapy delivering BDNF to hippocampus shows promise in preclinical models. Small molecule TrkB agonists (7,8-DHF) cross BBB and show antidepressant-like effects.',
    research: 'Lu B, Nagappan G, Guan X. BDNF and synaptic plasticity. Trends Neurosci. 2014. Bath KG, Lee FS. Variant BDNF and its effects. Biol Psychiatry. 2014.'
  }
];

export const chronobiology = [
  {
    concept: 'Circadian Rhythms & the Molecular Clock',
    hebrew: 'מחזורים מחזוריים ושעון מולקולרי',
    detail: 'The master circadian clock resides in the suprachiasmatic nucleus (SCN) of the hypothalamus (~20,000 neurons). It receives light input from intrinsically photosensitive retinal ganglion cells (ipRGCs) via the retinohypothalamic tract. The SCN entrains peripheral clocks in every tissue via hormonal (cortisol), neural (autonomic), and temperature signals.',
    mechanism: 'Molecular clock: transcription-translation feedback loop (TTFL). CLOCK and BMAL1 heterodimerize → activate Per (Period 1-3) and Cry (Cryptochrome 1-2) genes → PER and CRY proteins accumulate, translocate to nucleus, and inhibit CLOCK:BMAL1. Loop period ~24 hours. Additional loops involve REV-ERBα/β and RORα/β. Casein kinase 1δ/ε phosphorylate PER, targeting it for degradation — mutations cause familial advanced sleep phase syndrome (FASPS) or delayed sleep phase syndrome (DSPS).',
    clinical: 'Jet lag: rapid eastward travel (advance) harder than westward (delay) due to asymmetric clock resetting. Shift work: chronic circadian disruption increases cancer (IARC Group 2A), metabolic syndrome, and cardiovascular risk. Seasonal affective disorder (SAD): winter depression linked to abnormal circadian phase relative to sleep. Light therapy (10,000 lux, morning) advances phase and treats SAD. Melatonin (0.5-5mg, timed to phase response curve) treats jet lag and DSPS.',
    research: 'Takahashi JS. Transcriptional architecture of the mammalian circadian clock. Nat Rev Genet. 2017. Panda S. Circadian physiology of metabolism. Science. 2016.'
  }
];

export const ionChannelBiophysics = [
  {
    concept: 'Voltage-Gated Ion Channels: Structure & Gating',
    hebrew: 'תעלות יון תלויות מתח: מבנה ופתיחה',
    detail: 'Voltage-gated ion channels (VGICs) are transmembrane proteins that open/close in response to membrane potential changes. Superfamilies: Na_v (9 genes), Ca_v (10 genes), K_v (40+ genes), and K_2P (15 genes). Structure: 4-6 transmembrane domains (S1-S6), with S4 as voltage sensor (positively charged arginine/lysine residues).',
    mechanism: 'Voltage sensing: S4 helices move outward upon depolarization, mechanically opening the pore via S4-S5 linker. Inactivation: Na_v channels have a fast inactivation gate (IFM motif) that blocks the pore within 1-2ms. K_v channels lack fast inactivation (except K_v1.4, K_v3.4 with N-type inactivation). Selectivity filter: Na_v has DEKA motif; K_v has TVGYG signature sequence. Gating currents: displacement of charged S4 residues creates tiny currents (~1% of ionic current). Single-channel recordings reveal stochastic gating with open/closed dwell times exponentially distributed.',
    clinical: 'Na_v1.7: loss-of-function → congenital insensitivity to pain (CIP); gain-of-function → erythromelalgia (burning pain). Na_v1.5: cardiac — Long QT syndrome, Brugada syndrome. K_v7.2/7.3 (KCNQ2/3): benign familial neonatal seizures. Ca_v2.1: episodic ataxia type 2, familial hemiplegic migraine.',
    research: 'Catterall WA. Voltage-gated sodium channels at 60. J Physiol. 2012. Swartz KJ. Sensing voltage. Nature. 2008. Bezanilla F. How membrane proteins sense voltage. Nat Rev Mol Cell Biol. 2008.'
  }
];

export const neuralDarwinism = [
  {
    concept: 'Neural Darwinism & Selectionist Theories',
    hebrew: 'דרוויניזם עצבי ותיאוריות סלקציוניסטיות',
    detail: 'Neural Darwinism (Edelman, 1987) proposes that brain function emerges from selection operating on anatomically variable neuronal groups, not from instruction. Primary repertoire (genetically determined anatomy) → experiential selection strengthens some connections and weakens others (synaptic selection) → reentrant signaling (recursive parallel signaling between neuronal maps) creates coherent perceptual categorization.',
    mechanism: 'Degeneracy: different structural configurations can produce the same function (analogous to genetic code degeneracy). This enables robustness and adaptability. Reentry: the most distinctive feature — massive parallel recursive signaling between functionally segregated areas (e.g., V1 ↔ V2 ↔ V4 ↔ IT ↔ prefrontal) binds features into unified percepts without a central "binding" neuron. Population thinking: the unit of selection is a neuronal group, not individual synapses.',
    clinical: 'Selectionist framework informs rehabilitation: recovery after stroke or TBI involves selection from redundant, surviving circuits. Prosthetic rehabilitation (cochlear implants, visual prosthetics) requires the brain to select and reorganize around novel input patterns. Degeneracy explains why focal lesions can have variable effects — alternative circuits can subserve the same function.',
    research: 'Edelman GM. Neural Darwinism. Basic Books, 1987. Edelman GM, Gally JA. Degeneracy and complexity. Proc Natl Acad Sci. 2001. Seth AK. Models of consciousness. Prog Brain Res. 2009.'
  }
];

export const precisionPsychiatry = [
  {
    concept: 'Precision Psychiatry: Biomarkers & Stratification',
    hebrew: 'פסיכיאטריה מדויקת: ביומרקרים וסטרטיפיקציה',
    detail: 'Psychiatry currently relies on symptom-based diagnosis (DSM-5) with poor reliability and heterogeneous treatment response. Precision psychiatry aims to stratify patients by neurobiological mechanisms, enabling targeted interventions. Biomarker categories: molecular (genetics, proteomics), neuroimaging (structural/functional), neurophysiological (EEG, sleep), and digital ( smartphone sensors, speech analysis).',
    mechanism: 'Pharmacogenomics: CYP2D6/CYP2C19 polymorphisms determine antidepressant metabolism (poor metabolizers have 2-3x higher side effects). Pharmacodynamic markers: BDNF Val66Met predicts antidepressant response; FKBP5 genotype predicts PTSD treatment response. Neuroimaging: pretreatment amygdala reactivity to emotional faces predicts SSRI response in MDD. EEG: alpha asymmetry, theta cordance. Inflammation: CRP >3 mg/L predicts better response to anti-inflammatory augmentation (celecoxib, minocycline, aspirin).',
    clinical: 'Ketamine: responds best to patients with elevated baseline CRP, anterior cingulate glutamate, and treatment-resistant depression with specific symptom profiles. rTMS: motor threshold and baseline DLPFC activation predict response. Digital phenotyping: passively collected smartphone data (GPS mobility, sleep patterns, speech prosody) predict relapse in schizophrenia and bipolar disorder weeks before clinical detection.',
    research: 'Insel TR. Precision psychiatry. JAMA Psychiatry. 2017. Kessler RC. The clinical utility of biomarkers. World Psychiatry. 2018. Fernandes BS, et al. Precision medicine in psychiatry. World Psychiatry. 2017.'
  }
];

export const neuroprosthetics = [
  {
    concept: 'Neuroprosthetics: Sensory Restoration & Motor Control',
    hebrew: 'נוירו-פרוסתטיקה: שיקום חושי ובקרה מוטורית',
    detail: 'Neuroprosthetics replace or restore lost neural function. Cochlear implants: most successful neural prosthetic (>700,000 users); bypass damaged hair cells to directly stimulate auditory nerve fibers with 22 electrodes. Retinal prosthetics: Argus II (60 electrodes on epiretinal array) and PRIMA (photovoltaic subretinal pixels) restore limited visual perception. Brain-controlled prosthetics: motor cortex recordings drive robotic arms and exoskeletons.',
    mechanism: 'Cochlear implant: speech processor decomposes sound into frequency bands → each electrode stimulates corresponding tonotopic region. Limitations: ~22 channels vs 3,000+ hair cells; music perception poor; binaural processing degraded. Visual prosthetics: camera → processor → electrode array → retinal ganglion cells. Resolution limited by electrode spacing and current spread. Cortical visual prosthetics (Orion, 60 electrodes on V1) bypass retina/optic nerve entirely. Motor prosthetics: Utah arrays in motor cortex decode intended movement kinematics (position, velocity) using Kalman filters or recurrent neural networks. Sensory feedback: stimulating somatosensory cortex restores proprioception, enabling better control.',
    clinical: 'Cochlear implants: best outcomes when implanted before age 3 (critical period for auditory cortex). Retinal prosthetics: limited to outer retinal degeneration (RP, macular degeneration) — not applicable to optic nerve or cortical blindness. BrainGate: paralyzed participants type 90 characters/minute via BCI cursor control. Sensory restoration via intracortical microstimulation (ICMS): restoring touch sensation in prosthetic limbs.',
    research: 'Hochberg LR, et al. Reach and grasp by people with tetraplegia. Nature. 2012. Bensmaia SJ, Miller LE. Restoring sensorimotor function. Science. 2014. Fernandez E, et al. Visual percepts elicited by intracortical microstimulation. Science. 2021.'
  }
];

export const gutBrainAxisDeep = [
  {
    concept: 'Gut-Brain Axis: Microbiome, Vagus, & Neuroimmunity',
    hebrew: 'ציר המעיים-מוח: מיקרוביום, עצב התרדמה, ונוירואימונולוגיה',
    detail: 'The gut-brain axis encompasses bidirectional communication between the gastrointestinal tract and CNS. Key pathways: vagus nerve (parasympathetic afferents carrying gut signals to NTS in brainstem), immune signaling (cytokines), microbial metabolites (short-chain fatty acids, neurotransmitters), and the hypothalamic-pituitary-adrenal (HPA) axis. The gut microbiome contains ~10¹⁴ organisms, outnumbering human cells.',
    mechanism: 'Microbial metabolites: butyrate (histone deacetylase inhibitor, promotes BBB integrity), propionate, acetate (energy substrate). Some gut bacteria synthesize GABA, serotonin (95% of body's serotonin is gut-derived), dopamine, and acetylcholine. Vagal afferents express receptors for gut hormones (CCK, GLP-1, ghrelin) and cytokines. Microglia maturation and function depend on gut microbiota — germ-free mice show immature microglia and altered cytokine profiles.',
    clinical: 'Depression: ~30% of patients have altered gut microbiome (reduced Faecalibacterium prausnitzii, increased Proteobacteria). Fecal microbiota transplantation (FMT) from depressed patients induces depression-like behavior in rats. Autism: GI symptoms common; some evidence for microbiome alterations and propionic acid model. Parkinson's: α-synuclein pathology may originate in gut (Braak hypothesis) and ascend via vagus nerve to brain. Probiotics ("psychobiotics") show modest efficacy for anxiety and depression.',
    research: 'Cryan JF, Dinan TG. Mind-altering microorganisms. Nat Rev Gastroenterol Hepatol. 2012. Sharon G, et al. The central nervous system and the gut microbiome. Cell. 2016. Breit S, et al. Vagus nerve as modulator. Front Psychiatry. 2018.'
  }
];



export const memoryReconsolidation = [
  {
    concept: 'Memory Reconsolidation & Therapeutic Reconsolidation',
    hebrew: 'שחזור זיכרון ושחזור טיפולי',
    detail: 'Reconsolidation: retrieved memories become labile and must be re-stabilized via protein synthesis. Blocking protein synthesis or beta-adrenergic receptors (propranolol) during reconsolidation window impairs the original memory. Distinct from extinction, which creates a new inhibitory memory.',
    mechanism: 'Retrieval triggers NMDA receptor-dependent destabilization in hippocampus (recent memories) or cortex (remote memories). Reconsolidation requires Zif268, BDNF, and Arc protein synthesis. Updating: new information can be incorporated during reconsolidation. Boundary conditions: memory must be sufficiently activated; very old memories may be more resistant.',
    clinical: 'Propranolol for PTSD: administered during trauma script-driven imagery reduces physiological responses (Brunet 2008, 2018). Reconsolidation therapy: single-session technique showing over 70% PTSD remission. Addiction: cue-induced drug craving followed by reconsolidation disruption reduces relapse.',
    research: 'Nader K, et al. Fear memories require protein synthesis for reconsolidation. Nature. 2000. Brunet A, et al. Effect of propranolol on PTSD. J Psychiatr Res. 2008.'
  },
  {
    concept: 'Fear Extinction: Mechanisms & Clinical Translation',
    hebrew: 'כיבוי פחד: מנגנונים ותרגום קליני',
    detail: 'Extinction is new inhibitory learning rather than erasure. Original fear memory (amygdala) persists; extinction creates a competing safety memory (infralimbic prefrontal cortex). Context matters: extinction is context-dependent; renewal occurs outside extinction context.',
    mechanism: 'Infralimbic cortex drives extinction memory via projections to GABAergic intercalated cells that gate CeA output. NMDA receptors, BDNF, and IL plasticity are required. D-cycloserine (NMDA partial agonist) accelerates extinction. CBD facilitates extinction. Retrieval-extinction updates the original memory, reducing renewal.',
    clinical: 'Exposure therapy for anxiety disorders: systematic confrontation with feared stimuli. DCS augmentation improves outcomes in panic disorder, social anxiety, and OCD. Ketamine before extinction enhances consolidation of extinction memory. Psilocybin-assisted therapy may facilitate fear extinction via enhanced plasticity.',
    research: 'Myers KM, Davis M. Mechanisms of fear extinction. Mol Psychiatry. 2007. Monfils MH, et al. Extinction during reconsolidation. Science. 2009.'
  }
];

export const adultNeurogenesis = [
  {
    concept: 'Adult Hippocampal Neurogenesis: Function & Regulation',
    hebrew: 'נוירוגנזה היפוקמפית בבוגרים: תפקוד ורגולציה',
    detail: 'Neurogenesis continues in adult hippocampal dentate gyrus subgranular zone and olfactory bulb subventricular zone. New neurons integrate over ~2 months. Estimates: ~700 new neurons/day in human hippocampus.',
    mechanism: 'Neural stem cells (radial glia-like type-1) to intermediate progenitors (type-2) to neuroblasts (type-3) to immature granule cells. New neurons show enhanced excitability, lower LTP threshold, and preferential recruitment. Regulation: exercise, enriched environment, learning, estrogens promote; stress (cortisol), aging, inflammation, sleep deprivation inhibit.',
    clinical: 'Depression: reduced neurogenesis in animal models; antidepressants increase neurogenesis. Radiation/chemotherapy impairs neurogenesis, causing cognitive deficits. Temporal lobe epilepsy: aberrant neurogenesis contributes to hippocampal sclerosis.',
    research: 'Gage FH, Kempermann G. Adult neurogenesis. Cold Spring Harb Perspect Biol. 2016. Boldrini M, et al. Human adult neurogenesis. Cell Stem Cell. 2018.'
  }
];

export const axonGuidance = [
  {
    concept: 'Axon Guidance Molecules: Netrins, Slits, Semaphorins, Ephrins',
    hebrew: 'מולקולות הכוונת אקסונים',
    detail: 'Developing axons navigate using molecular gradients. Four major families: Netrins (attractive via DCC; repulsive via UNC-5), Slits (repulsive via Robo), Semaphorins (repulsive via Plexin/Neuropilin), and Ephrins (bidirectional via Eph receptors).',
    mechanism: 'Chemoattraction: growth cone senses gradients via receptor asymmetry, cytoskeletal rearrangement. F-actin polymerization drives filopodial extension. Netrin-1: ventral midline attractant. Slit: prevents recrossing after midline passage. Ephrin-A5/EphA4: retinotopic mapping.',
    clinical: 'Horizontal gaze palsy with progressive scoliosis (HGPPS): ROBO3 mutations. Congenital mirror movements: DCC mutations. Spinal cord injury: Nogo, MAG, OMgp prevent regeneration; anti-Nogo antibody (ATI355) in trials.',
    research: 'Tessier-Lavigne M, Goodman CS. The molecular biology of axon guidance. Science. 1996. Kolodkin AL, Tessier-Lavigne M. Mechanisms and molecules of neuronal wiring. Cell. 2011.'
  }
];

export const myelinPlasticity = [
  {
    concept: 'Myelin Plasticity & Adaptive Neural Function',
    hebrew: 'פלסטיות מיאלין ותפקוד עצבי מסתגל',
    detail: 'Myelin is not static — it shows adaptive plasticity. OPCs (5% of brain cells) differentiate into myelinating oligodendrocytes throughout life. New myelin formation is activity-dependent and modulates conduction velocity.',
    mechanism: 'Neuronal activity promotes OPC differentiation via adenosine, BDNF, and LIF. Myelination is preferentially directed toward active axons. Conduction velocity tuning: thicker myelin equals faster conduction. White matter changes detected by diffusion MRI correlate with learning.',
    clinical: 'Multiple sclerosis: demyelination and failed remyelination. Schizophrenia: reduced white matter integrity and oligodendrocyte gene expression. OPC transplantation for remyelination in MS and spinal cord injury.',
    research: 'Fields RD. A new mechanism of nervous system plasticity. Neuron. 2015. Gibson EM, et al. Neuronal activity promotes oligodendrogenesis. Science. 2014.'
  }
];

export const corticalOrganization = [
  {
    concept: 'Cortical Columns, Hypercolumns, & Functional Architecture',
    hebrew: 'עמודות קורטיקליות, היפר-עמודות, וארכיטקטורה פונקציונלית',
    detail: 'Mountcastle discovered that somatosensory cortex is organized in vertical columns (~300-500 micrometers) where neurons share similar receptive field properties. Orientation columns in V1: neurons preferring the same stimulus orientation are arranged in columns. Hypercolumns (~1mm): complete set of orientation plus ocular dominance columns.',
    mechanism: 'Columnar organization arises from inside-out neurogenesis, radial glia-guided migration, and activity-dependent refinement. Ocular dominance columns form via Hebbian competition. Critical period plasticity: monocular deprivation during critical period shifts ocular dominance. Orientation maps are genetically specified but refined by visual experience.',
    clinical: 'Amblyopia (lazy eye): disruption of normal visual development due to strabismus, anisometropia, or deprivation during critical period (birth to ~8 years). Patching the stronger eye forces use of the weaker eye. Recent work shows some plasticity persists into adulthood — perceptual learning, video games, and ketamine reopen critical periods.',
    research: 'Mountcastle VB. The columnar organization of the neocortex. Brain. 1997. Hubel DH, Wiesel TN. Receptive fields, binocular interaction and functional architecture. J Physiol. 1962.'
  }
];

export const homeostaticPlasticity = [
  {
    concept: 'Homeostatic Synaptic Plasticity: Scaling & Metaplasticity',
    hebrew: 'פלסטיות סינפטית הומיאוסטטית: קנה מידה ומטה-פלסטיות',
    detail: 'Hebbian plasticity is destabilizing — unchecked, it would drive neurons to saturation or silence. Homeostatic mechanisms maintain network stability: synaptic scaling, intrinsic plasticity, and synaptic redistribution.',
    mechanism: 'Synaptic scaling: prolonged inactivity increases AMPA receptor insertion at all synapses via TNF-alpha from glia; prolonged hyperactivity decreases AMPA receptors. Multiplicative scaling preserves relative synaptic weights while adjusting overall firing rate. BCM metaplasticity: modification threshold slides based on average postsynaptic activity.',
    clinical: 'Epilepsy: failed homeostatic regulation leads to runaway excitation. Autism: excitation-inhibition imbalance. Sleep: slow waves during NREM may globally downscale synapses (Synaptic Homeostasis Hypothesis). TNF-alpha blockers may impair synaptic scaling, explaining cognitive side effects.',
    research: 'Turrigiano GG. Homeostatic synaptic plasticity. Neuron. 2008. Tononi G, Cirelli C. Sleep and synaptic homeostasis. Brain Res Bull. 2003.'
  }
];

export const mGluRsAndGPCRs = [
  {
    concept: 'Metabotropic Glutamate Receptors (mGluRs) & GPCR Signaling',
    hebrew: 'קולטני גלוטמט מטבוטרופיים וסיגנלינג GPCR',
    detail: 'Metabotropic glutamate receptors are GPCRs that modulate synaptic transmission. Group I (mGluR1/5): Gq-coupled, increase IP3/DAG. Group II (mGluR2/3): Gi/o-coupled, presynaptic autoreceptors. Group III (mGluR4/6/7/8): Gi/o, presynaptic inhibition.',
    mechanism: 'mGluR5 is physically linked to NMDA receptors via Homer scaffolding. Excessive mGluR5 signaling causes exaggerated LTD and immature spines in Fragile X syndrome. mGluR2/3 agonists reduce glutamate release and show antipsychotic properties. mGluR4 PAMs in trials for Parkinson. Biased agonism: same receptor, different ligands preferentially activate distinct pathways.',
    clinical: 'Fragile X: mGluR5 negative allosteric modulators (mavoglurant, basimglurant) failed Phase 3 trials. mGluR2/3 agonists for schizophrenia had mixed results. GPCRs are targets of ~34% of FDA-approved drugs.',
    research: 'Niswender CM, Conn PJ. Metabotropic glutamate receptors. Annu Rev Pharmacol Toxicol. 2010. Bear MF, et al. Theory of fragile X mental retardation. Cell. 2004.'
  }
];

export const arousalSystems = [
  {
    concept: 'Orexin/Hypocretin & the Arousal Switch',
    hebrew: 'אורקסין/היפוקרטין ומפסק העירות',
    detail: 'Orexin neurons are located exclusively in the lateral hypothalamus (~70,000 in humans). They project widely to arousal-promoting regions: locus coeruleus, tuberomammillary nucleus, raphe, and basal forebrain. Two peptides (orexin-A, orexin-B) and two receptors (OX1R, OX2R).',
    mechanism: 'Orexin neurons integrate metabolic signals and circadian input. Active during wakefulness and REM suppression. Loss causes narcolepsy type 1: cataplexy, sleep paralysis, hypnagogic hallucinations, and excessive daytime sleepiness. Orexin receptor antagonists (suvorexant, lemborexant) are novel insomnia medications.',
    clinical: 'Narcolepsy type 1: 90-95% of patients have lost over 90% of orexin neurons; CSF orexin-A is undetectable. Strong HLA association (DQB1*06:02) suggests autoimmune etiology. Treatment: sodium oxybate, modafinil, pitolisant. Emerging: gene therapy, orexin peptide replacement.',
    research: 'Sakurai T. The neural circuit of orexin. Trends Neurosci. 2014. Mignot E. History of narcolepsy. Lancet Neurol. 2014.'
  },
  {
    concept: 'Histaminergic, Noradrenergic, & Cholinergic Arousal',
    hebrew: 'מערכות עירות היסטמינרגית, נוראדרנרגית וכולינרגית',
    detail: 'Multiple arousal systems with partially redundant functions. Histamine (tuberomammillary nucleus): essential for cortical activation; H1 promotes wakefulness. Norepinephrine (locus coeruleus): tonic firing during wakefulness, phasic bursts to salient stimuli. Acetylcholine (basal forebrain and PPT/LDT): critical for cortical activation and REM sleep.',
    mechanism: 'Arousal is an interconnected network. Mutual excitation between wake-promoting regions creates stability. Sleep-active GABAergic neurons in VLPO inhibit arousal regions during sleep — flip-flop switch model (Saper). Orexin stabilizes the wake side; loss causes unstable boundaries.',
    clinical: 'Insomnia: GABA-A PAMs (benzodiazepines, Z-drugs), orexin antagonists, melatonin agonists. Sedation: alpha2 agonists (clonidine, dexmedetomidine). ADHD: noradrenergic and dopaminergic arousal dysfunction.',
    research: 'Saper CB, et al. Hypothalamic regulation of sleep and circadian rhythms. Nature. 2005.'
  }
];

export const endocannabinoidSystem = [
  {
    concept: 'Endocannabinoid System: Retrograde Signaling',
    hebrew: 'מערכת האנדוקנבינואידים: סיגנלינג רטרוגרדי',
    detail: 'Endocannabinoids are lipid neurotransmitters synthesized on demand, not stored in vesicles. Major eCBs: anandamide (AEA) and 2-AG. They act as retrograde messengers: postsynaptic activity triggers eCB synthesis which travels backward across synapse to activate CB1 receptors on presynaptic terminals, inhibiting neurotransmitter release.',
    mechanism: 'CB1 is the most abundant GPCR in brain, highly expressed on GABAergic interneurons and glutamatergic terminals. 2-AG synthesized via DAG lipase; degraded by MAGL. Anandamide synthesized via NAPE; degraded by FAAH. eCBs mediate depolarization-induced suppression of inhibition (DSI) and excitation (DSE). Long-term depression (eCB-LTD).',
    clinical: 'Cannabis: THC is partial CB1 agonist. CBD is non-intoxicating; anticonvulsant (Epidiolex), anxiolytic, anti-inflammatory. FAAH inhibitors for pain and anxiety — but BIA 10-2474 caused severe neurotoxicity and death in a trial (2016).',
    research: 'Katona I, Freund TF. Endocannabinoid signaling. Physiol Rev. 2008. Piomelli D. The molecular logic of endocannabinoid signaling. Nat Rev Neurosci. 2003.'
  }
];

export const painNeurobiology = [
  {
    concept: 'Descending Pain Modulation: PAG, RVM, & Opioid Mechanisms',
    hebrew: 'מודולציה כאב יורדת: PAG, RVM, ומנגנוני אופיואידים',
    detail: 'Descending pathways from periaqueductal gray (PAG) and rostral ventromedial medulla (RVM) can inhibit or facilitate spinal nociception. The PAG-RVM pathway is the substrate for opioid analgesia, placebo effects, and cognitive pain modulation.',
    mechanism: 'Electrical stimulation of PAG produces profound analgesia. PAG projects to RVM which contains ON-cells (facilitate pain), OFF-cells (inhibit pain), and NEUTRAL cells. Opioids inhibit GABAergic interneurons in PAG, disinhibiting projection neurons. Placebo analgesia: expectation activates endogenous opioid and cannabinoid systems; naloxone blocks placebo.',
    clinical: 'Chronic pain: failed descending inhibition contributes to central sensitization. Fibromyalgia: reduced descending inhibition. Opioid tolerance: NMDA receptor activation may reverse tolerance. Non-opioid approaches: SNRIs, gabapentinoids, CBT, neuromodulation (TMS, SCS, DBS).',
    research: 'Fields HL. Pain modulation. Prog Brain Res. 2000. Benedetti F. Placebo and the new physiology of the doctor-patient relationship. Physiol Rev. 2013.'
  }
];

export const purinergicSignaling = [
  {
    concept: 'Purinergic Signaling: ATP as a Neurotransmitter',
    hebrew: 'סיגנלינג פורינרגי: ATP כנוירוטרנסמיטר',
    detail: 'ATP is a major extracellular signaling molecule in the nervous system. Released via vesicular exocytosis or through pannexin/connexin hemichannels. Hydrolyzed extracellularly by ectonucleotidases to ADP, AMP, and adenosine.',
    mechanism: 'P2X receptors: ligand-gated ion channels permeable to Na, K, Ca. P2X7 linked to inflammasome activation. P2Y receptors: GPCRs. Adenosine receptors: A1 (Gi, inhibits release), A2A (Gs, facilitates dopamine and glutamate release; antagonized by caffeine). ATP co-released with NA, ACh, GABA, glutamate.',
    clinical: 'Chronic pain: P2X3 antagonists (eliapixant) in trials. Sleep: adenosine accumulates during wakefulness, promoting sleep; caffeine is A1/A2A antagonist. Cardioprotection: ischemic preconditioning involves adenosine A1/A3 receptors.',
    research: 'Burnstock G. Purinergic signalling and disorders. Lancet. 2006. Khakh BS, North RA. Neuromodulation by extracellular ATP. Nature. 2006.'
  }
];

export const gapJunctions = [
  {
    concept: 'Gap Junctions & Electrical Synapses in Neural Circuits',
    hebrew: 'מפרצי פער וסינפסות חשמליות במעגלי עצביים',
    detail: 'Electrical synapses via gap junctions (connexin hemichannels) provide direct ionic coupling between neurons. Faster than chemical synapses, bidirectional, and reliable. Connexin 36 is the primary neuronal connexin. Found in interneuron networks, glia, and specific projection pathways.',
    mechanism: 'Gap junctions couple membrane potentials, allowing spikelets and subthreshold signal spread. Synchronize neuronal activity: interneuron gap junctions create coherent gamma oscillations. Dendro-dendritic gap junctions in olfactory bulb synchronize odor responses. Mixed synapses: co-occurrence of chemical and electrical components.',
    clinical: 'Epilepsy: gap junctions may facilitate seizure spread. Deafness: connexin 26 (GJB2) mutations cause most autosomal recessive congenital hearing loss. Charcot-Marie-Tooth disease X-linked: connexin 32 mutations. Cardiac arrhythmias: connexin 43 in ventricular gap junctions.',
    research: 'Connors BW, Long MA. Electrical synapses in the mammalian brain. Annu Rev Neurosci. 2004. Pereda AE. Electrical synapses. Nat Rev Neurosci. 2014.'
  }
];

export const perineuronalNets = [
  {
    concept: 'Perineuronal Nets & Critical Period Closure',
    hebrew: 'רשתות פרי-נוירונליות וסגירת תקופה קריטית',
    detail: 'Perineuronal nets (PNNs) are extracellular matrix structures enwrapping mature fast-spiking parvalbumin interneurons. Composed of chondroitin sulfate proteoglycans (aggrecan, neurocan, brevican), hyaluronan, tenascin-R, and link proteins. They appear during late development and mark the closure of critical periods.',
    mechanism: 'PNNs stabilize synapses by restricting AMPA receptor mobility and providing a buffered cation environment. They limit axonal sprouting and synaptic remodeling. Digestion with chondroitinase ABC (ChABC) reopens critical period plasticity in adult visual cortex. Otx2 binds PNNs and regulates PV interneuron maturation.',
    clinical: 'Amblyopia: ChABC treatment reopens visual plasticity in adults, enabling recovery from deprivation amblyopia. Stroke: PNN digestion combined with rehabilitation enhances motor recovery. PTSD/fear memories: PNN breakdown in amygdala facilitates extinction. CSPG receptors (PTPsigma, LAR) mediate growth inhibition — blocking them promotes axon regeneration.',
    research: 'Hensch TK. Critical period regulation. Annu Rev Neurosci. 2004. Pizzorusso T, et al. Reactivation of ocular dominance plasticity. Nature. 2002.'
  }
];

export const astrocyteCalcium = [
  {
    concept: 'Astrocyte Calcium Signaling & Tripartite Synapses',
    hebrew: 'סיגנלינג סידן באסטרוציטים וסינפסות תלת-צדדיות',
    detail: 'Astrocytes exhibit complex intracellular calcium signaling that modulates synaptic transmission. Tripartite synapse: presynaptic terminal, postsynaptic neuron, and perisynaptic astrocytic process together form a functional unit. Astrocytes release gliotransmitters (glutamate, D-serine, ATP, GABA) via calcium-dependent exocytosis.',
    mechanism: 'Neuronal activity triggers astrocyte calcium elevations via synaptic glutamate activating mGluRs, ATP activating P2Y receptors, and noradrenaline/serotonin. Calcium waves propagate through astrocytic networks via gap junctions. D-serine (co-agonist at NMDA glycine site) is required for LTP in hippocampus. Astrocytic glutamate release can activate extrasynaptic NMDA receptors.',
    clinical: 'Alzheimer: astrocytic calcium dysregulation contributes to network hyperexcitability. Epilepsy: astrocyte gap junction uncoupling reduces seizure activity. Alexander disease: GFAP mutations cause Rosenthal fibers and white matter degeneration. Hepatic encephalopathy: astrocytic swelling due to ammonia. NMO: AQP4 antibodies cause astrocytic damage preceding demyelination.',
    research: 'Araque A, et al. Tripartite synapses. Trends Neurosci. 1999. Khakh BS, Sofroniew MV. Diversity of astrocyte functions. Nat Neurosci. 2015.'
  }
];



export const neuralEngrams = [
  {
    concept: 'Memory Engrams: Cellular Substrates of Memory',
    hebrew: 'אנגרמות עצביות: מצעים תאיים של זיכרון',
    detail: 'Engram theory: memories are stored in sparse, distributed populations of neurons (engram cells) allocated during learning and reactivated during recall. Optogenetic studies demonstrate that activating engram cells drives memory recall without external cues.',
    mechanism: 'Engram allocation: neurons with highest excitability at learning are preferentially recruited. CREB is a key allocation factor. Systems consolidation: initially hippocampus-dependent; over time memory becomes cortex-dependent. Engram cells can be artificially activated (optogenetics), inhibited (archaerhodopsin), or updated during reconsolidation.',
    clinical: 'False memory implantation: activating engram cells during novel context exposure creates false associations (Ramirez 2013). Depression: positive memory engram activation has antidepressant effects. PTSD: targeting engram cells for extinction.',
    research: 'Josselyn SA, Tonegawa S. Memory engrams. Cold Spring Harb Perspect Biol. 2020. Ramirez S, et al. Creating a false memory in the hippocampus. Science. 2013.'
  }
];

export const cerebellarComputation = [
  {
    concept: 'Cerebellar Computation: Marr-Albus-Ito Theory',
    hebrew: 'עיבוד מושגי: תיאוריית מאר-אלבוס-איטו',
    detail: 'The cerebellum contains ~50 billion neurons (half the brain's total). Marr-Albus-Ito theory: climbing fiber inputs detect errors and induce LTD at parallel fiber-Purkinje cell synapses, modifying motor output.',
    mechanism: 'Purkinje cells receive ~200,000 parallel fibers and one climbing fiber. Climbing fiber activation causes complex spikes. If parallel fiber input coincides, LTD occurs via mGluR1, PKC, and AMPA receptor internalization. Deep cerebellar nuclei receive inhibitory input from Purkinje cells.',
    clinical: 'Cerebellar ataxia: impaired coordination, dysmetria, intention tremor. Causes: spinocerebellar ataxias, Friedreich ataxia, multiple system atrophy, alcohol toxicity. Cerebellar cognitive affective syndrome: executive dysfunction, language impairment, emotional dysregulation.',
    research: 'Ito M. Control of mental activities by internal models in the cerebellum. Nat Rev Neurosci. 2008. Schmahmann JD. The cerebellum and cognition. Neuropsychol Rev. 2019.'
  }
];

export const basalGangliaCircuits = [
  {
    concept: 'Basal Ganglia: Direct, Indirect, & Hyperdirect Pathways',
    hebrew: 'גנגליוני הבסיס: מסלולים ישירים, עקיפים, והיפר-ישירים',
    detail: 'Basal ganglia form parallel loops with cortex and thalamus for action selection, motor control, reward learning, and cognition. Three pathways: direct (go/facilitation), indirect (no-go/suppression), and hyperdirect (global suppression/stopping).',
    mechanism: 'Direct: striatal D1-MSNs inhibit GPi/SNr, disinhibiting thalamus. Indirect: striatal D2-MSNs disinhibit GPe, which inhibits STN, which excites GPi/SNr, increasing thalamic inhibition. Hyperdirect: cortex directly activates STN for rapid stopping. Dopamine facilitates direct and inhibits indirect pathways.',
    clinical: 'Parkinson: dopamine loss imbalances pathways toward inhibition. DBS of STN or GPi restores balance. Huntington: early degeneration of indirect pathway D2-MSNs causes disinhibition and chorea. Tourette: impaired inhibition in cortico-striatal circuits. Addiction: dopamine-driven habit formation.',
    research: 'DeLong MR. Primate models of movement disorders. Adv Neurol. 1990. Gerfen CR, Surmeier DJ. Modulation of striatal projection systems by dopamine. Annu Rev Neurosci. 2011.'
  }
];

export const hippocampalCoding = [
  {
    concept: 'Place Cells, Grid Cells, Time Cells, & Spatial Coding',
    hebrew: 'תאי מקום, תאי רשת, תאי זמן, וקידוד מרחבי',
    detail: 'Place cells (O'Keefe 1971) fire when an animal is in a specific location. Grid cells (Moser 2005) fire in hexagonal lattice pattern, providing a metric for space. Time cells fire at specific moments during memory episodes.',
    mechanism: 'Place cells integrate self-motion cues from grid cells, sensory landmarks, and boundary information. Grid cells form via continuous attractor network dynamics. Theta phase precession: place cells fire at progressively earlier theta phases as the animal traverses the place field. Replay during sleep and rest supports memory consolidation and planning.',
    clinical: 'Alzheimer: earliest pathology in entorhinal cortex causes grid cell dysfunction and spatial disorientation. Mild cognitive impairment: impaired path integration. PTSD: contextual fear memories involve hippocampal place cells.',
    research: 'O'Keefe J, Dostrovsky J. The hippocampus as a spatial map. Brain Res. 1971. Hafting T, et al. Microstructure of a spatial map in the entorhinal cortex. Nature. 2005. Eichenbaum H. Time cells in the hippocampus. Neuron. 2014.'
  }
];

export const neuropeptides = [
  {
    concept: 'Neuropeptides: Oxytocin, Vasopressin, CRF, & NPY',
    hebrew: 'נוירופפטידים: אוקסיטוצין, וזופרסין, CRF, ו-NPY',
    detail: 'Neuropeptides are short amino acid chains released from dense-core vesicles, often co-released with classical neurotransmitters. They act on GPCRs with slower, more diffuse, and longer-lasting effects.',
    mechanism: 'Oxytocin: synthesized in hypothalamic PVN and SON; mediates social bonding, maternal behavior, trust, and fear extinction. Intranasal oxytocin enhances in-group trust but can increase out-group aggression. Vasopressin V1a receptor modulates social recognition and aggression. CRF mediates anxiety and HPA axis activation. NPY is anxiolytic via Y1 receptor.',
    clinical: 'Autism: OXTR polymorphisms associate with social cognition. Prader-Willi syndrome: elevated ghrelin and altered NPY cause hyperphagia. PTSD: low CSF NPY correlates with symptom severity. CGRP antagonists (erenumab, fremanezumab) revolutionized migraine prevention.',
    research: 'Insel TR. The challenge of translation in social neuroscience. Neuron. 2010. Lim MM, Young LJ. Neuropeptidergic regulation of affiliative behavior. Horm Behav. 2006.'
  }
];

export const neurosteroids = [
  {
    concept: 'Neurosteroids: Allopregnanolone & GABA-A Modulation',
    hebrew: 'נוירו-סטרואידים: אלופרגננולון ומודולציה של GABA-A',
    detail: 'Neurosteroids are steroids synthesized in the brain. Allopregnanolone is the most potent endogenous GABA-A receptor positive allosteric modulator. Produced in glia and neurons via 5alpha-reductase and 3alpha-HSD. Levels fluctuate across menstrual cycle, pregnancy, and stress.',
    mechanism: 'Allopregnanolone binds a unique site on GABA-A receptors, potentiating GABA-gated chloride currents. Preferentially affects delta-subunit-containing extrasynaptic receptors that mediate tonic inhibition. Rapid fluctuations trigger neurosteroid withdrawal, underlying PMDD. Brexanolone and zuranolone are FDA-approved for postpartum depression.',
    clinical: 'Postpartum depression: precipitous drop in progesterone and allopregnanolone after delivery. Brexanolone approved 2019; zuranolone approved 2023 for MDD and PPD. Catamenial epilepsy correlates with progesterone/allopregnanolone fluctuations. Alcohol withdrawal: allopregnanolone reduction contributes to seizure susceptibility.',
    research: 'Reddy DS. Neurosteroids. Pharmacol Ther. 2010. Kanes SJ, et al. Brexanolone for postpartum depression. Lancet. 2017.'
  }
];

export const axonalTransport = [
  {
    concept: 'Axonal Transport: Kinesin, Dynein, & Neurodegeneration',
    hebrew: 'תחבורה אקסונלית: קינזין, דיינין, וניוון עצבי',
    detail: 'Axonal transport is essential for neuronal maintenance. Anterograde transport (soma to synapse) uses kinesin on microtubules. Retrograde transport (synapse to soma) uses cytoplasmic dynein. Fast transport: 50-400 mm/day. Slow component a: 0.1-1 mm/day. Slow component b: 2-8 mm/day.',
    mechanism: 'Kinesin-1: heavy chain with motor domain, light chain for cargo. Dynein: massive complex requiring dynactin for processivity. Microtubules are polarized with plus ends toward axon terminal. JIP scaffolding proteins link kinesin to cargo. HAP1 links dynein to vesicles. Transport is bidirectional and highly regulated.',
    clinical: 'Hereditary spastic paraplegia: mutations in kinesin (KIF5A), atlastin, spastin disrupt transport. ALS: axonal transport defects precede somatic degeneration. Charcot-Marie-Tooth disease type 2: KIF1B mutations. Alzheimer: APP transport defects cause axonal swellings. Herpes and rabies viruses exploit dynein for retrograde transport.',
    research: 'Hirokawa N, Takemura R. Molecular motors and mechanisms of directional transport in neurons. Nat Rev Neurosci. 2005. Millecamps S, Julien JP. Axonal transport deficits. Nat Rev Neurosci. 2013.'
  }
];

export const synapticAdhesion = [
  {
    concept: 'Synaptic Cell Adhesion: Neurexins, Neuroligins, & Shank',
    hebrew: 'דבקות סינפטית: נוירקסינים, נוירוליגינים, ו-Shank',
    detail: 'Synapse formation requires trans-synaptic adhesion complexes. Neurexins (presynaptic, 3 genes with extensive alternative splicing) bind neuroligins (postsynaptic, 4 genes). This bidirectional interaction triggers synapse formation.',
    mechanism: 'Neurexin-neuroligin binding recruits scaffolding proteins presynaptically (CASK, Mint, Munc18) and postsynaptically (PSD-95, Shank, GKAP). Alternative splicing generates molecular diversity matching specific synapse types. CNTNAP2 links neurexin to Kv1.1 channels. SHANK3 is a master scaffolding protein at glutamatergic synapses.',
    clinical: 'Autism: mutations in NRXN1, NLGN3, NLGN4, SHANK2, SHANK3, and CNTNAP2 are among the strongest genetic risk factors. Phelan-McDermid syndrome: SHANK3 deletion causes severe autism and intellectual disability. Neurexin deletions: schizophrenia and autism risk. These synaptopathies suggest disrupted synapse specification underlies neurodevelopmental disorders.',
    research: 'Südhof TC. Neuroligins and neurexins link synaptic function. Cell. 2008. Craig AM, Kang Y. Neurexin-neuroligin signaling. Nat Rev Neurosci. 2007. Bourgeron T. From the genetic architecture to synaptic plasticity in autism. Nat Neurosci. 2009.'
  }
];

export const autophagyNeurons = [
  {
    concept: 'Autophagy in Neurons: Quality Control & Neurodegeneration',
    hebrew: 'אוטופאגיה בנוירונים: בקרת איכות וניוון עצבי',
    detail: 'Autophagy is lysosomal degradation of cytoplasmic components. Three types: macroautophagy, microautophagy, and chaperone-mediated autophagy (CMA). Neurons are particularly dependent on autophagy due to their post-mitotic nature and extreme longevity.',
    mechanism: 'Macroautophagy: ULK1 complex initiates, PI3K-III complex expands phagophore, ATG12-ATG5-ATG16L1 and LC3 lipidation complete autophagosome, which fuses with lysosome. Basal autophagy is constitutively active in neurons. Autophagosomes form throughout neurons and undergo retrograde transport to soma. TFEB is the master transcriptional regulator of lysosomal biogenesis.',
    clinical: 'Alzheimer: autophagosomes accumulate in dystrophic neurites around plaques due to impaired lysosomal function. Presenilin-1 mutations disrupt lysosomal acidification. Parkinson: LRRK2, GBA, and PARK7 mutations impair autophagy-lysosomal pathway. GBA mutations are the strongest genetic risk factor for PD. ALS: C9orf72 haploinsufficiency impairs autophagy.',
    research: 'Nixon RA. The role of autophagy in neurodegenerative disease. Nat Med. 2013. Komatsu M, et al. Loss of autophagy in the central nervous system. Nature. 2006. Menzies FM, et al. Autophagy and neurodegeneration. Neuron. 2017.'
  }
];

export const brainOrganoids = [
  {
    concept: 'Brain Organoids & Assembloids: Modeling the Human Brain',
    hebrew: 'אורגנואידים מוחיים ואסמבלואידים: מידול המוח האנושי',
    detail: 'Cerebral organoids are 3D self-organizing neural tissues from iPSCs, recapitulating aspects of human brain development. Assembloids fuse multiple organoid regions to model connections (e.g., cortex plus striatum).',
    mechanism: 'Organoids form polarized neuroepithelial buds that undergo neurogenesis, generating progenitor zones (VZ, SVZ), deep and upper layer neurons, and astrocytes. They exhibit spontaneous network activity and oscillations. Limitations: lack of vasculature, limited maturation (fetal-like), absence of microglia, batch variability. Vascularized organoids via mesodermal co-differentiation or microfluidics.',
    clinical: 'Zika virus: organoids revealed preferential infection of NPCs and microcephaly mechanism. Microcephaly genes: organoids show premature neuronal differentiation. Autism (CHD8, ARID1B): altered progenitor proliferation. Drug screening: organoids from patient iPSCs enable personalized testing. Ethical concerns about consciousness as complexity increases.',
    research: 'Lancaster MA, et al. Cerebral organoids model human brain development. Nature. 2013. Pasca AM, et al. Functional cortical neurons and astrocytes from human pluripotent stem cells. Nat Methods. 2015. Birey F, et al. Assembly of functionally integrated human forebrain assembloids. Nature. 2017.'
  }
];



export const machineLearningNeuroscience = [
  {
    concept: 'Machine Learning in Neuroscience: Decoding & Encoding Models',
    hebrew: 'למידת מכונה בנוירומדע: מודלי פיענוח וקידוד',
    detail: 'Machine learning enables analysis of high-dimensional neural data. Encoding models predict neural responses from stimulus features. Decoding models predict stimulus or behavior from neural activity. Deep neural networks trained on object recognition develop hierarchical representations matching the ventral visual stream.',
    mechanism: 'Decoding: SVMs classify mental states from fMRI patterns. GPFA reduces dimensionality of population spike trains. RNNs and LSTMs model temporal dynamics. Representational similarity analysis (RSA) compares DNN layer representations with brain regions. StyleGAN inversion reconstructs faces from fMRI. Transformer architectures model language processing in brain.',
    clinical: 'Brain-computer interfaces: RNN decoders for motor cortex enable cursor control and typing at 90 characters per minute. Seizure prediction: ML on intracranial EEG achieves >80% sensitivity with low false alarm rates. Depression biomarkers: ML on resting-state fMRI identifies treatment-resistant subtypes. Alzheimer prediction: ML on multimodal data predicts conversion from MCI to AD with >90% accuracy.',
    research: 'Yamins DLK, et al. Performance-optimized hierarchical models predict neural responses. PNAS. 2014. Kriegeskorte N, Douglas PK. Interpreting encoding and decoding models. Curr Opin Neurobiol. 2019.'
  }
];

export const neuromorphicComputing = [
  {
    concept: 'Neuromorphic Computing: Brain-Inspired Hardware',
    hebrew: 'מחשוב נוירומורפי: חומרה בהשראת המוח',
    detail: 'Neuromorphic engineering builds hardware that emulates neural architecture. Unlike von Neumann computers (separate memory and processing), neuromorphic chips co-locate computation and memory, enabling massive parallelism and ultra-low power consumption. Spiking neural networks (SNNs) communicate via discrete spikes rather than continuous values.',
    mechanism: 'Intel Loihi (2017): 130,000 artificial neurons, 130 million synapses, on-chip learning via spike-timing-dependent plasticity. IBM TrueNorth (2014): 1 million neurons, 256 million synapses, consumes ~70mW (vs ~100W for conventional processors). BrainScaleS (Heidelberg): analog neuromorphic wafer-scale system with accelerated dynamics (1000x real time). Memristive crossbars implement dense vector-matrix multiplication, the core operation in neural networks, in analog hardware. Event-based vision sensors (Dynamic Vision Sensor, DAVIS) mimic retina — each pixel reports brightness changes asynchronously.',
    clinical: 'Prosthetics: neuromorphic chips can decode motor intent with millisecond latency and microwatt power, enabling fully implantable BCIs. Sensory substitution: cochlear implants and retinal prostheses benefit from event-based processing. Real-time epilepsy detection and responsive neurostimulation.',
    research: 'Davies M, et al. Loihi: A neuromorphic manycore processor with on-chip learning. IEEE Micro. 2018. Merolla PA, et al. A million spiking-neuron integrated circuit. Science. 2014. Roy K, et al. Tree-based neuromorphic computation. Nat Electron. 2019.'
  }
];

export const restingStatefMRI = [
  {
    concept: 'Resting-State fMRI & Functional Connectivity',
    hebrew: 'fMRI במצב מנוחה וקישוריות פונקציונלית',
    detail: 'Resting-state fMRI measures spontaneous low-frequency fluctuations in BOLD signal (<0.1 Hz) in the absence of a task. Functional connectivity (FC): temporal correlation between brain regions. The default mode network (DMN) is the most prominent resting-state network, active during internally directed thought and deactivated during tasks.',
    mechanism: 'Seed-based analysis: correlation of one region's timecourse with all voxels. ICA (independent component analysis): data-driven decomposition into spatial networks. Major RSNs: DMN (posterior cingulate, medial prefrontal, angular gyrus), salience network (anterior insula, dorsal ACC), central executive (DLPFC, parietal), sensorimotor, visual, auditory. FC reflects both direct structural connectivity and polysynaptic interactions. Dynamic FC: sliding-window analysis reveals time-varying connectivity patterns.',
    clinical: 'Alzheimer: DMN disruption is the earliest functional change, preceding atrophy. Schizophrenia: hyperconnectivity within DMN and salience network, hypoconnectivity with central executive. ADHD: reduced DMN suppression during tasks. Autism: reduced long-range connectivity, increased local connectivity. Coma and disorders of consciousness: DMN integrity correlates with awareness level.',
    research: 'Biswal BB, et al. Toward discovery science of human brain function. PNAS. 2010. Greicius MD, et al. Functional connectivity in the resting brain. PNAS. 2003. Raichle ME. The brain's default mode network. Annu Rev Neurosci. 2015.'
  }
];

export const neuralMassModels = [
  {
    concept: 'Neural Mass Models & Dynamical Systems Approaches',
    hebrew: 'מודלי מסה עצבית וגישות מערכות דינמיות',
    detail: 'Neural mass models describe the average activity of large populations of neurons using differential equations. Wilson-Cowan model (1972): coupled excitatory and inhibitory populations. Jansen-Rit model (1995): extended for EEG/MEG, with pyramidal cells, excitatory interneurons, and inhibitory interneurons. These models bridge microcircuit dynamics and macroscopic signals.',
    mechanism: 'Mean-field approximation: population firing rate as sigmoidal function of input. Coupled nonlinear differential equations exhibit bifurcations — transitions between stable states, limit cycles (oscillations), and chaos. Seizure modeling: parameter changes push system through Hopf bifurcation into pathological oscillation. DCM (dynamic causal modeling) uses Jansen-Rit or canonical microcircuit to infer effective connectivity from EEG/fMRI. Attractor networks: stable patterns of activity represent memories or decisions.',
    clinical: 'Epilepsy: neural mass models predict seizure onset zones and test stimulation protocols. Schizophrenia: reduced NMDA conductance in models reproduces reduced gamma and enhanced theta. Parkinson: altered striatal input changes thalamocortical oscillatory patterns. Coma: bistability models explain loss of consciousness as attractor collapse.',
    research: 'Wilson HR, Cowan JD. Excitatory and inhibitory interactions in localized populations. Biophys J. 1972. Jansen BH, Rit VG. Electroencephalogram and visual evoked potential. Biol Cybern. 1995. Breakspear M. Dynamic models of large-scale brain activity. Nat Neurosci. 2017.'
  }
];

export const viralTracing = [
  {
    concept: 'Viral Tracing: Rabies, PRV, & Transsynaptic Mapping',
    hebrew: 'מעקב ויראלי:כלבת, PRV, ומיפוי חוצה-סינפטי',
    detail: 'Neurotropic viruses cross synapses and can be genetically modified to trace neural circuits. Rabies virus (RABV): wild-type spreads retrogradely across synapses; glycoprotein-deleted (ΔG) rabies cannot spread without complementation. Pseudotyping with EnvA (avian sarcoma virus) enables infection of cells expressing TVA receptor, providing cell-type specificity.',
    mechanism: 'Monosynaptic rabies tracing: starter cells express TVA, rabies G, and a marker (e.g., GFP). ΔG-EnvA rabies infects only TVA+ cells and spreads one synapse retrogradely. Presynaptic partners are labeled with rabies-GFP but lack rabies G, preventing further spread. PRV (pseudorabies virus): spreads both anterogradely and retrogradely; used for polysynaptic tracing. HSV-1 (herpes simplex virus): anterograde tracer. AAV anterograde tracers (AAV2/1, AAV2/9) label axon projections. Retrograde AAV (rAAV2-retro) enables specific targeting of projection neurons.',
    clinical: 'Circuit mapping in Parkinson: inputs to STN and GPi. Addiction: projections to VTA from PFC, amygdala, hippocampus. Pain: spinal cord circuits for nociception. Neurodegeneration: early synaptic vulnerability in ALS and Alzheimer can be mapped. Viral vectors for gene therapy (AAV9 for spinal muscular atrophy, AAV5 for blindness).',
    research: 'Wickersham IR, et al. Monosynaptic restriction of transsynaptic tracing. Neuron. 2007. Callaway EM. Transneuronal circuit tracing. Neuron. 2008. Tervo DG, et al. A designer AAV variant permits efficient retrograde access. Neuron. 2016.'
  }
];

export const calciumImaging = [
  {
    concept: 'Calcium Imaging: GCaMP, Two-Photon, & Widefield Microscopy',
    hebrew: 'דימוי סידן: GCaMP, שתי פוטונים, ומיקרוסקופיה שטחית',
    detail: 'Calcium imaging uses genetically encoded indicators to visualize neural activity. GCaMPs (GFP-calmodulin-M13 peptide) increase fluorescence upon Ca2+ binding. GCaMP6 and GCaMP7 series offer high sensitivity and fast kinetics. Two-photon microscopy enables imaging at depth (up to ~1mm in cortex) with single-cell resolution.',
    mechanism: 'GCaMP: Ca2+ binds calmodulin, which interacts with M13 peptide, increasing GFP fluorescence. Single-action-potential sensitivity achieved with GCaMP6f and GCaMP7f. Two-photon excitation: simultaneous absorption of two infrared photons restricts excitation to the focal plane, reducing scattering and phototoxicity. Resonant scanning: 30 Hz frame rates. Mesoscopic widefield imaging: larger fields of view (cm scale) with cellular resolution using implanted GRIN lenses or cortex-wide windows. Miniscopes: ~2g head-mounted devices for freely behaving animals. Voltage imaging: ASAP, Voltron, and BeST indicators report membrane potential with millisecond precision.',
    clinical: 'Preclinical: calcium imaging in mouse models reveals circuit mechanisms of Alzheimer, autism, and depression. Human: intraoperative calcium imaging during neurosurgery (with patient consent). Clinical translation limited by need for genetic modification — but AAV-delivered GCaMP in trials for monitoring transplants. Combination with optogenetics (all-optical physiology): image and manipulate the same neurons.',
    research: 'Chen TW, et al. Ultrasensitive fluorescent proteins for imaging neuronal activity. Nature. 2013. Dana H, et al. High-performance calcium indicators for imaging activity. Nature. 2019. Adam Y, et al. Voltage imaging and optogenetics. Science. 2019.'
  }
];

export const antisenseOligonucleotides = [
  {
    concept: 'Antisense Oligonucleotides: Nusinersen, Tofersen, & ASO Therapeutics',
    hebrew: 'אוליגונוקליאוטידים אנטי-חושך: נוסינרסן, טופרסן, ותרפיות ASO',
    detail: 'Antisense oligonucleotides (ASOs) are short synthetic nucleic acids that modulate RNA processing. Mechanisms: RNase H-mediated degradation (gapmers with DNA core), steric blocking of splice sites ( redirecting splicing), and translation inhibition. ASOs do not cross BBB efficiently — intrathecal delivery required for CNS targets.',
    mechanism: 'Nusinersen (Spinraza): 2'-MOE-modified ASO that binds SMN2 pre-mRNA intron 7, blocking a silencer and promoting exon 7 inclusion, increasing functional SMN protein. Approved for spinal muscular atrophy (SMA) — the first ASO for neurological disease. Tofersen (Qalsody): targets SOD1 mRNA for degradation in ALS; Phase 3 VALOR trial showed reduced CSF SOD1 and slowed decline. Tominersen: huntingtin-lowering ASO (Phase 3 GENERATION HD1 trial halted due to lack of efficacy, raising questions about timing and trial design). Milasen: custom n-of-1 ASO for Batten disease.',
    clinical: 'SMA: nusinersen improves motor function and survival; now challenged by gene therapy (onasemnogene abeparvovec, Zolgensma) and small molecules (risdiplam, evrysdi). ALS: tofersen approved 2023 for SOD1-ALS (first genotype-specific ALS treatment). Huntington: tominersen results suggest ASOs may be more effective earlier in disease. DMD: eteplirsen (Exondys 51) induces exon 51 skipping.',
    research: 'Bennett CF, Krainer AR. Antisense oligonucleotides. Nat Rev Drug Discov. 2022. Finkel RS, et al. Nusinersen versus sham control in infantile-onset SMA. N Engl J Med. 2017. Miller TM, et al. Trial of antisense oligonucleotide tofersen for SOD1 ALS. N Engl J Med. 2020.'
  }
];

export const geneTherapyCNS = [
  {
    concept: 'Gene Therapy for CNS: AAV, CRISPR, & Clinical Translation',
    hebrew: 'תרפיית גנים למערכת העצבים המרכזית: AAV, CRISPR, ותרגום קליני',
    detail: 'Gene therapy for neurological diseases uses viral vectors (primarily AAV) to deliver therapeutic genes, CRISPR systems for gene editing, or RNA-targeting approaches. AAV serotypes differ in tropism: AAV9 crosses BBB and targets CNS and PNS; AAV5 targets retina; AAV-PHP.eB (engineered) broadly transduces CNS in mice.',
    mechanism: 'AAV is non-integrating (episomal), reducing oncogenic risk but requiring re-dosing for chronic diseases. Packaging limit: ~4.7 kb. Strategies: gene replacement ( delivering functional copy), gene silencing (shRNA, miRNA), gene editing (CRISPR/Cas9, base editors, prime editors). Intrathecal, intracisternal, or intraparenchymal delivery bypasses BBB. MR-guided convection-enhanced delivery (CED) distributes AAV through white matter tracts. CRISPR in vivo: delivered as RNP or via AAV encoding Cas9 and gRNA. Base editing converts single nucleotides without double-strand breaks.',
    clinical: 'Luxturna (voretigene neparvovec): AAV2-RPE65 for inherited retinal dystrophy — first in vivo gene therapy for genetic disease. Zolgensma (onasemnogene abeparvovec): AAV9-SMN1 for SMA — single IV infusion. Parkinson: AAV2-AADC (dopamine decarboxylase) increases dopamine synthesis; Phase 2 shows improved motor function. Alzheimer: AAV-anti-tau antibodies in trials. ALS: Tofersen (ASO) approved; AAV-anti-SOD1 and gene editing trials ongoing. Huntington: AAV5-miHTT (WAVE/UniQure) in trials.',
    research: 'Mendell JR, et al. Single-dose gene-replacement therapy for spinal muscular atrophy. N Engl J Med. 2017. Sareen D, et al. AAV gene therapy. Neurotherapeutics. 2022. Anzalone AV, et al. Search-and-replace genome editing. Nature. 2019.'
  }
];

export const expansionMicroscopy = [
  {
    concept: 'Expansion Microscopy: Physical Magnification of Brain Tissue',
    hebrew: 'מיקרוסקופיית התפשטות: הגדלה פיזית של רקמת מוח',
    detail: 'Expansion microscopy (ExM) physically expands biological specimens up to 100-fold, enabling resolution beyond the diffraction limit using conventional microscopes. Brain tissue is infused with a swellable polymer gel, proteins are anchored to the gel, lipids are digested, and the gel is expanded in water.',
    mechanism: 'Original ExM (Chen 2015): acrylamide/sodium acrylate gel with formaldehyde-based protein anchoring. ProExM: post-expansion protein retention using trifunctional anchors. Iterative expansion: repeated rounds achieve ~20x linear expansion (~8000x volumetric). ExM variants: ExM for RNA (using LNA probes), ExM for lipids, expansion pathology for clinical diagnostics. Connectomics: expansion of cleared tissue enables synapse-resolution tracing over large volumes. Expansion pathology of Alzheimer brain reveals amyloid fibril structure.',
    clinical: 'Diagnostic pathology: ExM of clinical biopsy samples reveals ultrastructural details without electron microscopy. Neurodegeneration: expanded tissue shows synapse loss, protein aggregation, and pathology with greater clarity than confocal. Clinical translation limited by technical complexity but advancing rapidly.',
    research: 'Chen F, et al. Expansion microscopy. Science. 2015. Tillberg PW, et al. Protein-retention expansion microscopy. Nat Biotechnol. 2016. Chang JB, et al. Iterative expansion microscopy. Nat Methods. 2017.'
  }
];

export const superResolutionMicroscopy = [
  {
    concept: 'Super-Resolution Microscopy in Neuroscience: STED, PALM, STORM',
    hebrew: 'מיקרוסקופיית על-רזולוציה בנוירומדע: STED, PALM, STORM',
    detail: 'Super-resolution microscopy breaks the diffraction limit (~200 nm for visible light). STED (stimulated emission depletion): depletes fluorescence at the periphery of the excitation spot using a donut-shaped STED beam, achieving ~30 nm resolution. PALM/STORM: photoactivatable fluorophores are stochastically activated and localized with ~20 nm precision.',
    mechanism: 'STED: requires high-intensity depletion laser, compatible with live imaging at video rates. Resolution scales with depletion intensity. PALM (photoactivated localization microscopy): photoactivatable fluorescent proteins (PA-GFP, Dendra2) are sparse-activated. STORM: organic dyes (Alexa, Cy) with photoswitching. DNA-PAINT: transient binding of dye-labeled DNA probes enables unlimited imaging time. In neuroscience: synapse ultrastructure, receptor nanoclusters, cytoskeleton organization, and spine morphology. Actin rings in axons (~190 nm periodicity) discovered via STED. PSD-95 nanoclusters in postsynaptic density.',
    clinical: 'Fragile X: immature dendritic spines and altered PSD organization visualized at super-resolution. Alzheimer: amyloid fibril structure and synaptic receptor clustering. Autism: synaptic protein organization in postmortem tissue. Primarily a research tool; clinical diagnostic applications emerging for pathology.',
    research: 'Hell SW. Far-field optical nanoscopy. Science. 2007. Betzig E, et al. Imaging intracellular fluorescent proteins at nanometer resolution. Science. 2006. Sahl SJ, et al. Fluorescence nanoscopy in cell biology. Nat Rev Mol Cell Biol. 2017.'
  }
];



export const neuroinflammationDeep = [
  {
    concept: 'Neuroinflammation: Microglia, Astrocytes, & the Cytokine Network',
    hebrew: 'נוירודלקת: מיקרוגליה, אסטרוציטים, ורשת הציטוקינים',
    detail: 'Neuroinflammation involves activation of microglia, astrocytes, and infiltration of peripheral immune cells. Acute neuroinflammation is protective (clearing debris, fighting infection). Chronic neuroinflammation is pathological and contributes to neurodegeneration, depression, and cognitive decline. Key cytokines: IL-1β, IL-6, TNF-α (pro-inflammatory); IL-10, TGF-β (anti-inflammatory).',
    mechanism: 'Microglia activation states: M1-like (pro-inflammatory, IFN-γ induced, iNOS, IL-1β, TNF-α) and M2-like (anti-inflammatory, IL-4 induced, Arg1, IL-10, TGF-β). The M1/M2 framework is oversimplified — microglia exist in a continuum. Astrocyte reactivity: A1 (neurotoxic, induced by activated microglia via C1q, IL-1α, TNF) and A2 (neuroprotective, induced by ischemia). NLRP3 inflammasome: activated by DAMPs and ROS, cleaves pro-IL-1β and pro-IL-18. Peripheral inflammation affects brain via vagal afferents, cytokine transport, and BBB permeability.',
    clinical: 'Alzheimer: microglial activation around plaques; TREM2 variants increase risk by impairing microglial response to amyloid. Depression: inflammation hypothesis — elevated CRP, IL-6 in ~30% of patients; anti-inflammatory augmentation (NSAIDs, minocycline, infliximab) shows some efficacy. Multiple sclerosis: autoimmune demyelination. COVID-19: neuroinflammation contributes to long-COVID cognitive symptoms.',
    research: 'Heneka MT, et al. Neuroinflammation in Alzheimer's disease. Lancet Neurol. 2015. Liddelow SA, et al. Neurotoxic reactive astrocytes. Nature. 2017. Felger JC, Lotrich FE. Inflammatory cytokines in depression. Neurobiol Dis. 2013.'
  }
];

export const telomeresAging = [
  {
    concept: 'Telomeres, Cellular Senescence, & Brain Aging',
    hebrew: 'טלומרים, הזדקנות תאית, והזדקנות המוח',
    detail: 'Telomeres are protective caps at chromosome ends that shorten with each cell division. When critically short, cells enter replicative senescence or apoptosis. Telomerase (TERT) maintains telomere length — active in stem cells, germ cells, and ~90% of cancers. Neurons are post-mitotic and do not divide, but glial telomere shortening occurs with aging.',
    mechanism: 'Cellular senescence: stable cell cycle arrest, SASP (senescence-associated secretory phenotype) — release of IL-6, IL-8, MMPs, ROS. Senescent cells accumulate with age and promote tissue dysfunction. p16INK4a is a senescence marker; clearance of p16+ cells (senolytics) extends healthspan in mice. Telomere dysfunction in neural stem cells impairs neurogenesis. Mitochondrial dysfunction and ROS accelerate telomere shortening. TERT overexpression in mice extends lifespan and maintains cognitive function.',
    clinical: 'Progeroid syndromes: dyskeratosis congenita (telomerase mutations), Werner syndrome (WRN helicase), Hutchinson-Gilford progeria (lamin A). Depression: shortened leukocyte telomeres correlate with chronic stress and inflammation. Alzheimer: telomere shortening in peripheral blood correlates with cognitive decline but causality unclear. Senolytics (dasatinib + quercetin) in clinical trials for aging-related conditions; potential for neurodegeneration.',
    research: 'López-Otín C, et al. The hallmarks of aging. Cell. 2013. Flores I, et al. Telomerase and the brain. Aging Cell. 2008. Bussian TJ, et al. Clearance of senescent glial cells. Nat Med. 2018.'
  }
];

export const transposonsBrain = [
  {
    concept: 'Transposable Elements & Genomic Mosaicism in the Brain',
    hebrew: 'רכיבים נדיפים ופסיפס גנומי במוח',
    detail: 'Transposable elements (TEs, "jumping genes") constitute ~45% of the human genome. LINE-1 (L1) retrotransposons are active in the brain, creating somatic mosaicism — each neuron has a unique insertion pattern. L1 activity is highest during neurodevelopment but persists at low levels in adult hippocampus and cortex.',
    mechanism: 'L1 retrotransposition: L1 RNA is transcribed, translated (ORF1p, ORF2p), then reverse-transcribed and inserted into new genomic locations via target-primed reverse transcription. ORF2p has endonuclease and reverse transcriptase activity. piRNA and siRNA pathways suppress TEs in germline; in brain, MeCP2, Sox2, and other factors regulate L1 activity. L1 insertions can disrupt genes, alter splicing, or create new regulatory elements. Somatic L1 insertions in neurodevelopmental genes (e.g., DYNC1H1, GRIN2B) may contribute to neuronal diversity.',
    clinical: 'Rett syndrome: MeCP2 mutations cause increased L1 retrotransposition. Schizophrenia: elevated L1 ORF2p expression in postmortem cortex. Alzheimer: L1 activation in neurodegenerative conditions; some insertions found near APP and tau genes. Cancer: TE insertions can activate oncogenes or inactivate tumor suppressors. Ethical considerations for TE-based gene therapy — potential for off-target insertional mutagenesis.',
    research: 'Muotri AR, et al. Somatic mosaicism in neuronal precursor cells. Nature. 2005. Baillie JK, et al. Somatic retrotransposition alters the genetic landscape. Cell. 2011. Erwin JA, et al. L1-associated genomic regions. Nat Neurosci. 2016.'
  }
];

export const epigeneticClocks = [
  {
    concept: 'Epigenetic Clocks & Biological Aging of the Brain',
    hebrew: 'שעונים אפיגנטיים והזדקנות ביולוגית של המוח',
    detail: 'Epigenetic clocks estimate biological age from DNA methylation patterns at specific CpG sites. Horvath's pan-tissue clock (2013): 353 CpGs, accurate across tissues. Hannum clock (2013): 71 CpGs, specific to blood. GrimAge (2019): predicts mortality risk better than chronological age. Brain-specific clocks have been developed using cortical methylation data.',
    mechanism: 'DNA methylation at CpG islands generally increases with age (hypermethylation) at promoter regions of developmental genes, while decreasing (hypomethylation) at repetitive elements. DNAm changes reflect cumulative environmental exposures, cellular stress, and repair processes. Clock CpGs are enriched in genes involved in development, metabolism, and immune function. Epigenetic drift: increasing variance in methylation across cells with age. Neuro-epigenetic clocks show accelerated aging in Alzheimer, PTSD, depression, and schizophrenia.',
    clinical: 'Accelerated epigenetic aging (epigenetic age > chronological age) predicts dementia risk, cognitive decline, and mortality. Down syndrome: ~20-year acceleration. Childhood adversity: associated with ~2-year acceleration. Interventions: caloric restriction, exercise, and metformin show deceleration in some studies. Rejuvenation: partial reprogramming (OSKM factors in mice) resets epigenetic age but risks tumorigenesis. Clinical utility: epigenetic clocks as biomarkers for brain aging and intervention targets.',
    research: 'Horvath S. DNA methylation age of human tissues and cell types. Genome Biol. 2013. Lu AT, et al. DNA methylation GrimAge. Aging. 2019. Levine ME, et al. An epigenetic biomarker of aging. Aging. 2018.'
  }
];

export const neuralStemCellsAging = [
  {
    concept: 'Neural Stem Cell Exhaustion & Cognitive Aging',
    hebrew: 'תשישות תאי גזע עצביים והזדקנות קוגניטיבית',
    detail: 'Neural stem cells (NSCs) in the subventricular zone (SVZ) and dentate gyrus subgranular zone (SGZ) decline with age. This decline contributes to reduced neurogenesis, impaired plasticity, and cognitive deficits. NSCs transition from neurogenic to gliogenic fate with aging.',
    mechanism: 'Mechanisms of NSC aging: telomere shortening, increased cell cycle inhibitors (p16INK4a, p21), epigenetic changes (HDAC alterations), decreased growth factor signaling (IGF-1, VEGF), increased inflammation (IL-1β, TNF-α), and niche deterioration. Quiescence depth: aged NSCs enter deeper quiescence and are harder to activate. Rejuvenation strategies: parabiosis (young blood restores NSC function via factors like GDF11, TIMP2, CCL11), exercise, calorie restriction, and NAD+ precursors. Single-cell RNA-seq reveals age-related transcriptional shifts in NSCs and their niche.',
    clinical: 'Cognitive aging: reduced hippocampal neurogenesis correlates with memory decline. Radiation and chemotherapy: destroy NSCs, causing long-term cognitive deficits. Reversing NSC aging could restore cognitive function in elderly and treat neurodegenerative diseases. Challenges: promoting neurogenesis without increasing cancer risk (NSCs share properties with cancer stem cells).',
    research: 'Lugert S, et al. Quiescent and active hippocampal neural stem cells. Cell. 2010. Villeda SA, et al. The ageing systemic milieu negatively regulates neurogenesis. Nature. 2011. Kalamakis G, et al. Quiescence modulates stem cell maintenance. Cell. 2019.'
  }
];

export const quantumBiology = [
  {
    concept: 'Quantum Biology in the Brain: Radical Pair Mechanisms',
    hebrew: 'ביולוגיה קוונטית במוח: מנגנוני זוגות רדיקליים',
    detail: 'Quantum biology explores whether quantum phenomena play functional roles in biological systems. The most established example is avian magnetoreception via cryptochrome-dependent radical pair mechanism. In the brain, the relevance of quantum effects is debated and less established, but proposed in olfaction (vibrational theory of odor), photosynthesis (not directly brain-related), and potentially consciousness (Penrose-Hameroff orchestrated objective reduction).',
    mechanism: 'Radical pair mechanism: light excites cryptochrome, generating a radical pair (FAD•− and Trp•+) whose spin state (singlet vs triplet) depends on magnetic field orientation. Earth's magnetic field modulates the singlet-triplet interconversion rate, altering the biochemical product and thus neural signaling. Evidence: disruption of magnetoreception by radiofrequency magnetic fields oscillating at radical pair Larmor frequency (~1.3 MHz). In olfaction: Drosophila and human studies suggest vibrational component to odor discrimination, possibly via inelastic electron tunneling in olfactory receptors.',
    clinical: 'Not directly clinically relevant yet. Magnetoreception research may inspire novel biosensors. Olfactory research has implications for anosmia treatment. Quantum computing inspired by biological systems remains speculative. The Penrose-Hameroff theory (microtubule quantum computation) is not accepted by mainstream neuroscience due to decoherence timescales being too short at physiological temperatures (~10^-13 s vs required ~10^-2 s).',
    research: 'Hore PJ, Mouritsen H. The radical-pair mechanism of magnetoreception. Annu Rev Biophys. 2016. Turin L. A spectroscopic mechanism for primary olfactory reception. Chem Senses. 1996. McFadden J, Al-Khalili J. Life on the Edge. Crown, 2014.'
  }
];

