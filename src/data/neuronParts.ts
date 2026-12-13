export type PartId =
  | 'dendrites' | 'soma' | 'nucleus' | 'hillock' | 'axon'
  | 'myelin' | 'nodes' | 'terminals' | 'knobs'

export type NeuronPart = {
  id: PartId
  name: string
  hindi: string
  short: string
  function: string
  how: string
  fact: string
  color: string
  position: [number, number, number]
}

export const neuronParts: NeuronPart[] = [
  {
    id: 'dendrites', name: 'Dendrites', hindi: 'डेंड्राइट्स',
    short: 'Branch-like extensions that receive incoming signals.',
    function: 'Receive information from other neurons or sensory receptors.',
    how: 'Signals arriving at dendrites change the electrical state of the neuron. These inputs spread toward the cell body.',
    fact: 'A neuron can have many dendritic branches, increasing the area available to receive information.',
    color: '#4dd9cf', position: [-3.1, 0.65, 0],
  },
  {
    id: 'soma', name: 'Cell body (Soma)', hindi: 'कोशिका शरीर',
    short: 'The main part of the neuron containing the nucleus.',
    function: 'Maintains the cell and integrates incoming signals.',
    how: 'The soma contains organelles needed for cell maintenance. Incoming electrical signals are combined across the cell.',
    fact: 'The soma is also called the cell body.',
    color: '#a78bfa', position: [-1.15, 0, 0],
  },
  {
    id: 'nucleus', name: 'Nucleus', hindi: 'केंद्रक',
    short: 'A membrane-bound structure inside the soma.',
    function: 'Stores DNA and helps regulate cell activity.',
    how: 'The nucleus contains genetic instructions used by the cell to make proteins and maintain its functions.',
    fact: 'The nucleus is located inside the soma, not along the axon.',
    color: '#f0abfc', position: [-1.15, 0, 0.42],
  },
  {
    id: 'hillock', name: 'Axon hillock', hindi: 'एक्सॉन हिलॉक',
    short: 'The transition region between soma and axon.',
    function: 'Usually the site where an action potential is initiated.',
    how: 'If the combined input brings the membrane to threshold, voltage-gated channels trigger an action potential.',
    fact: 'The trigger zone is commonly associated with the axon hillock and nearby initial segment.',
    color: '#fbbf24', position: [0.25, -0.05, 0],
  },
  {
    id: 'axon', name: 'Axon', hindi: 'एक्सॉन',
    short: 'A long projection that carries action potentials away from the soma.',
    function: 'Conducts electrical signals toward the axon terminals.',
    how: 'An action potential is regenerated along the axon membrane as voltage-gated ion channels open in sequence.',
    fact: 'Some axons are very long relative to the size of the cell body.',
    color: '#60a5fa', position: [2.15, -0.05, 0],
  },
  {
    id: 'myelin', name: 'Myelin sheath', hindi: 'मायलिन शीथ',
    short: 'Insulating layers wrapped around parts of some axons.',
    function: 'Increases the speed and efficiency of signal conduction.',
    how: 'Myelin reduces current leak across insulated regions, allowing the action potential to be regenerated at nodes.',
    fact: 'In the peripheral nervous system, myelin is made by Schwann cells; in the central nervous system, by oligodendrocytes.',
    color: '#f0b86e', position: [2.1, 0.27, 0.1],
  },
  {
    id: 'nodes', name: 'Nodes of Ranvier', hindi: 'रैन्वियर के नोड्स',
    short: 'Small gaps between adjacent myelin segments.',
    function: 'Allow action potentials to be regenerated along myelinated axons.',
    how: 'A high density of voltage-gated sodium channels at nodes helps the signal renew at each gap.',
    fact: 'The apparent jumping between nodes is called saltatory conduction.',
    color: '#34d399', position: [2.1, -0.38, 0.1],
  },
  {
    id: 'terminals', name: 'Axon terminals', hindi: 'एक्सॉन टर्मिनल्स',
    short: 'The branched endings of an axon.',
    function: 'Transmit information to another cell.',
    how: 'An arriving action potential can cause calcium entry, which triggers neurotransmitter-containing vesicles to release their contents.',
    fact: 'A neuron may form synapses with many target cells.',
    color: '#fb7185', position: [4.1, 0.1, 0],
  },
  {
    id: 'knobs', name: 'Synaptic knobs', hindi: 'सिनेप्टिक नॉब्स',
    short: 'Small swellings at the ends of terminal branches.',
    function: 'Contain machinery for neurotransmitter release.',
    how: 'Synaptic vesicles fuse with the presynaptic membrane and release neurotransmitter into the synaptic cleft.',
    fact: 'The released chemical messenger crosses the synaptic cleft and binds to receptors on the target cell.',
    color: '#f973a7', position: [4.65, 0.2, 0.1],
  },
]

