export type Category =
  | 'Flat'
  | 'Gable'
  | 'Dome'
  | 'Mansard'
  | 'Hip'

export interface Project {
  id: string
  category: Category
  style: string
  build: string
  label: string
  image: string
}

export const CATEGORIES: Category[] = [
  'Flat',
  'Gable',
  'Dome',
  'Mansard',
  'Hip',
]

export const projects: Project[] = [
  {
    id: '1',
    category: 'Hip',
    style: 'Roof-Over',
    build: 'Standard',
    label: 'Hip Pool Enclosure',
    image: '/projects/project-122978.jpg',
  },
  {
    id: '2',
    category: 'Hip',
    style: 'Roof-Over',
    build: 'Standard',
    label: 'Hip Pool Enclosure',
    image: '/projects/project-122980.jpg',
  },
  {
    id: '3',
    category: 'Dome',
    style: 'Free Standing',
    build: 'Full Dome',
    label: 'Dome Pool Enclosure',
    image: '/projects/project-122977.jpg',
  },
  {
    id: '5',
    category: 'Dome',
    style: 'Free Standing',
    build: 'Full Dome',
    label: 'Dome Pool Enclosure',
    image: '/projects/project-72552.jpg',
  },
  {
    id: '6',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72553.jpg',
  },
  {
    id: '7',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72554.jpg',
  },
  {
    id: '8',
    category: 'Hip',
    style: 'Roof-Over',
    build: 'Standard',
    label: 'Hip Pool Enclosure',
    image: '/projects/project-72555.jpg',
  },
  {
    id: '10',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72557.jpg',
  },
  {
    id: '11',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72558.jpg',
  },
  {
    id: '12',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72559.jpg',
  },
  {
    id: '13',
    category: 'Gable',
    style: 'Under Existing Gable',
    build: 'Tie-In',
    label: 'Gable Tie-In Enclosure',
    image: '/projects/project-72560.jpg',
  },
  {
    id: '15',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72562.jpg',
  },
  {
    id: '16',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72563.jpg',
  },
  {
    id: '17',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72564.jpg',
  },
  {
    id: '18',
    category: 'Mansard',
    style: 'Roof-Over',
    build: 'Standard',
    label: 'Mansard Pool Enclosure',
    image: '/projects/project-72565.jpg',
  },
  {
    id: '19',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72566.jpg',
  },
  {
    id: '20',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72567.jpg',
  },
  {
    id: '21',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72568.jpg',
  },
  {
    id: '22',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72569.jpg',
  },
  {
    id: '24',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72571.jpg',
  },
  {
    id: '25',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72572.jpg',
  },
  {
    id: '26',
    category: 'Flat',
    style: 'Attached',
    build: 'Standard',
    label: 'Flat Roof Enclosure',
    image: '/projects/project-72573.jpg',
  },
  {
    id: '27',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72574.jpg',
  },
  {
    id: '28',
    category: 'Gable',
    style: 'Free Standing',
    build: 'Full Structure',
    label: 'Gable Enclosure',
    image: '/projects/project-72575.jpg',
  },
]

export function getProjectsByCategory(category: Category): Project[] {
  return projects.filter((p) => p.category === category)
}

// Static fallback uses only the existing project classification ledger.
// Never pad categories with unrelated roof styles or invent unavailable photos.
export const STATIC_GALLERY_BY_CATEGORY: Record<string, string[]> = Object.fromEntries(
  [...CATEGORIES, 'Under Existing'].map(category => [category, Array.from(new Set(projects.filter(p => category === 'Under Existing' ? p.style === 'Under Existing Gable' : p.category === category).map(p => p.image)))])
)
