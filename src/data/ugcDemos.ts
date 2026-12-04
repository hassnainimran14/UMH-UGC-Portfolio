export interface UGCDemo {
  id: number;
  category: string;
  title: string;
  description: string;
  angles: string[];
  poster: string;
  videoUrl: string;
  whatsappMessage: string;
}

// Add a video by placing files in /public/videos/ and setting poster and videoUrl paths.
export const ugcDemos: UGCDemo[] = [
  {
    id: 1,
    category: 'Beauty & Skincare',
    title: 'Skincare Routine & Glow',
    description: 'A visually engaging skincare concept built around product texture close-ups, smooth application shots, and a fresh glow-focused routine.',
    angles: ['Product texture', 'Application close-ups', 'Daily skincare routine', 'Glow-focused presentation'],
    poster: '',
    videoUrl: '/demo-01.mp4',
    whatsappMessage: "Hi United Media Hub! I'm interested in a UGC skincare video creative for my brand. I'd like to discuss the concept and package.",
  },
  {
    id: 2,
    category: 'Fashion & Accessories',
    title: 'Carry With Style',
    description: 'A lifestyle-focused product showcase highlighting handbag styling, elegant detailing, everyday utility, and fashionable presentation.',
    angles: ['Lifestyle product shots', 'Bag texture and detailing', 'Everyday utility', 'Outfit coordination', 'Style-focused storytelling'],
    poster: '',
    videoUrl: '/demo-02.mp4',
    whatsappMessage: "Hi United Media Hub! I'm interested in a UGC handbag or fashion video creative for my brand.",
  },
  {
    id: 3,
    category: 'Tech & Gadgets',
    title: 'Power Up Wherever You Go',
    description: 'A problem-to-solution video concept starting with low-battery frustration and introducing portable charging as a convenient everyday solution.',
    angles: ['Low-battery problem hook', 'Product reveal', 'Charging demonstration', 'Portability and convenience', 'Everyday use scenarios'],
    poster: '',
    videoUrl: '/demo-03.mp4',
    whatsappMessage: "Hi United Media Hub! I'd like to discuss a UGC video creative for my power bank or tech product.",
  },
  {
    id: 4,
    category: 'Fitness & Lifestyle',
    title: 'Stay Cool. Stay Hydrated.',
    description: 'A refreshing lifestyle video concept highlighting cold hydration for gym sessions, travel, and everyday activities.',
    angles: ['Ice and water close-ups', 'Bottle design showcase', 'Gym and travel scenes', 'Insulation-focused messaging', 'Daily hydration'],
    poster: '',
    videoUrl: '/demo-04.mp4',
    whatsappMessage: "Hi United Media Hub! I'm interested in a UGC video creative for my insulated water bottle or fitness product.",
  },
  {
    id: 5,
    category: 'Home & Ambience',
    title: 'Bring Comfort to Your Evenings',
    description: 'A cozy product showcase transforming an ordinary evening into a relaxing ambience with a compact, convenient bedside lamp.',
    angles: ['Cozy evening lighting', 'Before-and-after ambience', 'Bedside placement', 'Compact design', 'Convenient everyday use'],
    poster: '',
    videoUrl: '/demo-05.mp4',
    whatsappMessage: "Hi United Media Hub! I'd like to create a UGC-style video for my portable night lamp or home product.",
  },
];