export const signalSteps = [
  { title: 'Receive', detail: 'Dendrites receive incoming signals from other cells.', hindi: 'डेंड्राइट्स दूसरे सेल से संकेत प्राप्त करते हैं।' },
  { title: 'Integrate', detail: 'The soma combines excitatory and inhibitory inputs.', hindi: 'सोमा आने वाले संकेतों को एक साथ जोड़ता है।' },
  { title: 'Trigger', detail: 'If threshold is reached, an action potential begins near the axon initial segment.', hindi: 'थ्रेशोल्ड मिलने पर एक्शन पोटेंशियल शुरू होता है।' },
  { title: 'Conduct', detail: 'The action potential travels along the axon.', hindi: 'एक्शन पोटेंशियल एक्सॉन के साथ आगे बढ़ता है।' },
  { title: 'Transmit', detail: 'At a chemical synapse, neurotransmitter is released and binds to receptors on the target cell.', hindi: 'न्यूरोट्रांसमीटर अगले सेल के रिसेप्टर से जुड़ता है।' },
]

export const quiz = [
  { q: 'Which part usually receives incoming signals?', options: ['Axon', 'Dendrites', 'Myelin sheath', 'Nucleus'], answer: 1, why: 'Dendrites are the main receptive branches of many neurons.' },
  { q: 'What is the main role of myelin?', options: ['Store DNA', 'Make neurotransmitters', 'Increase conduction speed', 'Receive light'], answer: 2, why: 'Myelin insulates axon segments and supports faster conduction.' },
  { q: 'What happens at a chemical synapse?', options: ['DNA is copied', 'Neurotransmitter is released', 'Myelin is formed', 'The nucleus moves'], answer: 1, why: 'Neurotransmitters cross the synaptic cleft and bind to receptors.' },
  { q: 'Where is the nucleus located in a neuron?', options: ['In the axon', 'In the dendrites', 'In the soma', 'In the myelin sheath'], answer: 2, why: 'The nucleus resides inside the cell body (soma).' },
  { q: 'What triggers an action potential at the axon hillock?', options: ['Calcium influx', 'Threshold depolarization', 'Neurotransmitter binding', 'Myelin breakdown'], answer: 1, why: 'When summed inputs reach threshold, voltage-gated Na⁺ channels open.' },
  { q: 'Which ion primarily enters during the rising phase of an action potential?', options: ['Potassium (K⁺)', 'Sodium (Na⁺)', 'Calcium (Ca²⁺)', 'Chloride (Cl⁻)'], answer: 1, why: 'Voltage-gated Na⁺ channels open, causing rapid Na⁺ influx.' },
  { q: 'Which ion primarily leaves during the falling phase?', options: ['Sodium (Na⁺)', 'Potassium (K⁺)', 'Calcium (Ca²⁺)', 'Chloride (Cl⁻)'], answer: 1, why: 'Voltage-gated K⁺ channels open, K⁺ efflux repolarizes the membrane.' },
  { q: 'What is the refractory period?', options: ['Time when neuron cannot fire another action potential', 'Time when dendrites grow', 'Time when myelin forms', 'Time when neurotransmitters are made'], answer: 0, why: 'Na⁺ channels are inactivated, preventing immediate re-firing.' },
  { q: 'Saltatory conduction occurs in:', options: ['Unmyelinated axons', 'Myelinated axons', 'Dendrites', 'Soma'], answer: 1, why: 'Action potential jumps between Nodes of Ranvier.' },
  { q: 'Nodes of Ranvier are:', options: ['Myelin-covered segments', 'Gaps between myelin segments', 'Synaptic vesicles', 'Dendritic spines'], answer: 1, why: 'They are the exposed axonal membrane between myelin internodes.' },
  { q: 'Which cells produce myelin in the PNS?', options: ['Oligodendrocytes', 'Schwann cells', 'Astrocytes', 'Microglia'], answer: 1, why: 'Schwann cells myelinate peripheral axons; oligodendrocytes myelinate CNS axons.' },
  { q: 'Which cells produce myelin in the CNS?', options: ['Schwann cells', 'Oligodendrocytes', 'Astrocytes', 'Ependymal cells'], answer: 1, why: 'One oligodendrocyte can myelinate multiple CNS axons.' },
  { q: 'What is the synaptic cleft?', options: ['Part of the axon', 'Gap between pre- and postsynaptic cells', 'Part of the dendrite', 'Myelin layer'], answer: 1, why: 'A ~20–40 nm extracellular space where neurotransmitter diffuses.' },
  { q: 'What triggers neurotransmitter release?', options: ['K⁺ influx', 'Ca²⁺ influx', 'Na⁺ influx', 'Cl⁻ influx'], answer: 1, why: 'Action potential opens voltage-gated Ca²⁺ channels at the terminal.' },
  { q: 'Neurotransmitters are stored in:', options: ['Mitochondria', 'Synaptic vesicles', 'Nucleus', 'Myelin sheath'], answer: 1, why: 'Vesicles fuse with the presynaptic membrane to release transmitter.' },
  { q: 'Acetylcholine is a:', options: ['Neurotransmitter', 'Hormone only', 'Ion channel', 'Myelin protein'], answer: 0, why: 'ACh is a key neurotransmitter at neuromuscular junctions and in the brain.' },
  { q: 'Which neurotransmitter is the main excitatory transmitter in the brain?', options: ['GABA', 'Glutamate', 'Dopamine', 'Serotonin'], answer: 1, why: 'Glutamate mediates most fast excitatory synaptic transmission.' },
  { q: 'Which neurotransmitter is the main inhibitory transmitter in the brain?', options: ['Glutamate', 'GABA', 'Acetylcholine', 'Norepinephrine'], answer: 1, why: 'GABA (γ-aminobutyric acid) opens Cl⁻ channels, hyperpolarizing the cell.' },
  { q: 'What terminates neurotransmitter action?', options: ['Reuptake, enzymatic degradation, or diffusion', 'Myelin breakdown', 'Action potential', 'Dendritic growth'], answer: 0, why: 'Transporters, enzymes (e.g., AChE), and diffusion clear the cleft.' },
  { q: 'An excitatory postsynaptic potential (EPSP) is caused by:', options: ['Cl⁻ influx', 'K⁺ efflux', 'Na⁺/Ca²⁺ influx', 'Myelin thinning'], answer: 2, why: 'Cation influx depolarizes the postsynaptic membrane.' },
  { q: 'An inhibitory postsynaptic potential (IPSP) is often caused by:', options: ['Na⁺ influx', 'Cl⁻ influx or K⁺ efflux', 'Ca²⁺ influx', 'Myelin thickening'], answer: 1, why: 'Cl⁻ influx or K⁺ efflux hyperpolarizes the membrane.' },
  { q: 'Spatial summation means:', options: ['Multiple inputs at different locations sum together', 'Repeated inputs at the same location sum over time', 'Myelin segments add up', 'Dendrites multiply'], answer: 0, why: 'Simultaneous EPSPs from different synapses add together.' },
  { q: 'Temporal summation means:', options: ['Inputs from different places sum', 'Rapid successive inputs at one synapse sum', 'Myelin segments sum', 'Action potentials sum in the axon'], answer: 1, why: 'High-frequency EPSPs at a single synapse accumulate.' },
  { q: 'The resting membrane potential is typically:', options: ['+70 mV', '−70 mV', '0 mV', '+30 mV'], answer: 1, why: 'K⁺ leak channels and Na⁺/K⁺ pump maintain ~−70 mV inside.' },
  { q: 'The Na⁺/K⁺ pump moves:', options: ['3 Na⁺ out, 2 K⁺ in per ATP', '2 Na⁺ out, 3 K⁺ in per ATP', '3 Na⁺ in, 2 K⁺ out per ATP', 'Equal Na⁺ and K⁺ both ways'], answer: 0, why: 'It maintains electrochemical gradients using ATP.' },
  { q: 'Which part integrates incoming signals?', options: ['Axon terminals', 'Myelin sheath', 'Soma and axon hillock', 'Nucleus'], answer: 2, why: 'EPSPs and IPSPs sum at the soma/hillock trigger zone.' },
  { q: 'A typical multipolar neuron has:', options: ['One dendrite, one axon', 'Many dendrites, one axon', 'One dendrite, many axons', 'No dendrites, one axon'], answer: 1, why: 'Multipolar = multiple dendritic branches + single axon.' },
  { q: 'Bipolar neurons are found in:', options: ['Spinal cord motor pathways', 'Retina and olfactory epithelium', 'Autonomic ganglia', 'Cerebral cortex'], answer: 1, why: 'Specialized sensory neurons with one dendrite and one axon.' },
  { q: 'Unipolar (pseudounipolar) neurons are typical of:', options: ['Cerebellar Purkinje cells', 'Dorsal root ganglion (sensory)', 'Cortical pyramidal cells', 'Retinal bipolar cells'], answer: 1, why: 'Single process splits into peripheral and central branches.' },
  { q: 'The axon initial segment is:', options: ['Where myelin begins', 'Where action potentials usually initiate', 'Where dendrites attach', 'Where nucleus is'], answer: 1, why: 'High density of voltage-gated Na⁺ channels; the spike trigger zone.' },
  { q: 'Axonal transport of vesicles toward terminals is:', options: ['Retrograde', 'Anterograde', 'Lateral', 'Diffusion'], answer: 1, why: 'Kinesin motors move cargo anterogradely (soma → terminal).' },
  { q: 'Axonal transport toward the soma is:', options: ['Anterograde', 'Retrograde', 'Lateral', 'Passive'], answer: 1, why: 'Dynein motors carry endosomes, neurotrophins retrogradely.' },
  { q: 'Neurotrophins (e.g., NGF) are transported:', options: ['Anterogradely only', 'Retrogradely to signal survival', 'Not transported', 'Laterally'], answer: 1, why: 'Retrograde transport delivers trophic signals to the nucleus.' },
  { q: 'The blood-brain barrier is formed by:', options: ['Neurons', 'Astrocyte end-feet on capillary endothelium', 'Myelin', 'Microglia'], answer: 1, why: 'Astrocytes induce tight junctions in CNS endothelial cells.' },
  { q: 'Astrocytes function to:', options: ['Fire action potentials', 'Maintain K⁺ balance, clear glutamate, support BBB', 'Make myelin', 'Transmit synaptic signals'], answer: 1, why: 'They are key glial supporters of neuronal function.' },
  { q: 'Microglia are:', options: ['Myelinating glia', 'CNS resident immune cells', 'CSF-producing cells', 'Neuron precursors'], answer: 1, why: 'Macrophage-like cells that survey and respond to injury.' },
  { q: 'Oligodendrocytes:', options: ['Myelinate multiple CNS axons', 'Myelinate one PNS axon', 'Produce CSF', 'Form the BBB'], answer: 0, why: 'Each oligodendrocyte extends processes to many axons.' },
  { q: 'Ependymal cells:', options: ['Make myelin', 'Line ventricles and produce CSF', 'Fire action potentials', 'Form synapses'], answer: 1, why: 'Ciliated epithelium of ventricles; choroid plexus makes CSF.' },
  { q: 'Schwann cells:', options: ['Myelinate one PNS axon segment each', 'Myelinate many CNS axons', 'Are CNS astrocytes', 'Produce dopamine'], answer: 0, why: 'One Schwann cell = one internode on one peripheral axon.' },
  { q: 'Demyelination slows conduction because:', options: ['Axons shrink', 'Current leaks across bare membrane, reducing saltatory conduction', 'Neurotransmitters stop working', 'Dendrites retract'], answer: 1, why: 'Loss of insulation forces continuous conduction, slower and energy-costly.' },
  { q: 'Multiple sclerosis is:', options: ['PNS demyelination', 'CNS demyelination (autoimmune)', 'Axon overgrowth', 'Excess myelin'], answer: 1, why: 'Immune attack on oligodendrocytes/myelin in brain and spinal cord.' },
  { q: 'Guillain-Barré syndrome involves:', options: ['CNS demyelination', 'PNS demyelination (autoimmune)', 'Neuron death only', 'Excess CSF'], answer: 1, why: 'Acute inflammatory demyelinating polyneuropathy of peripheral nerves.' },
  { q: 'The all-or-none principle means:', options: ['Action potential amplitude is fixed for a given cell', 'Either all neurons fire or none', 'Myelin is all or none', 'Dendrites are all or none'], answer: 0, why: 'Once threshold is reached, AP fires with stereotyped amplitude.' },
  { q: 'Compound action potential in a nerve reflects:', options: ['Single neuron firing', 'Sum of APs from many fibers with different thresholds', 'Dendritic potentials', 'Synaptic potentials'], answer: 1, why: 'Different axons have different thresholds; stimulus recruits more fibers.' },
  { q: 'Conduction velocity is increased by:', options: ['Smaller axon diameter', 'Myelination and larger diameter', 'More dendrites', 'Less myelin'], answer: 1, why: 'Large diameter lowers axial resistance; myelin enables saltatory conduction.' },
  { q: 'The Nernst equation calculates:', options: ['Action potential speed', 'Equilibrium potential for one ion', 'Synaptic delay', 'Myelin thickness'], answer: 1, why: 'Eᵢₒₙ = (RT/zF) ln([ion]out/[ion]in).' },
  { q: 'The Goldman-Hodgkin-Katz equation accounts for:', options: ['Multiple ion permeabilities', 'Only K⁺', 'Only Na⁺', 'Myelin resistance'], answer: 0, why: 'Vₘ depends on relative permeabilities of K⁺, Na⁺, Cl⁻, etc.' },
  { q: 'Hyperpolarization makes the membrane potential:', options: ['More positive', 'More negative (further from threshold)', 'Unchanged', 'Exactly 0 mV'], answer: 1, why: 'IPSPs or K⁺ efflux move Vₘ away from spike threshold.' },
  { q: 'Depolarization makes the membrane potential:', options: ['More negative', 'Less negative / more positive (closer to threshold)', 'Unchanged', 'Exactly −70 mV'], answer: 1, why: 'Na⁺ or Ca²⁺ influx moves Vₘ toward threshold.' },
  { q: 'Threshold is typically around:', options: ['−90 mV', '−55 mV', '+30 mV', '0 mV'], answer: 1, why: 'Around −55 to −50 mV; enough Na⁺ channels open for regenerative spike.' },
  { q: 'Voltage-gated Na⁺ channels have:', options: ['Activation gate only', 'Activation and inactivation gates', 'No gates', 'Ligand-binding domain only'], answer: 1, why: 'Inactivation gate closes during AP, causing refractory period.' },
  { q: 'Voltage-gated K⁺ channels:', options: ['Inactivate quickly', 'Activate slowly, do not inactivate', 'Are ligand-gated', 'Open at rest'], answer: 1, why: 'Delayed rectifier K⁺ channels repolarize the membrane.' },
  { q: 'The synaptic delay (~0.5 ms) is due to:', options: ['Axonal conduction', 'Ca²⁺ entry, vesicle fusion, diffusion, receptor binding', 'Myelin thickness', 'Dendritic integration'], answer: 1, why: 'Time for transmitter release and postsynaptic response.' },
  { q: 'Miniature end-plate potentials (MEPPs) are caused by:', options: ['Single vesicle release (quantal)', 'Action potentials', 'Myelin defects', 'Dendritic spikes'], answer: 0, why: 'Spontaneous quantal release of one ACh vesicle at NMJ.' },
  { q: 'Quantal release means:', options: ['Neurotransmitter released in discrete packets (vesicles)', 'Continuous release', 'Release only in CNS', 'Release only in PNS'], answer: 0, why: 'Each vesicle = one quantum; MEPP = 1 quantum; EPP = many quanta.' },
]
