window.portfolioContent = {
  skills: [
    { number: '01', title: 'Infrastructure & Virtualisation', description: 'Administration d’environnements Linux, virtualisation et gestion des ressources d’infrastructure.' },
    { number: '02', title: 'Infrastructure as Code', description: 'Provisionnement reproductible avec Terraform et configuration automatisée avec Ansible.' },
    { number: '03', title: 'Conteneurs & Orchestration', description: 'Construction et gestion d’images Docker, déploiement et orchestration avec Kubernetes.' },
    { number: '04', title: 'CI/CD & Automatisation', description: 'Conception de pipelines GitLab CI/CD pour automatiser les étapes de validation, construction et déploiement.' },
    { number: '05', title: 'DevSecOps & Supply Chain', description: 'Signature et vérification d’images avec Cosign, analyse de vulnérabilités et génération de SBOM.' },
    { number: '06', title: 'Cloud & Réseaux', description: 'Premières pratiques sur AWS et Google Cloud Platform, avec des bases en réseaux et accès distants sécurisés.' }
  ],
  technologies: [
    'Linux / Ubuntu Server', 'Proxmox', 'Terraform', 'Ansible', 'Docker', 'Kubernetes',
    'GitLab CI/CD', 'Git', 'Harbor', 'Cosign', 'SBOM', 'AWS', 'GCP', 'SSH'
  ],
  projects: [
    {
      index: 'PROJECT_02',
      type: 'Projet personnel',
      title: 'TaskFlow · Application collaborative',
      description: 'Prototype d’application de gestion de tâches et de projets, utilisé comme support applicatif pour explorer les besoins de livraison et d’exploitation d’un service.',
      technologies: ['Node.js', 'TypeScript', 'React', 'MySQL', 'Docker']
    },
    {
      index: 'PROJECT_03',
      type: 'Systèmes & déploiement',
      title: 'Environnements conteneurisés',
      description: 'Pratique du packaging et de l’exécution de services avec Docker et Docker Compose, ainsi que de leur déploiement dans un environnement Kubernetes.',
      technologies: ['Docker', 'Docker Compose', 'Kubernetes', 'Linux']
    }
  ],
  experience: [
    {
      period: 'JUIN – NOVEMBRE 2026',
      category: 'EXPÉRIENCE PROFESSIONNELLE',
      title: 'Stage · DevOps & Administration systèmes et réseaux',
      place: 'IBONIA',
      description: 'Expérience orientée vers les pratiques DevOps, l’administration des systèmes et des réseaux, et l’automatisation des environnements.'
    },
    {
      period: 'SEPTEMBRE – NOVEMBRE 2024',
      category: 'EXPÉRIENCE PROFESSIONNELLE',
      title: 'Stage · Développement & pratiques CI/CD',
      place: 'Canal+ Madagascar',
      description: 'Participation à des travaux autour d’une application de gestion de stock et découverte des pratiques d’intégration et de livraison continues.'
    },
    {
      period: 'OCTOBRE – NOVEMBRE 2023',
      category: 'EXPÉRIENCE PROFESSIONNELLE',
      title: 'Stage · Développement Web',
      place: 'Entreprendre À Madagascar',
      description: 'Première expérience professionnelle en développement Web, notamment avec Flask, HTML et CSS.'
    }
  ],
  education: [
    { year: '2025 – 2026', title: 'Master 2', description: 'Ingénierie des systèmes d’information intégrés · ENI Fianarantsoa' },
    { year: '2024 – 2025', title: 'Master 1', description: 'Informatique · ENI Fianarantsoa' },
    { year: '2021 – 2024', title: 'Licence professionnelle', description: 'Informatique · ENI Fianarantsoa' }
  ],
  contacts: [
    { label: '✉ Email', value: 'mandrantofit@gmail.com', href: 'mailto:mandrantofit@gmail.com' },
    { label: '◉ WhatsApp', value: 'Me contacter ↗', href: 'https://wa.me/261342582212', external: true },
    { label: '⌘ GitHub', value: 'mandrantofit ↗', href: 'https://github.com/mandrantofit', external: true },
    { label: 'in LinkedIn', value: 'mandrantofit ↗', href: 'https://www.linkedin.com/in/mandrantofit/', external: true },
    { label: '↓ Curriculum vitæ', value: 'Télécharger ↗', href: 'assets/CV_2026_Mandranto Fitahiana_RATSIANDAVANA.pdf', download: true }
  ]
};