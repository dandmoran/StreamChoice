export interface Service {
  id: string;
  name: string;
  price: number;
  color: string;
  logo?: string;
}

export interface Content {
  id: string;
  title: string;
  type: 'movie' | 'show';
  year: number;
  genre: string[];
  rating: number;
  poster: string;
  services: string[]; // Service IDs
  description: string;
}

export const services: Service[] = [
  { id: 'netflix', name: 'Netflix', price: 15.49, color: '#E50914' },
  { id: 'hulu', name: 'Hulu', price: 7.99, color: '#1CE783' },
  { id: 'disney', name: 'Disney+', price: 13.99, color: '#113CCF' },
  { id: 'prime', name: 'Prime Video', price: 8.99, color: '#00A8E1' },
  { id: 'hbo', name: 'Max', price: 15.99, color: '#991EEB' },
  { id: 'apple', name: 'Apple TV+', price: 9.99, color: '#FFFFFF' },
];

export const mockContent: Content[] = [
  {
    id: '1',
    title: 'Stranger Things',
    type: 'show',
    year: 2016,
    genre: ['Sci-Fi', 'Horror', 'Drama'],
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600',
    services: ['netflix'],
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
  },
  {
    id: '2',
    title: 'The Bear',
    type: 'show',
    year: 2022,
    genre: ['Drama', 'Comedy'],
    rating: 8.6,
    poster: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=600',
    services: ['hulu'],
    description: 'A young chef from the fine dining world returns to Chicago to run his family sandwich shop.',
  },
  {
    id: '3',
    title: 'The Mandalorian',
    type: 'show',
    year: 2019,
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?auto=format&fit=crop&q=80&w=600',
    services: ['disney'],
    description: 'The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic.',
  },
  {
    id: '4',
    title: 'Succession',
    type: 'show',
    year: 2018,
    genre: ['Drama'],
    rating: 8.8,
    poster: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
    services: ['hbo'],
    description: 'The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down from the company.',
  },
  {
    id: '5',
    title: 'Inception',
    type: 'movie',
    year: 2010,
    genre: ['Sci-Fi', 'Action'],
    rating: 8.8,
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600',
    services: ['netflix', 'hbo'],
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
  },
  {
    id: '6',
    title: 'Dune: Part Two',
    type: 'movie',
    year: 2024,
    genre: ['Sci-Fi', 'Adventure'],
    rating: 8.9,
    poster: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600',
    services: ['hbo'],
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
  },
  {
    id: '7',
    title: 'Severance',
    type: 'show',
    year: 2022,
    genre: ['Sci-Fi', 'Thriller'],
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    services: ['apple'],
    description: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.',
  },
  {
    id: '8',
    title: 'The Boys',
    type: 'show',
    year: 2019,
    genre: ['Action', 'Comedy', 'Crime'],
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600',
    services: ['prime'],
    description: 'A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.',
  },
  {
    id: '9',
    title: 'Breaking Bad',
    type: 'show',
    year: 2008,
    genre: ['Crime', 'Drama'],
    rating: 9.5,
    poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600',
    services: ['netflix'],
    description: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family\'s future.',
  },
  {
    id: '10',
    title: 'Ted Lasso',
    type: 'show',
    year: 2020,
    genre: ['Comedy', 'Drama', 'Sport'],
    rating: 8.8,
    poster: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=600',
    services: ['apple'],
    description: 'American college football coach Ted Lasso heads to London to manage AFC Richmond, a struggling English Premier League football team.',
  },
  {
    id: '11',
    title: 'Avatar: The Way of Water',
    type: 'movie',
    year: 2022,
    genre: ['Sci-Fi', 'Adventure', 'Action'],
    rating: 7.6,
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600',
    services: ['disney', 'hbo'],
    description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na\'vi race to protect their home.',
  },
  {
    id: '12',
    title: 'Interstellar',
    type: 'movie',
    year: 2014,
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    services: ['prime', 'paramount'],
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
  }
];
