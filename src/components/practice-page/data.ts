// Enhanced curriculum data with learning flow structure
export const curriculumContent = {
  'cellular-respiration': {
    title: 'Cellular Respiration',
    unit: 'Unit 1: Cells',
    description: 'How cells convert glucose into ATP through metabolic processes',
    
    // Phase 1: Interactive Video
    video: {
      title: 'Introduction to Cellular Respiration',
      duration: 240, // 4 minutes
      thumbnail: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 60,
          question: 'What is the overall purpose of cellular respiration in the cell?',
          options: ['To produce ATP', 'To produce CO2', 'To produce O2', 'To produce H2O'],
          correct: 0
        },
        {
          time: 120,
          question: 'How does the cell convert glucose into ATP?',
          options: ['Through photosynthesis', 'Through glycolysis and citric acid cycle', 'Through protein synthesis', 'Through DNA replication'],
          correct: 1
        },
        {
          time: 180,
          question: 'Where does most ATP production occur in the cell?',
          options: ['In the nucleus', 'In the cytoplasm', 'In the mitochondria', 'In the ribosomes'],
          correct: 2
        }
      ]
    },

    // Phase 2: Resources
    resources: {
      articles: [
        {
          title: 'Glycolysis: Breaking Down Glucose',
          description: 'First stage of cellular respiration in the cytoplasm',
          readTime: '8 min',
          type: 'biochemistry'
        },
        {
          title: 'The Citric Acid Cycle',
          description: 'How pyruvate is processed in the mitochondrial matrix',
          readTime: '10 min',
          type: 'biochemistry'
        },
        {
          title: 'Electron Transport Chain',
          description: 'Final stage producing most ATP molecules',
          readTime: '12 min',
          type: 'biochemistry'
        }
      ],
      videos: [
        {
          title: 'Cellular Respiration Animation',
          description: '3D visualization of glucose breakdown and ATP synthesis',
          duration: '6 min',
          type: 'animation'
        },
        {
          title: 'Mitochondrial Structure and Function',
          description: 'Exploring the powerhouse of the cell',
          duration: '8 min',
          type: 'microscopy'
        }
      ],
      models: [
        {
          title: 'Mitochondria 3D Model',
          description: 'Interactive exploration of cristae and matrix',
          type: '3d-model'
        },
        {
          title: 'ATP Synthesis Mechanism',
          description: 'Molecular dynamics of ATP synthase',
          type: '3d-molecular'
        }
      ],
      concepts: [
        'Glucose breakdown (C6H12O6)',
        'Glycolysis pathway',
        'Pyruvate oxidation',
        'Citric acid cycle (Krebs cycle)',
        'Electron transport chain',
        'ATP synthesis',
        'Oxygen as final electron acceptor',
        'Carbon dioxide production'
      ]
    },

    // Phase 3: Quiz with follow-up questions
    quiz: [
      {
        question: 'What is the overall purpose of cellular respiration in the cell?',
        options: [
          'To produce ATP',
          'To produce CO2',
          'To produce O2',
          'To produce H2O'
        ],
        correct: 0,
        topic: 'Cellular Respiration - Energy Production',
        followUp: 'Explain why ATP is called the "energy currency" of the cell and describe how cellular respiration efficiently captures energy from glucose molecules.'
      },
      {
        question: 'How does the cell convert glucose into ATP?',
        options: [
          'Through photosynthesis',
          'Through glycolysis and citric acid cycle',
          'Through protein synthesis',
          'Through DNA replication'
        ],
        correct: 1,
        topic: 'Cellular Respiration - Metabolic Pathways',
        followUp: 'Trace the complete pathway from glucose to ATP, including the three main stages and where each occurs in the cell.'
      },
      {
        question: 'Where does most ATP production occur in the cell?',
        options: [
          'In the nucleus',
          'In the cytoplasm', 
          'In the mitochondria',
          'In the ribosomes'
        ],
        correct: 2,
        topic: 'Cellular Respiration - Mitochondrial Function',
        followUp: 'Explain the relationship between mitochondrial structure and ATP production. Why are cristae important for maximizing energy output?'
      }
    ],

    // Phase 4: Final reflection
    finalReflection: 'Cellular respiration is essential for all living organisms. Reflect on how this process connects to other biological systems you\'ve studied. How does cellular respiration relate to photosynthesis? Consider the role of oxygen and carbon dioxide in both processes, and explain why these two processes are complementary in maintaining life on Earth.'
  },

  'photosynthesis': {
    title: 'Photosynthesis',
    unit: 'Unit 3: Plant & Animal Structures',
    description: 'How plants convert sunlight into chemical energy',
    
    // Phase 1: Interactive Video
    video: {
      title: 'Introduction to Photosynthesis',
      duration: 180, // 3 minutes
      thumbnail: 'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 45,
          question: 'What are the main reactants needed for photosynthesis?',
          options: ['CO₂ and H₂O', 'O₂ and glucose', 'ATP and NADPH', 'Chlorophyll and light'],
          correct: 0
        },
        {
          time: 90,
          question: 'Where does photosynthesis primarily take place in a plant?',
          options: ['Roots', 'Stem', 'Leaves', 'Flowers'],
          correct: 2
        },
        {
          time: 135,
          question: 'What is the green pigment that captures light energy?',
          options: ['Carotene', 'Chlorophyll', 'Anthocyanin', 'Xanthophyll'],
          correct: 1
        }
      ]
    },

    // Phase 2: Resources
    resources: {
      articles: [
        {
          title: 'The Light-Dependent Reactions',
          description: 'Deep dive into how chloroplasts capture and convert light energy',
          readTime: '8 min',
          type: 'article'
        },
        {
          title: 'Calvin Cycle Explained',
          description: 'Understanding carbon fixation and glucose production',
          readTime: '6 min',
          type: 'article'
        }
      ],
      videos: [
        {
          title: 'Photosynthesis Animation',
          description: 'Visual representation of the complete photosynthesis process',
          duration: '5 min',
          type: 'animation'
        },
        {
          title: 'Plant Cell Structures',
          description: 'Exploring chloroplasts and their components',
          duration: '7 min',
          type: 'microscopy'
        }
      ],
      models: [
        {
          title: 'Chloroplast 3D Model',
          description: 'Interactive exploration of thylakoids and stroma',
          type: '3d-model'
        },
        {
          title: 'Photosystem Complex',
          description: 'Molecular structure of light-harvesting complexes',
          type: '3d-molecular'
        }
      ],
      concepts: [
        'Chloroplast structure (thylakoids, stroma)',
        'Light-dependent reactions',
        'Calvin cycle (light-independent reactions)',
        'Photosystem I and II',
        'ATP and NADPH production',
        'Carbon fixation',
        'Glucose synthesis',
        'Oxygen release as byproduct'
      ]
    },

    // Phase 3: Quiz with follow-up questions
    quiz: [
      {
        question: 'What is the overall equation for photosynthesis?',
        options: [
          '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂',
          'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP',
          '6O₂ + C₆H₁₂O₆ → 6CO₂ + 6H₂O',
          'CO₂ + H₂O → glucose + O₂'
        ],
        correct: 0,
        topic: 'Photosynthesis - Chemical Equation',
        followUp: 'Explain why this equation represents both the light-dependent and light-independent reactions. What role does each reactant and product play in the overall process?'
      },
      {
        question: 'Where do the light-dependent reactions occur?',
        options: [
          'In the stroma',
          'In the thylakoid membranes',
          'In the cytoplasm',
          'In the nucleus'
        ],
        correct: 1,
        topic: 'Photosynthesis - Chloroplast Structure',
        followUp: 'Describe the structure of thylakoids and explain how their organization helps maximize light capture and energy conversion efficiency.'
      },
      {
        question: 'What is the primary function of the Calvin cycle?',
        options: [
          'To produce oxygen',
          'To capture light energy',
          'To fix carbon dioxide into glucose',
          'To split water molecules'
        ],
        correct: 2,
        topic: 'Photosynthesis - Calvin Cycle',
        followUp: 'Explain the three main phases of the Calvin cycle and why it\'s called a "cycle." What would happen if any one phase was disrupted?'
      }
    ],

    // Phase 4: Final reflection
    finalReflection: 'Now that you\'ve learned about photosynthesis, explain in your own words how this process is essential for life on Earth. Consider both the immediate products (glucose and oxygen) and the broader ecological implications. How does photosynthesis connect to other biological processes you\'ve studied?'
  },

  'cell-theory': {
    title: 'Cell Theory',
    unit: 'Unit 1: Cells',
    description: 'The fundamental principles that govern all living things',
    
    video: {
      title: 'Discovery of Cell Theory',
      duration: 200,
      thumbnail: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 50,
          question: 'Who first observed and named "cells"?',
          options: ['Robert Hooke', 'Anton van Leeuwenhoek', 'Louis Pasteur', 'Rudolf Virchow'],
          correct: 0
        },
        {
          time: 100,
          question: 'What did Leeuwenhoek observe that was different from Hooke?',
          options: ['Dead cork cells', 'Living microorganisms', 'Plant tissues', 'Animal bones'],
          correct: 1
        },
        {
          time: 150,
          question: 'Which scientist proposed that "all cells come from cells"?',
          options: ['Schleiden', 'Schwann', 'Virchow', 'Pasteur'],
          correct: 2
        }
      ]
    },

    resources: {
      articles: [
        {
          title: 'Historical Timeline of Cell Discovery',
          description: 'From Hooke\'s cork observations to modern cell biology',
          readTime: '10 min',
          type: 'history'
        },
        {
          title: 'Microscopy Techniques Then and Now',
          description: 'Evolution of microscopes and cell observation methods',
          readTime: '7 min',
          type: 'technology'
        }
      ],
      videos: [
        {
          title: 'Virtual Microscopy Lab',
          description: 'Experience historical microscope observations',
          duration: '8 min',
          type: 'virtual-lab'
        },
        {
          title: 'Cell Division Time-lapse',
          description: 'Watch cells reproduce in real-time',
          duration: '4 min',
          type: 'time-lapse'
        }
      ],
      models: [
        {
          title: 'Historical Microscopes',
          description: 'Interactive timeline of microscope development',
          type: 'historical-timeline'
        },
        {
          title: 'Cell Size Comparison',
          description: 'Scale model from atoms to organisms',
          type: 'scale-model'
        }
      ],
      concepts: [
        'Three principles of cell theory',
        'Unicellular vs. multicellular organisms',
        'Cell as the basic unit of life',
        'Cell reproduction and division',
        'Historical development of cell theory',
        'Microscopy and cell observation',
        'Spontaneous generation disproof',
        'Modern applications of cell theory'
      ]
    },

    quiz: [
      {
        question: 'What are the three main principles of cell theory?',
        options: [
          'Cells have DNA, cells reproduce, cells use energy',
          'All living things are made of cells, cells are the basic unit of life, all cells come from pre-existing cells',
          'Cells are small, cells are complex, cells are diverse',
          'Cells have membranes, cells have organelles, cells have nuclei'
        ],
        correct: 1,
        topic: 'Cell Theory - Three Principles',
        followUp: 'Choose one principle and explain why it was revolutionary for its time. What evidence supported this principle and how did it change our understanding of life?'
      },
      {
        question: 'Why was the cell theory important for disproving spontaneous generation?',
        options: [
          'It showed that cells are too complex to form randomly',
          'It demonstrated that all cells come from pre-existing cells',
          'It proved that life requires DNA',
          'It showed that cells need oxygen to survive'
        ],
        correct: 1,
        topic: 'Cell Theory - Spontaneous Generation',
        followUp: 'Describe Pasteur\'s experiment and explain how it provided evidence for the cell theory while disproving spontaneous generation. What was the key insight?'
      }
    ],

    finalReflection: 'Reflect on how the cell theory changed humanity\'s understanding of life. How do the three principles of cell theory apply to your own body? Consider the journey from a single fertilized egg to your current multicellular form.'
  },

  'enzymes': {
    title: 'Enzymes',
    unit: 'Unit 4: Biochemistry',
    description: 'Understanding biological catalysts and how they speed up reactions',
    
    video: {
      title: 'How Enzymes Work',
      duration: 195,
      thumbnail: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 45,
          question: 'What is the main function of enzymes?',
          options: ['Store energy', 'Speed up chemical reactions', 'Build cell walls', 'Transport molecules'],
          correct: 1
        },
        {
          time: 90,
          question: 'What is the "active site" of an enzyme?',
          options: ['Where the enzyme is made', 'The specific region where substrates bind', 'The part that gets used up', 'The energy storage area'],
          correct: 1
        },
        {
          time: 140,
          question: 'What happens to enzyme shape when temperature gets too high?',
          options: ['It becomes more active', 'It denatures and loses function', 'It splits in half', 'Nothing changes'],
          correct: 1
        }
      ]
    },

    resources: {
      articles: [
        {
          title: 'Enzyme Kinetics and Catalysis',
          description: 'Understanding reaction rates and enzyme efficiency',
          readTime: '9 min',
          type: 'biochemistry'
        },
        {
          title: 'Factors Affecting Enzyme Activity',
          description: 'Temperature, pH, concentration, and inhibitors',
          readTime: '7 min',
          type: 'experimental'
        }
      ],
      videos: [
        {
          title: 'Lock and Key vs Induced Fit',
          description: 'Comparing models of enzyme-substrate interaction',
          duration: '6 min',
          type: 'animation'
        },
        {
          title: 'Enzyme Denaturation Demo',
          description: 'Visual demonstration of temperature effects',
          duration: '5 min',
          type: 'experiment'
        }
      ],
      models: [
        {
          title: 'Enzyme-Substrate Complex',
          description: 'Interactive molecular dynamics simulation',
          type: '3d-molecular'
        },
        {
          title: 'Activation Energy Graph',
          description: 'Interactive energy diagram showing catalysis',
          type: 'interactive-graph'
        }
      ],
      concepts: [
        'Active site structure and specificity',
        'Lock and key vs. induced fit models',
        'Activation energy reduction',
        'Enzyme-substrate complex formation',
        'Factors affecting enzyme activity',
        'Competitive and non-competitive inhibition',
        'Enzyme denaturation',
        'Cofactors and coenzymes'
      ]
    },

    quiz: [
      {
        question: 'How do enzymes lower activation energy?',
        options: [
          'By adding heat to the reaction',
          'By providing an alternative reaction pathway',
          'By changing the final products',
          'By being consumed in the reaction'
        ],
        correct: 1,
        topic: 'Enzymes - Catalysis Mechanism',
        followUp: 'Draw or describe the energy diagram for a catalyzed vs. uncatalyzed reaction. Explain what happens at the molecular level when an enzyme binds to its substrate.'
      },
      {
        question: 'What is the difference between competitive and non-competitive inhibition?',
        options: [
          'Competitive inhibitors are permanent, non-competitive are temporary',
          'Competitive inhibitors bind to the active site, non-competitive bind elsewhere',
          'Competitive inhibitors speed up reactions, non-competitive slow them down',
          'There is no difference between them'
        ],
        correct: 1,
        topic: 'Enzymes - Inhibition Mechanisms',
        followUp: 'Explain how each type of inhibition affects enzyme kinetics. Why might cells use non-competitive inhibition as a regulatory mechanism? Give a specific example.'
      }
    ],

    finalReflection: 'Enzymes are essential for life - without them, the chemical reactions in your body would be too slow to sustain life. Describe how enzymes in your digestive system work together to break down a meal. How does enzyme specificity ensure that each step happens in the right order?'
  },

  'prokaryotic-eukaryotic': {
    title: 'Cell Types',
    unit: 'Unit 1: Cells',
    description: 'Understanding the differences between prokaryotic and eukaryotic cells',
    
    video: {
      title: 'Prokaryotic vs Eukaryotic Cells',
      duration: 175,
      thumbnail: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 40,
          question: 'What is the main difference between prokaryotic and eukaryotic cells?',
          options: ['Size difference', 'Presence of a nucleus', 'Number of chromosomes', 'Cell wall composition'],
          correct: 1
        },
        {
          time: 85,
          question: 'Which type of cell is more complex?',
          options: ['Prokaryotic', 'Eukaryotic', 'They are equally complex', 'It depends on the organism'],
          correct: 1
        },
        {
          time: 130,
          question: 'What are examples of prokaryotic organisms?',
          options: ['Plants and animals', 'Bacteria and archaea', 'Fungi and protists', 'Viruses and bacteria'],
          correct: 1
        }
      ]
    },

    resources: {
      articles: [
        {
          title: 'Evolution of Cell Complexity',
          description: 'How eukaryotic cells evolved from prokaryotic ancestors',
          readTime: '8 min',
          type: 'evolution'
        },
        {
          title: 'Bacterial Cell Structure',
          description: 'Detailed look at prokaryotic cell organization',
          readTime: '6 min',
          type: 'structure'
        }
      ],
      videos: [
        {
          title: 'Microscope Comparison',
          description: 'Comparing prokaryotic and eukaryotic cells under a microscope',
          duration: '7 min',
          type: 'microscopy'
        },
        {
          title: 'Cell Membrane Function',
          description: 'How cell membranes work in both cell types',
          duration: '5 min',
          type: 'function'
        }
      ],
      models: [
        {
          title: 'Bacterial Cell Model',
          description: '3D exploration of prokaryotic cell structure',
          type: '3d-model'
        },
        {
          title: 'Animal Cell Model',
          description: '3D exploration of eukaryotic cell structure',
          type: '3d-model'
        }
      ],
      concepts: [
        'Nucleus presence and absence',
        'Membrane-bound organelles',
        'Genetic material organization',
        'Cell size differences',
        'Complexity levels',
        'Examples of each type',
        'Evolutionary relationship',
        'Functional differences'
      ]
    },

    quiz: [
      {
        question: 'Which statement best describes prokaryotic cells?',
        options: [
          'They have a nucleus and membrane-bound organelles',
          'They lack a nucleus but have membrane-bound organelles',
          'They have a nucleus but lack membrane-bound organelles',
          'They lack a nucleus and membrane-bound organelles'
        ],
        correct: 3,
        topic: 'Cell Types - Prokaryotic Characteristics',
        followUp: 'Explain how prokaryotic cells can perform complex functions without compartmentalized organelles. What advantages might this simpler organization provide?'
      },
      {
        question: 'Which organisms are made up of eukaryotic cells?',
        options: [
          'Only animals',
          'Only plants',
          'Animals, plants, fungi, and protists',
          'Only bacteria and archaea'
        ],
        correct: 2,
        topic: 'Cell Types - Eukaryotic Organisms',
        followUp: 'Compare and contrast how different eukaryotic organisms (plants vs animals) use their membrane-bound organelles differently to meet their specific needs.'
      }
    ],

    finalReflection: 'Consider the evolutionary journey from prokaryotic to eukaryotic cells. How did the development of membrane-bound organelles and a nucleus change what life could accomplish? Think about the advantages and disadvantages of each cell type and why both still exist today.'
  },

  'dna-genes': {
    title: 'DNA & Genes',
    unit: 'Unit 2: Genetics',
    description: 'Understanding the structure and function of genetic material',
    
    video: {
      title: 'Introduction to DNA and Genes',
      duration: 190,
      thumbnail: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=1600&h=800&fit=crop&q=80',
      attentionChecks: [
        {
          time: 45,
          question: 'What does DNA stand for?',
          options: ['Deoxyribonucleic Acid', 'Deoxyribose Nucleic Acid', 'Diribonucleic Acid', 'Dynamic Nuclear Acid'],
          correct: 0
        },
        {
          time: 95,
          question: 'What is a gene?',
          options: ['A type of protein', 'A segment of DNA that codes for a trait', 'A chromosome', 'A cell nucleus'],
          correct: 1
        },
        {
          time: 145,
          question: 'How many chromosomes do humans have?',
          options: ['23', '44', '46', '48'],
          correct: 2
        }
      ]
    },

    resources: {
      articles: [
        {
          title: 'DNA Structure Discovery',
          description: 'Watson, Crick, and the double helix',
          readTime: '10 min',
          type: 'history'
        },
        {
          title: 'From Genes to Traits',
          description: 'How genetic information becomes observable characteristics',
          readTime: '8 min',
          type: 'function'
        }
      ],
      videos: [
        {
          title: 'DNA Replication Animation',
          description: 'Step-by-step process of DNA copying',
          duration: '6 min',
          type: 'animation'
        },
        {
          title: 'Chromosome Structure',
          description: 'How DNA is packaged in chromosomes',
          duration: '5 min',
          type: 'structure'
        }
      ],
      models: [
        {
          title: 'DNA Double Helix',
          description: 'Interactive 3D model of DNA structure',
          type: '3d-molecular'
        },
        {
          title: 'Chromosome Karyotype',
          description: 'Human chromosome organization',
          type: 'interactive-diagram'
        }
      ],
      concepts: [
        'DNA double helix structure',
        'Base pairing (A-T, G-C)',
        'Gene definition and function',
        'Chromosome organization',
        'Genetic information storage',
        'DNA replication basics',
        'Relationship between DNA, genes, and traits',
        'Human genetic material (46 chromosomes)'
      ]
    },

    quiz: [
      {
        question: 'What are the four bases found in DNA?',
        options: [
          'A, T, G, C',
          'A, U, G, C',
          'A, T, G, U',
          'A, B, C, D'
        ],
        correct: 0,
        topic: 'DNA - Base Structure',
        followUp: 'Explain the base pairing rules in DNA and why this complementary structure is important for DNA replication and function.'
      },
      {
        question: 'How do genes determine traits?',
        options: [
          'Genes directly become traits',
          'Genes code for proteins that create traits',
          'Genes control brain function only',
          'Genes have no effect on traits'
        ],
        correct: 1,
        topic: 'Genetics - Gene Expression',
        followUp: 'Trace the pathway from a gene to a visible trait. Use an example like eye color or height to explain how genetic information becomes an observable characteristic.'
      }
    ],

    finalReflection: 'DNA has been called the "blueprint of life." Reflect on how the same four bases (A, T, G, C) can create the incredible diversity of life on Earth. How does the sequence of these bases determine everything from your eye color to your blood type? Consider both the universality and uniqueness of genetic codes across all living things.'
  }
};

