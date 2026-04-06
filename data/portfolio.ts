import { PortfolioItem } from '../context/LightboxContext';

// Portfolio items using real images from compressedImages folder
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kafka',
    src: '/compressedImages/Kafka.jpg',
    alt: 'Kafka - Honkai Star Rail Fan Art',
    title: 'Kafka',
    category: 'Fan Art',
    description: 'Fan art illustration of Kafka from Honkai: Star Rail',
    year: '2024',
  },
  {
    id: 'hutao',
    src: '/compressedImages/Hutao Reminiscence and Farewell.png',
    alt: 'Hu Tao - Reminiscence and Farewell',
    title: 'Reminiscence and Farewell',
    category: 'Fan Art',
    description: 'Emotional piece featuring Hu Tao from Genshin Impact',
    year: '2023',
  },
  {
    id: 'seele',
    src: '/compressedImages/SR Seele.png',
    alt: 'Seele - Honkai Star Rail',
    title: 'Seele',
    category: 'Fan Art',
    description: 'Character illustration of Seele from Honkai: Star Rail',
    year: '2024',
  },
  {
    id: 'himeko',
    src: '/compressedImages/Star Rail Himeko.png',
    alt: 'Himeko - Honkai Star Rail',
    title: 'Himeko',
    category: 'Fan Art',
    description: 'Elegant portrait of Himeko from Honkai: Star Rail',
    year: '2024',
  },
  {
    id: 'kokomi',
    src: '/compressedImages/Kokomi.png',
    alt: 'Sangonomiya Kokomi - Genshin Impact',
    title: 'Divine Priestess',
    category: 'Fan Art',
    description: 'Sangonomiya Kokomi from Genshin Impact',
    year: '2023',
  },
  {
    id: 'gfo',
    src: '/compressedImages/GFO.jpg',
    alt: 'GFO Character Design',
    title: 'GFO',
    category: 'Original',
    description: 'Original character design',
    year: '2024',
  },
  {
    id: 'lucia',
    src: '/compressedImages/Lucia Kowloong.jpg',
    alt: 'Lucia Kowloong - Punishing Gray Raven',
    title: 'Lucia Kowloong',
    category: 'Fan Art',
    description: 'Lucia from Punishing: Gray Raven',
    year: '2023',
  },
  {
    id: 'qu',
    src: '/compressedImages/Qu Kowloong.jpg',
    alt: 'Qu Kowloong - Punishing Gray Raven',
    title: 'Qu',
    category: 'Fan Art',
    description: 'Qu from Punishing: Gray Raven',
    year: '2023',
  },
  {
    id: 'selena',
    src: '/compressedImages/PGR Selena Alter.png',
    alt: 'Selena Alter - Punishing Gray Raven',
    title: 'Selena Alter',
    category: 'Fan Art',
    description: 'Selena Alter from Punishing: Gray Raven',
    year: '2023',
  },
  {
    id: 'luna-valentine',
    src: '/compressedImages/PGR Valentines Luna 2023.png',
    alt: 'Luna Valentine 2023',
    title: 'Valentine Luna',
    category: 'Fan Art',
    description: 'Valentine\'s Day special featuring Luna',
    year: '2023',
  },
  {
    id: 'holding-rose',
    src: '/compressedImages/HoldingRose.mp4',
    alt: 'Holding Rose Animation',
    title: 'Holding Rose',
    category: 'Original',
    description: 'Character animation holding a rose',
    year: '2024',
  },
  {
    id: 'genshin-art',
    src: '/compressedImages/GenshinArt.png',
    alt: 'Genshin Impact Illustration',
    title: 'Genshin Art',
    category: 'Fan Art',
    description: 'Genshin Impact themed illustration',
    year: '2023',
  },
  {
    id: 'maitha-cocoa',
    src: '/compressedImages/Maitha x Cocoa.jpg',
    alt: 'Maitha x Cocoa Collaboration',
    title: 'Maitha x Cocoa',
    category: 'Commission',
    description: 'Character collaboration piece',
    year: '2024',
  },
  {
    id: 'ukiyo',
    src: '/compressedImages/UkiyoOC.jpg',
    alt: 'Ukiyo Original Character',
    title: 'Ukiyo',
    category: 'Original',
    description: 'Original character design in ukiyo-e inspired style',
    year: '2024',
  },
  {
    id: 'stardust',
    src: '/compressedImages/Stardust & Reflection.png',
    alt: 'Stardust & Reflection',
    title: 'Stardust & Reflection',
    category: 'Original',
    description: 'Dreamy atmospheric piece with cosmic elements',
    year: '2024',
  },
  {
    id: 'inviting-samantha',
    src: '/compressedImages/Inviting Samantha.jpg',
    alt: 'Inviting Samantha',
    title: 'Inviting Samantha',
    category: 'Commission',
    description: 'Character commission piece',
    year: '2024',
  },
  {
    id: 'alpha',
    src: '/compressedImages/Alpha 31-08-2021.png',
    alt: 'Alpha Character Design',
    title: 'Alpha',
    category: 'Fan Art',
    description: 'Alpha from Punishing: Gray Raven',
    year: '2021',
  },
  {
    id: 'alpha-hallway',
    src: '/compressedImages/AlphaDarkHallway.png',
    alt: 'Alpha Dark Hallway',
    title: 'Dark Hallway',
    category: 'Fan Art',
    description: 'Atmospheric scene featuring Alpha',
    year: '2022',
  },
  {
    id: 'halloween-beryl',
    src: '/compressedImages/Halloween Chibi Beryl.png',
    alt: 'Halloween Chibi Beryl',
    title: 'Halloween Beryl',
    category: 'Chibi',
    description: 'Cute Halloween-themed chibi illustration',
    year: '2023',
  },
  {
    id: 'herta',
    src: '/compressedImages/chibi herta_no font.jpg',
    alt: 'Chibi Herta',
    title: 'Herta Chibi',
    category: 'Chibi',
    description: 'Chibi illustration of Herta from Honkai: Star Rail',
    year: '2024',
  },
];

// Featured items for hero and main showcase
export const FEATURED_ITEMS = PORTFOLIO_ITEMS.slice(0, 6);

// Get items by category
export const getItemsByCategory = (category: string): PortfolioItem[] => {
  if (category === 'All') return PORTFOLIO_ITEMS;
  return PORTFOLIO_ITEMS.filter(item => item.category === category);
};

// Get unique categories
export const CATEGORIES = ['All', ...new Set(PORTFOLIO_ITEMS.map(item => item.category))];

// Hero image
export const HERO_IMAGE = PORTFOLIO_ITEMS.find(item => item.id === 'kafka') || PORTFOLIO_ITEMS[0];

// Featured showcase items
export const SHOWCASE_ITEMS = [
  PORTFOLIO_ITEMS.find(item => item.id === 'hutao'),
  PORTFOLIO_ITEMS.find(item => item.id === 'seele'),
].filter(Boolean) as PortfolioItem[];

// Gallery grid items
export const GALLERY_ITEMS = PORTFOLIO_ITEMS.slice(0, 8);

export default PORTFOLIO_ITEMS;
