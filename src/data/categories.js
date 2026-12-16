export const NEWS_CATEGORIES = [
  {
    id: 'business',
    name: 'Business',
    shortName: 'Business',
    description:
      'Markets, corporate strategy, monetary policy, and global trade developments.',
    iconName: 'Briefcase',
    toneClass: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
  },
  {
    id: 'technology',
    name: 'Technology',
    shortName: 'Tech',
    description:
      'Computing architecture, open-source software, AI engineering, and hardware.',
    iconName: 'Cpu',
    toneClass: 'text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/25',
  },
  {
    id: 'science',
    name: 'Science',
    shortName: 'Science',
    description:
      'Climate observation, astrophysics, materials research, and peer-reviewed studies.',
    iconName: 'FlaskConical',
    toneClass: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  },
  {
    id: 'health',
    name: 'Health',
    shortName: 'Health',
    description:
      'Public health policy, clinical trials, biomedical tools, and preventive medicine.',
    iconName: 'HeartPulse',
    toneClass: 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/25',
  },
  {
    id: 'sports',
    name: 'Sports',
    shortName: 'Sports',
    description:
      'International tournaments, athletics analytics, club transfers, and championships.',
    iconName: 'Trophy',
    toneClass: 'text-orange-700 dark:text-orange-300 bg-orange-500/10 border-orange-500/25',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    shortName: 'Culture',
    description:
      'Cinema, architecture, publishing, performing arts, and cultural criticism.',
    iconName: 'Film',
    toneClass: 'text-teal-700 dark:text-teal-300 bg-teal-500/10 border-teal-500/25',
  },
  {
    id: 'general',
    name: 'General',
    shortName: 'World',
    description:
      'Geopolitics, civic institutions, urban policy, and international dispatches.',
    iconName: 'Globe',
    toneClass: 'text-stone-700 dark:text-stone-300 bg-stone-500/10 border-stone-500/25',
  },
];

export const CATEGORY_NAME_MAP = Object.fromEntries(
  NEWS_CATEGORIES.map((c) => [c.id, c.name]),
);
