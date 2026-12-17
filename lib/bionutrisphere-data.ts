export type DisciplineId =
  | 'biotechnology'
  | 'food-science'
  | 'microbiology'
  | 'bioinformatics'
  | 'pharmaceutical-sciences'
  | 'data-analysis';

export interface Discipline {
  id: DisciplineId;
  title: string;
  shortTitle: string;
  description: string;
  icon: 'dna' | 'flask' | 'microscope' | 'cpu' | 'pill' | 'chart';
  tint: 'secondary' | 'primary';
}

export interface CourseModule {
  week: string;
  title: string;
  topics: string[];
}

export interface CourseQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  disciplineId: DisciplineId;
  disciplineLabel: string;
  title: string;
  summary: string;
  duration: string;
  level: string;
  format: string;
  certificateEligible: boolean;
  featuredOnHome: boolean;
  imageUrl: string;
  imageAlt: string;
  prerequisites: string;
  outcomes: string[];
  modules: CourseModule[];
  quiz: CourseQuizQuestion[];
}

export interface LearningStep {
  number: string;
  title: string;
  description: string;
  mobileDescription: string;
  icon: 'search' | 'book' | 'check' | 'award';
  targetId: string;
}

export interface Workshop {
  id: string;
  tag: string;
  status: string;
  title: string;
  dateRange: string;
  mobileSchedule: string;
  sessionType: string;
  instructor: string;
  seatsRemaining: number;
  imageUrl: string;
  imageAlt: string;
  agenda: string[];
}