// Learning Flow Phases
export const PHASES = {
  VIDEO: 'video',
  RESOURCES: 'resources', 
  QUIZ: 'quiz',
  REFLECTION: 'reflection'
};

// Practice topics data for the overview page - reorganized by units
export const practiceTopics = [
  // Unit 1: Cells
  {
    id: 'cellular-respiration',
    title: 'Cellular Respiration',
    unit: 'Unit 1: Cells',
    description: 'How cells convert glucose into ATP through metabolic processes',
    difficulty: 'Intermediate',
    duration: '35 min',
    status: 'available'
  },
  {
    id: 'cell-theory',
    title: 'Cell Theory',
    unit: 'Unit 1: Cells',
    description: 'Three fundamental principles of cellular biology',
    difficulty: 'Beginner',
    duration: '25 min',
    status: 'available'
  },
  {
    id: 'prokaryotic-eukaryotic',
    title: 'Cell Types',
    unit: 'Unit 1: Cells', 
    description: 'Prokaryotic vs Eukaryotic cells',
    difficulty: 'Beginner',
    duration: '30 min',
    status: 'available'
  },
  
  // Unit 2: Genetics
  {
    id: 'dna-genes',
    title: 'DNA & Genes',
    unit: 'Unit 2: Genetics',
    description: 'Genetic material and trait determinants',
    difficulty: 'Intermediate',
    duration: '35 min',
    status: 'available'
  },
  
  // Unit 3: Plant & Animal Structures
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    unit: 'Unit 3: Plant & Animal Structures',
    description: 'Converting sunlight to chemical energy',
    difficulty: 'Intermediate',
    duration: '40 min',
    status: 'available'
  },
  
  // Unit 4: Biochemistry
  {
    id: 'enzymes',
    title: 'Enzymes',
    unit: 'Unit 4: Biochemistry',
    description: 'Understanding biological catalysts',
    difficulty: 'Advanced',
    duration: '45 min',
    status: 'available'
  }
];