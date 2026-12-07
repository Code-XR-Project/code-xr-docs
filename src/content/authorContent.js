// Who built CodeXR. Same shape the previous site used: portrait and bio in one
// card, then three short cards under it.
//
// No URL lives here. `linkKey` resolves against site.links in the section, the
// same convention footerContent uses, so the portfolio address exists in one
// place only.
export const author = {
  eyebrow: 'Author',
  heading: 'Meet the author',
  intro:
    'The developer behind Code-XR, and the idea that turned a Final Degree Project into a VS Code extension.',

  name: 'Adrián Montes Linares',
  portraitAlt: 'Portrait of Adrián Montes Linares, the creator of Code-XR',

  chips: [
    { id: 'education', icon: 'graduation', label: 'Telematics Engineer' },
    { id: 'research', icon: 'code', label: 'Research Technician at URJC' },
    { id: 'location', icon: 'pin', label: 'Spain' },
  ],

  paragraphs: [
    'Telematics Engineer from Universidad Rey Juan Carlos, where I now work as a Research Technician in the Dependentium project (PID2022-139551NB-I00), building tools to analyse dependencies in software projects and repositories. In parallel, I am studying the MSc in Telecommunication Engineering at Universidad Politécnica de Madrid, specialising in Machine Learning and Big Data.',
    'Code-XR started as my Final Degree Project and my first experience with XR technologies. Its research artifact received the Distinguished Artifact Award at IEEE VISSOFT 2025, and I keep developing it as an independent open-source project: since the defence it has gained the dependency graph, the Git history comparison and the project evolution analyses.',
  ],

  actions: [
    { id: 'github', label: 'GitHub', icon: 'github', linkKey: 'authorGithub' },
    { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', linkKey: 'authorLinkedin' },
    { id: 'orcid', label: 'ORCID', icon: 'orcid', linkKey: 'authorOrcid' },
    { id: 'scholar', label: 'Google Scholar', icon: 'scholar', linkKey: 'authorScholar' },
    { id: 'portfolio', label: 'Portfolio', icon: 'globe', linkKey: 'author' },
    { id: 'contact', label: 'Contact', icon: 'mail', linkKey: 'authorEmail', primary: true },
  ],

  highlights: [
    {
      id: 'education',
      icon: 'graduation',
      title: 'Education',
      body: 'Telematics Engineering at URJC, and an MSc in Telecommunication Engineering at UPM focused on Machine Learning and Big Data.',
    },
    {
      id: 'research',
      icon: 'code',
      title: 'Research',
      body: 'Research Technician at URJC in the Dependentium project, analysing dependencies in software projects and repositories.',
    },
    {
      id: 'award',
      icon: 'sparkle',
      title: 'Recognition',
      body: 'Distinguished Artifact Award at IEEE VISSOFT 2025, co-located with ICSME 2025, for the Code-XR artifact.',
    },
  ],
};