export interface CertificateRecord {
  id: string;
  recipientName: string;
  courseTitle: string;
  completionDate: string;
  discipline: string;
  status: 'Valid';
  assessmentScore: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  isLead?: boolean;
  imageUrl: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  checklist?: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface PolicyDocument {
  id: string;
  title: string;
  updatedAt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const STITCH_IMAGES = {
  heroLab:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTT7Z_nnXjl1N_d2RONtsRpO3vFzbx0bpSEgTzrMh-xwZ52VotjIcatLjHk7hmpBq6r9_juyhnb4yKkd4VNyiaO0PIxTuFpRxxGBHK6eUO9QyaZyQcYbjLBIboNHtcVaI1kA3W88A9NPXP--TLL9tnbbknocte3MRuN4cmmApF464OUW288K0U-YONzfT8g_qy9n2xCwHqTWYrELNHw-lP-Vsb35a0xCjgjoxWi19mdH7uA3SbGfqgD2dsyQ',
  courseFoodSafety:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1y1gbVOxsRZNTMnsrheJFF7LMirOdaRUA06vtaIaqNieSAZlOmjzRZXUFUmBJExatO7P19BX0fCQT0ocivPLRaXTh7RDO0b5OaKVJQlwYU6h0g2nCZmoQ0g8EqS_mpxhomdKwYIzDTNzhqq-RKfbmyA2r8-DFAWXMHTnjJdUmCnJHYR02sS71dB_8DaXyAp9FYEL2H7Mv0UAwGeKP_1cjWZhQsdC-O4nJN8BAoXnEIU7u2xMbcCp3oBj61ms',
  courseBioinformatics:
    'https://lh3.googleusercontent.com/aida/ALJJyrD11NQhZ73kn7yHZeF3Qk-4dj-l-2vGFvxmA9XjJ90NBedVhj2eNLhk8bsNCYQejj07v-WnfLKbe5mbgrSk2kv-LkNjaqjPlJQTWSM3SvITVVOP0g3RI0XF7UzV8oeZIOwF9V5J1sEdTxf5UHy1B5mB0OhTz1tkPiF8Aau7GH5sUdW1khrVGrMpkhyNK5x0miPAwB1cgKb6zMM2YjY4_80FAPsys4atWgfd1tyLGROR-NZhpeP30YU6pwKCiszurQo',
  courseMolecularBiology:
    'https://lh3.googleusercontent.com/aida/ALJJyrB9YWAoMpJ7ISs0JgzX4Mbbo6ilEgwh3XLg6-_SEV_8aJqCEcl6OK7jyudCQWNprpPVM-fsbjW_VJGY5JTJ2296NNmCWdsjBR2Z0qm4s20sJ7-jHUqNqru-h7ipEg9GZPiclPSHfERIz0LBabsmjqdpLMV_Lmn8vudaH_XuWLUVZtS_1YT8CVn5PzGwgb0LkL8YsYofBpcuEVHXLsjlfynh75bSIxIru_QHrPVkneiNJ0SIYiaIIW4FRyFlNtStUUYEJ5g',
  courseDataAnalysis:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSFs4RvTFfXoQtTH432osj1ikq4fQqYKRiqXJmgjforSHf96LB7U9j8jf1XuTgNvQ0uUp_vmLBCKwfL4CkyXRdJBmm5DXtqu9YCK1PMOntQsxu4Wa1urEmqc08ppHwYQLpWLsgEACsw5WQo9Oa78SNyhd90InA63aZ4SB_D8Ud084HNlWfk7sheNW_R71i1BpX9R8ar4_5a7DCIbCIApsfIMXbWw6ZusJyoQNTTP88f0Fd48RV_6QiN0f4EjNZ',
  aboutDiscussion:
    'https://lh3.googleusercontent.com/aida/ALJJyrCfIUXGvQ_vNLcgoQs9RWKq_dPseCvSqpos3SwUG-KQiWQbjOXHDlQgF7XG_py7nJpKOi4iWOhG-C8rSNGuatnSoY8eo7vDDoFxzQiyB0dRQVtF3r7LCKYQTCmlROJSkXV6NWcVhABzIcLWuDd6p4Gz_DozsCpiPCQNoC0nkRdxWhAKl2OFatUPItgh5ejHCFgGlKk9IEYkowTRL6WSHDX43CCInoLsTkRXpYaIk25VY05e6GByNQPB7bOrQW3Vgai-Ik_f',
  workshopSeminar:
    'https://lh3.googleusercontent.com/aida/ALJJyrAI4T_OU9ug0cszd_n6TjH6CEgrq85MWLlRjdMKwrsnmQyTD_gRyZ4NZo2YuPazjcDAJ4gegUiIBF5pSyqsJBsVctau3yqvalAaYMbpx0cXPamytE1lxMK3gqt_vyjOhzQy_pbwswOKFV5RJlva4u3l6jgrIhbzI4xlBC179UZUZ9DK9SctI-3tRyqk9lPmnVjEwRXymhuQyR557C8f8yGIC9kSi7NfCDY2j2WHX4i2YiqL2Y9lLQ6IeCIb',
  articleCareers:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNpRIkFsbaoADQWViyPV09PmobxbTur8JREiS13TIn0G_mXg6gU1TKz5nzM9XGiTp50fB0SNT8nl8XOKaCtDv6WiemuZ55-iBwHtmsFpEfMq57vnKJQKoqgBvnigOnWSodfGSVHRmccqFij2o06GtLwBlL7fN-PPhJACGMPm9Wmybmv_Q5R4sgJ5lCKUOH996VZ6DlNk_ifJXT3DHiGjvDiKhI28_zWZC8_HgLEfdxuuvaUDWv61S3qq4',
  articleMicrobiology:
    'https://lh3.googleusercontent.com/aida/ALJJyrAkJBwgC-_1rEpCZ6mGQMdpNQeBG6yucCORj0iAIFolkk5Fl5jZ7CI1sA5vh3WYZ-eFwnvG1hU8qbMSYO1EHyjG1hNgiycIyiJptaznNudSjJmNVDGXQakqtlWwqjgO4VRIuj9hJBvY5z3HWjUYWNSv3y1Y213IbGti0TwxBeIYZOSDbGRhWXb-2NzV--6CFJGFbJTjpedmx8JanjPwydbZDcIwV54xzYhThAp8I5i_oYHU2qQrLNgr9KgZY3Vr0Q',
  articleResearchMethods:
    'https://lh3.googleusercontent.com/aida/ALJJyrCR3cRlYqH3E8-Y6MsIPPfp9wnuHNmAYzfuFBW4-vbUraxHEGHPj3tDrMItlffS3QyHlVzt1HcAwlnm8Zp30N_9JBl8zbgZcGwdqXHapaHpe0Tla9SWdTajDBFWv9WT01hHObGFRLoZV-JGTpnoPFD57awL0eMfu3nUlHEDOtVhpgb5xbQwWnbxejwDqWXKX9HBevVlr7j1_JI1ctN-9BuEeJv5Oy0FQjNMz6azJsNbkiuC4xA7WkKUkoJRTHlFJ-kZl9c',
} as const;

export const DISCIPLINES: Discipline[] = [
  {
    id: 'biotechnology',
    title: 'Biotechnology',
    shortTitle: 'Biotechnology',
    description:
      'Molecular biology, recombinant DNA techniques, and bioprocess fundamentals.',
    icon: 'dna',
    tint: 'secondary',
  },
  {
    id: 'food-science',
    title: 'Food Science & Technology',
    shortTitle: 'Food Science',
    description:
      'Food safety systems, HACCP, preservation chemistry, and quality assurance.',
    icon: 'flask',
    tint: 'secondary',
  },
  {
    id: 'microbiology',
    title: 'Microbiology',
    shortTitle: 'Microbiology',
    description:
      'Aseptic handling, microbial characterization, and diagnostic culture workflows.',
    icon: 'microscope',
    tint: 'secondary',
  },
  {
    id: 'bioinformatics',
    title: 'Bioinformatics',
    shortTitle: 'Bioinformatics',
    description:
      'Sequence alignment, biological databases, and computational genomics tools.',
    icon: 'cpu',
    tint: 'primary',
  },
  {
    id: 'pharmaceutical-sciences',
    title: 'Pharmaceutical Sciences',
    shortTitle: 'Pharma Sciences',
    description:
      'Formulation principles, regulatory documentation, and analytical quality control.',
    icon: 'pill',
    tint: 'primary',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis & Research Skills',
    shortTitle: 'Data Analysis',
    description:
      'Experimental design, statistical analysis in Excel, and scientific reporting.',
    icon: 'chart',
    tint: 'primary',
  },
];

export const COURSES: Course[] = [
  {
    id: 'fsqm-101',
    disciplineId: 'food-science',
    disciplineLabel: 'Food Science & Technology',
    title: 'Fundamentals of Food Safety & Quality Management',
    summary:
      'Examine hazard analysis, critical control points (HACCP), hygiene protocols, and documentation practices used in modern food quality laboratories.',
    duration: '6 Weeks',
    level: 'Foundational',
    format: 'Self-Paced + Case Study',
    certificateEligible: true,
    featuredOnHome: true,
    imageUrl: STITCH_IMAGES.courseFoodSafety,
    imageAlt:
      'Food science quality testing laboratory bench with sample flasks and analytical balance',
    prerequisites: 'Open to undergraduate students and graduates in Food Science, Life Sciences, or Microbiology.',
    outcomes: [
      'Construct a 7-principle HACCP hazard analysis matrix for a dairy or beverage line.',
      'Differentiate prerequisite programs (PRPs), Good Manufacturing Practices (GMP), and critical control points.',
      'Draft audit-ready sanitation SOPs and corrective action logs for food QA labs.',
    ],
    modules: [
      {
        week: 'Weeks 1–2',
        title: 'Biological, Chemical & Physical Hazards in Food Systems',
        topics: [
          'Pathogen growth kinetics and water activity thresholds',
          'Allergen cross-contact prevention and zoning',
          'Prerequisite programs and GMP sanitation checklists',
        ],
      },
      {
        week: 'Weeks 3–4',
        title: 'HACCP Plan Design & Critical Limits',
        topics: [
          'Process flow diagram verification and CCP decision trees',
          'Thermal pasteurization & cold-chain monitoring logs',
          'Deviation handling and root-cause corrective actions',
        ],
      },
      {
        week: 'Weeks 5–6',
        title: 'ISO 22000 & Quality Laboratory Documentation',
        topics: [
          'Internal audit preparation and traceability records',
          'Applied Case Study: Beverage bottling line QA review',
          'Final Capstone Assessment (75% passing threshold)',
        ],
      },
    ],
    quiz: [
      {
        question:
          'Which step represents the primary purpose of establishing a Critical Limit at a Critical Control Point (CCP)?',
        options: [
          'To define a measurable boundary separating acceptable from unacceptable safety performance',
          'To replace standard employee hygiene training',
          'To calculate quarterly laboratory equipment depreciation',
        ],
        correctIndex: 0,
        explanation:
          'A Critical Limit (such as minimum pasteurization temperature or pH ceiling) is an objective, measurable criterion that must be met at each CCP to control a food safety hazard.',
      },
      {
        question:
          'Before conducting a formal HACCP hazard analysis, which foundational programs must already be operating?',
        options: [
          'Marketing labeling approvals',
          'Prerequisite Programs (PRPs) such as GMP and SSOPs',
          'International patent filings',
        ],
        correctIndex: 1,
        explanation:
          'Prerequisite Programs (including Good Manufacturing Practices and Sanitation Standard Operating Procedures) provide the baseline environmental and operational conditions required for an effective HACCP plan.',
      },
    ],
  },
  {
    id: 'binf-102',
    disciplineId: 'bioinformatics',
    disciplineLabel: 'Bioinformatics',
    title: 'Introduction to Bioinformatics',
    summary:
      'Navigate biological sequence databases, perform pairwise and multiple alignments, and interpret protein structure records for research projects.',
    duration: '5 Weeks',
    level: 'Beginner',
    format: 'Guided Exercises',
    certificateEligible: true,
    featuredOnHome: true,
    imageUrl: STITCH_IMAGES.courseBioinformatics,
    imageAlt:
      'University student analyzing biological sequence data on a laptop in a quiet study space',
    prerequisites: 'Basic familiarity with DNA, RNA, and amino acid nomenclature.',
    outcomes: [
      'Retrieve, filter, and annotate nucleotide and protein records from NCBI GenBank and UniProt.',
      'Configure BLAST parameters (E-value, scoring matrices) and evaluate alignment significance.',
      'Inspect 3D macromolecular PDB structures and identify conserved catalytic domains.',
    ],
    modules: [
      {
        week: 'Weeks 1–2',
        title: 'Primary Sequence Repositories & File Formats',
        topics: [
          'Navigating NCBI Entrez, RefSeq, and UniProtKB',
          'Reading FASTA, GenBank, and GFF3 annotation syntax',
          'Sequence quality verification and ORF identification',
        ],
      },
      {
        week: 'Weeks 3–4',
        title: 'Pairwise & Multiple Sequence Alignment',
        topics: [
          'Needleman-Wunsch vs. Smith-Waterman alignment logic',
          'Running BLASTn / BLASTp and interpreting E-values',
          'Multiple sequence alignment with Clustal Omega and phylogenetic trees',
        ],
      },
      {
        week: 'Week 5',
        title: 'Protein Domains & Structural Visualization',
        topics: [
          'Pfam domain architecture and motif scanning',
          'Exploring PDB crystal structures and active-site residues',
          'Guided Capstone Exercise & Assessment',
        ],
      },
    ],
    quiz: [
      {
        question:
          'When evaluating a BLASTp search result, what does a very low E-value (for example, 1e-45) indicate?',
        options: [
          'The match is likely random background noise',
          'The sequence similarity is highly unlikely to have occurred by chance',
          'The query sequence contains sequencing adapter errors',
        ],
        correctIndex: 1,
        explanation:
          'The Expect value (E-value) estimates the number of hits one can expect to see by chance in a database of a given size; values near zero indicate strong statistical significance.',
      },
    ],
  },
  {
    id: 'molb-201',
    disciplineId: 'biotechnology',
    disciplineLabel: 'Biotechnology',
    title: 'Molecular Biology Essentials',
    summary:
      'Build clarity on nucleic acid extraction, PCR assay design, gel electrophoresis interpretation, and reproducible laboratory documentation.',
    duration: '8 Weeks',
    level: 'Intermediate',
    format: 'Modular + Assessment',
    certificateEligible: true,
    featuredOnHome: true,
    imageUrl: STITCH_IMAGES.courseMolecularBiology,
    imageAlt:
      'Gloved hands using a micropipette with microcentrifuge tubes in a molecular biology laboratory',
    prerequisites: 'Introductory cell biology or undergraduate coursework in biotechnology.',
    outcomes: [
      'Troubleshoot silica-column and phenol-chloroform nucleic acid extractions using A260/A280 ratios.',
      'Design specific forward and reverse PCR primers while minimizing primer-dimer formation.',
      'Diagnose agarose gel artifacts and maintain reproducible molecular lab notebooks.',
    ],
    modules: [
      {
        week: 'Weeks 1–2',
        title: 'Nucleic Acid Extraction & Spectrophotometric QC',
        topics: [
          'Cell lysis chemistry, RNase treatment, and silica binding',
          'Evaluating A260/A280 and A260/A230 purity ratios',
          'Dilution math and master-mix pipetting accuracy',
        ],
      },
      {
        week: 'Weeks 3–5',
        title: 'PCR Assay Design & Optimization',
        topics: [
          'Primer Tm calculations, GC clamp rules, and specificity checks',
          'Thermal cycler gradient optimization and MgCl2 titration',
          'Positive, no-template (NTC), and internal controls',
        ],
      },
      {
        week: 'Weeks 6–8',
        title: 'Electrophoresis, Cloning Logic & Lab Notebooks',
        topics: [
          'Agarose percentage selection and DNA ladder sizing',
          'Restriction digestion mapping and Gibson/ligation basics',
          'Standardized protocol logging and final assessment',
        ],
      },
    ],
    quiz: [
      {
        question:
          'An extracted DNA sample records an A260/A280 ratio of 1.45. What is the most likely issue?',
        options: [
          'Residual protein or phenol contamination in the eluate',
          'Excessively pure double-stranded DNA',
          'The agarose gel percentage was too high',
        ],
        correctIndex: 0,
        explanation:
          'Pure DNA typically shows an A260/A280 ratio near 1.8. Values substantially below 1.8 indicate protein, phenol, or guanidine carryover.',
      },
    ],
  },
  {
    id: 'data-104',
    disciplineId: 'data-analysis',
    disciplineLabel: 'Data Analysis & Research Skills',
    title: 'Research Data Analysis with Excel',
    summary:
      'Organize raw experimental observations, calculate descriptive statistics, run t-tests and ANOVA, and prepare publication-ready figures.',
    duration: '4 Weeks',
    level: 'Beginner',
    format: 'Practical Datasets',
    certificateEligible: true,
    featuredOnHome: true,
    imageUrl: STITCH_IMAGES.courseDataAnalysis,
    imageAlt:
      'Academic desk with a laptop displaying structured experimental data tables beside a bound lab notebook',
    prerequisites: 'No prior coding required; basic familiarity with spreadsheets.',
    outcomes: [
      'Structure messy lab bench sheets into tidy, machine-readable experimental tables.',
      'Calculate mean, SD, SEM, and confidence intervals using dynamic Excel formulas.',
      'Select and run independent t-tests and one-way ANOVA with clear error-bar charts.',
    ],
    modules: [
      {
        week: 'Week 1',
        title: 'Tidy Experimental Data Architecture',
        topics: [
          'Variable naming conventions and metadata sheets',
          'Handling missing replicates and units consistently',
          'PivotTables for multi-factor assay summaries',
        ],
      },
      {
        week: 'Weeks 2–3',
        title: 'Descriptive Statistics & Hypothesis Testing',
        topics: [
          'SD vs. SEM: when to report each in scientific figures',
          'Student’s t-test assumptions and p-value interpretation',
          'One-way ANOVA with post-hoc comparison logic',
        ],
      },
      {
        week: 'Week 4',
        title: 'Publication-Grade Chart Formatting',
        topics: [
          'Calibrating standard curves and R-squared regression checks',
          'Designing colorblind-safe bar/scatter plots with error bars',
          'Dataset Capstone & Assessment',
        ],
      },
    ],
    quiz: [
      {
        question:
          'When comparing enzyme activity across four different pH buffer treatments at once, which test is more appropriate than running six separate t-tests?',
        options: [
          'One-way ANOVA followed by a post-hoc test',
          'A single paired t-test between the highest and lowest groups',
          'Calculating only the grand median',
        ],
        correctIndex: 0,
        explanation:
          'Running multiple pairwise t-tests inflates the Type I (false-positive) error rate; one-way ANOVA tests overall group differences while controlling family-wise error.',
      },
    ],
  },
  {
    id: 'micr-105',
    disciplineId: 'microbiology',
    disciplineLabel: 'Microbiology',
    title: 'Diagnostic Microbiology & Aseptic Culture Workflows',
    summary:
      'Master aseptic transfer techniques, selective media preparation, Gram staining interpretation, and colony-forming unit (CFU) enumeration.',
    duration: '6 Weeks',
    level: 'Foundational',
    format: 'Self-Paced + Lab Guides',
    certificateEligible: true,
    featuredOnHome: false,
    imageUrl: STITCH_IMAGES.articleMicrobiology,
    imageAlt:
      'Precision optical microscope and prepared glass slides on a clean laboratory table',
    prerequisites: 'Introductory biology background.',
    outcomes: [
      'Execute contamination-free serial dilutions and spread/pour plate CFU counts.',
      'Select differential and selective media for common bacterial taxa.',
      'Document Gram reaction morphology and biochemical confirmation tests accurately.',
    ],
    modules: [
      {
        week: 'Weeks 1–2',
        title: 'Biosafety & Aseptic Workstation Discipline',
        topics: [
          'Biosafety cabinet airflow and laminar hood setup',
          'Media sterilization validation and autoclave tape checks',
          'Loop flaming and sterile pipette handling',
        ],
      },
      {
        week: 'Weeks 3–4',
        title: 'Culture Isolation & CFU Enumeration',
        topics: [
          'Four-quadrant streak plating for single colonies',
          '10-fold serial dilution math and countable plate ranges (30–300 CFU)',
          'MacConkey, MSA, and blood agar differential interpretation',
        ],
      },
      {
        week: 'Weeks 5–6',
        title: 'Microscopy & Biochemical Identification',
        topics: [
          'Gram staining timing and decolorization controls',
          'Catalase, oxidase, and IMViC decision workflows',
          'Module Quiz & Case Assessment',
        ],
      },
    ],
    quiz: [
      {
        question:
          'Why is the decolorization step (ethanol/acetone) considered the most critical stage of a Gram stain?',
        options: [
          'Over-decolorizing can strip crystal violet from Gram-positive cells, causing false Gram-negative results',
          'It permanently sterilizes the microscope slide',
          'It replaces the need for safranin counterstain',
        ],
        correctIndex: 0,
        explanation:
          'Excessive alcohol exposure disrupts the thick peptidoglycan layer of Gram-positive bacteria, causing them to lose the primary stain and appear pink.',
      },
    ],
  },
  {
    id: 'phar-202',
    disciplineId: 'pharmaceutical-sciences',
    disciplineLabel: 'Pharmaceutical Sciences',
    title: 'Pharmaceutical Quality Control & GMP Documentation',
    summary:
      'Understand Good Manufacturing Practice (GMP) documentation, dissolution testing logic, stability protocols, and analytical method validation.',
    duration: '6 Weeks',
    level: 'Intermediate',
    format: 'Case Study + Assessment',
    certificateEligible: true,
    featuredOnHome: false,
    imageUrl: STITCH_IMAGES.articleCareers,
    imageAlt:
      'Modern life science laboratory bench with analytical instrumentation and notebooks',
    prerequisites: 'Undergraduate study in Pharmacy, Chemistry, or Biotechnology.',
    outcomes: [
      'Apply ALCOA+ data integrity principles to analytical QC logbooks.',
      'Interpret ICH stability testing conditions and shelf-life trending.',
      'Review analytical validation parameters: specificity, linearity, accuracy, and precision.',
    ],
    modules: [
      {
        week: 'Weeks 1–2',
        title: 'GMP Foundations & ALCOA+ Data Integrity',
        topics: [
          'Batch manufacturing records (BMR) and SOP lifecycle',
          'Attributable, legible, contemporaneous, original, accurate logs',
          'Out-of-Specification (OOS) investigation triage',
        ],
      },
      {
        week: 'Weeks 3–4',
        title: 'Analytical QC & Dissolution Workflows',
        topics: [
          'UV-Vis and HPLC assay calibration standards',
          'Tablet disintegration, friability, and dissolution profiles',
          'System suitability criteria before sample injection',
        ],
      },
      {
        week: 'Weeks 5–6',
        title: 'Stability Studies & Regulatory Audits',
        topics: [
          'ICH Q1A accelerated vs. real-time stability chambers',
          'Change control and CAPA documentation',
          'Final Assessment & Certificate Eligibility',
        ],
      },
    ],
    quiz: [
      {
        question:
          'Under ALCOA+ data integrity standards, how should a handwritten recording mistake in a laboratory logbook be corrected?',
        options: [
          'Draw a single line through the error, write the correction, initial, date, and state the reason',
          'Use correction fluid or tear out the page so the logbook looks neat',
          'Erase the pencil entry completely',
        ],
        correctIndex: 0,
        explanation:
          'GMP audit trails require original entries to remain legible; single-line strike-throughs with initials, date, and reason preserve full traceability.',
      },
    ],
  },
];

export const LEARNING_STEPS: LearningStep[] = [
  {
    number: '01',
    title: 'Discover a Course',
    description:
      'Select a discipline and review clear prerequisites, syllabus modules, and learning outcomes before enrolling.',
    mobileDescription:
      'Review syllabus modules, prerequisites, and learning outcomes.',
    icon: 'search',
    targetId: 'featured-courses',
  },
  {
    number: '02',
    title: 'Learn Through Structured Content',
    description:
      'Work through sequenced lessons, scientific readings, and applied laboratory or dataset case studies.',
    mobileDescription:
      'Progress through sequenced lessons and applied case studies.',
    icon: 'book',
    targetId: 'featured-courses',
  },
  {
    number: '03',
    title: 'Complete Your Assessment',
    description:
      'Demonstrate conceptual understanding and practical application through structured module assessments.',
    mobileDescription:
      'Verify conceptual understanding with structured assessments.',
    icon: 'check',
    targetId: 'featured-courses',
  },
  {
    number: '04',
    title: 'Earn Your Course Completion Certificate',
    description:
      'Receive a BioNutriSphere completion certificate with a unique Certificate ID verifiable online.',
    mobileDescription:
      'Receive a verifiable BioNutriSphere completion certificate.',
    icon: 'award',
    targetId: 'verify-certificate',
  },
];

export const UPCOMING_WORKSHOPS: Workshop[] = [
  {
    id: 'ws-2026-01',
    tag: 'Sample Workshop',
    status: 'Registration Open',
    title:
      'Applied Quality Control & Microbiological Testing in Food Laboratories',
    dateRange: 'Saturday, 24 Jan 2026 · 10:00 AM – 1:00 PM IST',
    mobileSchedule: 'Sat, 24 Jan 2026 · 10:00 AM IST · Live Session',
    sessionType: 'Live Interactive Session',
    instructor: 'Dr. Meera Subramanian · Food Quality & Microbiology Advisor',
    seatsRemaining: 24,
    imageUrl: STITCH_IMAGES.workshopSeminar,
    imageAlt:
      'University seminar workshop with Indian life science students taking notes',
    agenda: [
      '10:00 – 10:45 IST: Designing sampling plans for microbial testing (ISO 6887 overview)',
      '10:45 – 11:45 IST: Interpreting plate counts, presumptive coliforms, and false positives',
      '11:45 – 12:30 IST: Out-of-limit documentation and corrective action walk-through',
      '12:30 – 13:00 IST: Live Q&A and career pathway guidance for QA trainees',
    ],
  },
];

export const CERTIFICATE_RECORDS: CertificateRecord[] = [
  {
    id: 'BNS-2026-FSQM-0104',
    recipientName: 'Ananya Sharma',
    courseTitle: 'Fundamentals of Food Safety & Quality Management',
    completionDate: '12 March 2026',
    discipline: 'Food Science & Technology',
    status: 'Valid',
    assessmentScore: '92% (Distinction)',
  },
  {
    id: 'BNS-2026-BINF-0218',
    recipientName: 'Rohan Deshmukh',
    courseTitle: 'Introduction to Bioinformatics',
    completionDate: '28 February 2026',
    discipline: 'Bioinformatics',
    status: 'Valid',
    assessmentScore: '88% (Pass)',
  },
  {
    id: 'BNS-2026-MOLB-0309',
    recipientName: 'Priya Nair',
    courseTitle: 'Molecular Biology Essentials',
    completionDate: '04 April 2026',
    discipline: 'Biotechnology',
    status: 'Valid',
    assessmentScore: '95% (Distinction)',
  },
  {
    id: 'BNS-2026-DATA-0412',
    recipientName: 'Karthik Rajendran',
    courseTitle: 'Research Data Analysis with Excel',
    completionDate: '19 March 2026',
    discipline: 'Data Analysis & Research Skills',
    status: 'Valid',
    assessmentScore: '90% (Distinction)',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'careers-qa-regulatory',
    category: 'Life Science Careers',
    title:
      'Transitioning from University Biology to Quality Assurance & Regulatory Roles',
    summary:
      'A practical breakdown of documentation standards, laboratory compliance habits, and foundational skills valued in food and biopharma teams.',
    date: '10 Dec 2026',
    readTime: '6 min read',
    isLead: true,
    imageUrl: STITCH_IMAGES.articleCareers,
    imageAlt:
      'Modern life science laboratory bench with optical microscopes in soft morning light',
    sections: [
      {
        heading: 'Why Academic Lab Habits Differ from Regulated QA Environments',
        body: 'In university practicals, success is often measured by getting a clean experimental result once. In industrial food and biopharma Quality Assurance, success is measured by traceability, repeatability, and knowing how to document a deviation without altering historical records.',
      },
      {
        heading: 'Three Core Competencies Hiring Managers Screen For',
        body: 'Graduates entering QA or Regulatory Affairs stand out when they demonstrate familiarity with Good Documentation Practices (ALCOA+), hazard analysis frameworks such as HACCP or ISO 22000, and structured root-cause investigation rather than memorizing textbook pathways alone.',
      },
      {
        heading: 'Building Verifiable Evidence Before Your First Interview',
        body: 'Translate academic thesis work into concise technical briefs: describe the analytical method you validated, the controls you included, and how you checked calibration drift or data integrity.',
      },
    ],
  },
  {
    id: 'aseptic-technique-checklist',
    category: 'Microbiology & Lab Practice',
    title: 'Aseptic Technique Checklist for Undergraduate Research Labs',
    summary:
      'Core habits that prevent culture contamination and improve experimental reproducibility.',
    date: '02 Dec 2026',
    readTime: '5 min read',
    imageUrl: STITCH_IMAGES.articleMicrobiology,
    imageAlt:
      'Precision optical microscope and prepared glass slides on a clean laboratory table',
    sections: [
      {
        heading: 'Discipline Before Opening Any Culture Tube',
        body: 'Over 70% of recurring contamination in teaching and undergraduate project laboratories traces back to hurried workspace preparation, cluttered biosafety cabinets, or uncapped media left near airflow obstructions.',
      },
      {
        heading: 'Interactive Bench Preparation Checklist',
        body: 'Use the interactive verification checklist below before beginning serial dilutions, streak plating, or broth inoculations.',
      },
    ],
    checklist: [
      'Disinfect bench surface with 70% v/v ethanol and allow full contact drying time.',
      'Pre-label all agar plates (bottom dish, never lid) with organism, media, date, and initials.',
      'Verify laminar airflow / biosafety cabinet sash height and clear front intake grilles.',
      'Flame inoculating loop from base to tip until glowing orange; allow 10–15 seconds cooling before touching colonies.',
      'Flame bottle and test-tube necks briefly when opening and immediately before recapping.',
      'Keep sterile pipette tips and agar lids tilted downward—never place lids face-down on the bench.',
    ],
  },
  {
    id: 'structuring-experimental-data',
    category: 'Research Methodology',
    title: 'Structuring Experimental Data Before Running Statistical Tests',
    summary:
      'How clean variable naming and tidy spreadsheets save hours during thesis analysis.',
    date: '21 Nov 2026',
    readTime: '7 min read',
    imageUrl: STITCH_IMAGES.articleResearchMethods,
    imageAlt:
      'Open scientific research notebook with neat handwritten notes and laboratory glassware',
    sections: [
      {
        heading: 'The One-Observation-Per-Row Principle',
        body: 'Merged header cells, color-coded cell highlights used in place of categorical columns, and mixed units inside numeric cells ("12 mg/mL") break pivot tables and statistical software. Keep one variable per column and one observation per row.',
      },
      {
        heading: 'Separate Raw Data from Summary Calculations',
        body: 'Always maintain an immutable Raw_Data worksheet and perform transformations, outlier checks, and ANOVA summaries on linked analysis tabs so original bench readings remain auditable.',
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who can join the courses?',
    answer:
      'Undergraduate and postgraduate students, recent graduates, aspiring researchers, and early-career professionals in biotechnology, food science, microbiology, pharmacy, and allied life sciences.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question: 'How are courses delivered?',
    answer:
      'Courses combine structured self-paced modules, curated scientific readings, practical case exercises, and scheduled live interactive workshops.',
  },
  {
    id: 'faq-3',
    question: 'Are assessments included?',
    answer:
      'Yes. Eligible courses include module quizzes or applied case assessments to verify understanding before a completion certificate is issued.',
  },
  {
    id: 'faq-4',
    question: 'How are certificates issued?',
    answer:
      'Upon completing all required modules and passing the course assessment, learners receive a digital BioNutriSphere Course Completion Certificate with a unique Certificate ID.',
  },
  {
    id: 'faq-5',
    question: 'How can certificates be verified?',
    answer:
      'Anyone can enter the Certificate ID on our Certificate Verification section to confirm the recipient’s name, course title, completion date, and verification status.',
  },
  {
    id: 'faq-6',
    question: 'How can students contact the team?',
    answer:
      'Learners can reach the BioNutriSphere team directly through the Official Contact Form for course inquiries, workshop questions, or certificate support.',
  },
];

export const POLICY_DOCUMENTS: Record<string, PolicyDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: '1. Learner Data Collected',
        body: 'BioNutriSphere collects only information voluntarily submitted for course enrollment, workshop registration, inquiry responses, and certificate issuance (name, email address, academic affiliation, and assessment completion status).',
      },
      {
        heading: '2. Local Session Preferences',
        body: 'Progress tracking and saved sample course selections in this web preview are stored locally in your browser storage and are never sold or shared with third-party advertisers.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: '1. Educational Use',
        body: 'All syllabi, datasets, study guides, and workshop materials on BioNutriSphere are provided strictly for personal educational and professional skill-building purposes.',
      },
      {
        heading: '2. Academic Integrity',
        body: 'Learners completing assessments for certificate eligibility agree to submit their own work and refrain from falsifying certificate identifiers.',
      },
    ],
  },
  certificate: {
    id: 'certificate',
    title: 'Certificate Policy',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: '1. Independent Issuance Scope',
        body: 'BioNutriSphere Course Completion Certificates confirm completion of structured learning modules and assessments offered by BioNutriSphere. They do not imply government recognition, university degree accreditation, or statutory clinical licensing.',
      },
      {
        heading: '2. Public Verification',
        body: 'Each issued certificate carries a unique alphanumeric Certificate ID (e.g., BNS-2026-FSQM-0104) verifiable through the online verification registry.',
      },
    ],
  },
  refund: {
    id: 'refund',
    title: 'Refund Policy',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: '1. Sample & Open Learning Modules',
        body: 'Illustrative sample courses and open study guides carry zero fees. For scheduled paid live workshops, full cancellation refunds are processed when requested at least 48 hours prior to session start.',
      },
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    title: 'Independent Educational Initiative Disclaimer',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: '1. Illustrative Content Notice',
        body: 'BioNutriSphere is an independent educational initiative. Sample courses, workshops, and certificate records displayed on this platform are illustrative demonstrations of curriculum standards and verification workflows.',
      },
      {
        heading: '2. Documentary Photography',
        body: 'Laboratory and study photographs shown across this interface provide editorial context and do not represent BioNutriSphere’s physical facilities or permanent faculty.',
      },
    ],
  },
};
