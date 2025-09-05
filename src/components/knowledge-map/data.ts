import { FlaskConical, Microscope, Dna, TreePine } from 'lucide-react';

// Central BioQuest hub in the middle
export const centralBiology = {
  id: 'bioquest',
  x: 450, 
  y: 350,
  title: 'BioQuest',
  description: 'Revolutionary biology learning platform with AI-powered spaced repetition',
  type: 'central',
  masteryLevel: 0.7,
  forgettingRisk: 0.1,
  size: 60
};

// Updated units positioned around central hub
export const biologyUnits = [
  {
    id: 'cells-unit',
    x: 250,
    y: 180,
    title: 'Cells',
    subtitle: 'Unit 1 (3-4 weeks)',
    description: 'Basic units of life and cellular structures',
    icon: Microscope,
    type: 'unit',
    masteryLevel: 0.65,
    forgettingRisk: 0.2,
    hemisphere: 'left',
    size: 50
  },
  {
    id: 'genetics-unit',
    x: 650,
    y: 180,
    title: 'Genetics',
    subtitle: 'Unit 2 (2-3 weeks)',
    description: 'DNA, inheritance, and genetic variation',
    icon: Dna,
    type: 'unit',
    masteryLevel: 0.5,
    forgettingRisk: 0.15,
    hemisphere: 'right',
    size: 48
  },
  {
    id: 'structures-unit',
    x: 650,
    y: 520,
    title: 'Plant & Animal Structures',
    subtitle: 'Unit 3 (3-4 weeks)',
    description: 'Organism structures and functions',
    icon: TreePine,
    type: 'unit',
    masteryLevel: 0.8,
    forgettingRisk: 0.1,
    hemisphere: 'right',
    size: 52
  },
  {
    id: 'biochemistry-unit',
    x: 250,
    y: 520,
    title: 'Biochemistry',
    subtitle: 'Unit 4 (2-3 weeks)',
    description: 'Chemical processes of life',
    icon: FlaskConical,
    type: 'unit',
    masteryLevel: 0.4,
    forgettingRisk: 0.25,
    hemisphere: 'left',
    size: 46
  }
];

// Lesson data for circular arrangement
export const lessonData = {
  cells: {
    lessons: ['Cell Theory', 'Cell Types', 'Cell Membrane', 'Nucleus', 'Mitochondria', 'Other Organelles'],
    ids: ['cell-theory', 'prokaryotic-eukaryotic', 'cell-membrane', 'nucleus', 'mitochondria', 'organelles'],
    descriptions: [
      'Three fundamental principles of cellular biology',
      'Prokaryotic vs Eukaryotic cells',
      'Regulates cellular transport',
      'Control center containing DNA',
      'Powerhouse of the cell',
      'ER, Golgi, Lysosomes, Chloroplasts'
    ],
    statuses: ['mastered', 'learning', 'learning', 'learning', 'learning', 'unknown'],
    masteryLevels: [0.9, 0.7, 0.6, 0.65, 0.5, 0.3],
    forgettingRisks: [0.4, 0.2, 0.15, 0.1, 0.25, 0.0],
    lastReviewed: [5, 2, 3, 1, 4, 0],
    sizes: [26, 23, 21, 22, 20, 18],
    practiceAvailable: [true, true, false, false, false, false]
  },
  genetics: {
    lessons: ['DNA & Genes', 'Chromosomes', "Mendel's Laws", 'Punnett Squares', 'Genetic Variation'],
    ids: ['dna-genes', 'chromosomes', 'mendels-laws', 'punnett-squares', 'genetic-variation'],
    descriptions: [
      'Genetic material and trait determinants',
      'DNA structures - humans have 46',
      'Dominant and recessive inheritance',
      'Predicting trait inheritance',
      'Mutations and diversity mechanisms'
    ],
    statuses: ['learning', 'learning', 'learning', 'unknown', 'unknown'],
    masteryLevels: [0.6, 0.45, 0.55, 0.3, 0.2],
    forgettingRisks: [0.2, 0.1, 0.15, 0.0, 0.0],
    lastReviewed: [2, 1, 3, 0, 0],
    sizes: [24, 20, 22, 18, 16],
    practiceAvailable: [true, false, false, false, false]
  },
  structures: {
    lessons: ['Plant Structures', 'Photosynthesis', 'Digestive System', 'Circulatory System', 'Respiratory System', 'Nervous System', 'Animal Classification'],
    ids: ['plant-structures', 'photosynthesis', 'digestive-system', 'circulatory-system', 'respiratory-system', 'nervous-system', 'vertebrates-invertebrates'],
    descriptions: [
      'Roots, stems, leaves, flowers',
      'Converting sunlight to chemical energy',
      'Breaking down food for energy',
      'Transporting nutrients and oxygen',
      'Gas exchange - oxygen and CO₂',
      'Coordinating responses and actions',
      'Vertebrates vs invertebrates'
    ],
    statuses: ['mastered', 'mastered', 'learning', 'learning', 'learning', 'unknown', 'unknown'],
    masteryLevels: [0.85, 0.95, 0.7, 0.6, 0.55, 0.4, 0.2],
    forgettingRisks: [0.1, 0.1, 0.05, 0.1, 0.0, 0.0, 0.0],
    lastReviewed: [1, 2, 1, 2, 1, 0, 0],
    sizes: [25, 28, 23, 21, 20, 19, 17],
    practiceAvailable: [false, true, false, false, false, false, false]
  },
  biochemistry: {
    lessons: ['Atoms & Molecules', 'Carbohydrates', 'Proteins', 'Lipids', 'Nucleic Acids', 'Enzymes', 'Metabolism'],
    ids: ['atoms-molecules', 'carbohydrates', 'proteins', 'lipids', 'nucleic-acids', 'enzymes', 'metabolism'],
    descriptions: [
      'Basic building blocks - C, H, O, N',
      'Sugars and starches for energy',
      'Made of amino acids for growth',
      'Fats and oils for energy storage',
      'DNA and RNA for genetic info',
      'Proteins that speed up reactions',
      'Chemical reactions sustaining life'
    ],
    statuses: ['learning', 'learning', 'learning', 'unknown', 'unknown', 'learning', 'unknown'],
    masteryLevels: [0.5, 0.4, 0.45, 0.3, 0.25, 0.6, 0.2],
    forgettingRisks: [0.2, 0.15, 0.2, 0.0, 0.0, 0.25, 0.0],
    lastReviewed: [2, 3, 1, 0, 0, 3, 0],
    sizes: [22, 20, 21, 19, 18, 23, 16],
    practiceAvailable: [false, false, false, false, false, true, false]
  }
};

export const unitNodes = [...biologyUnits];