export const NEWS_CATEGORIES = [
  {
    id: 'business',
    name: 'Business',
    shortName: 'Business',
    description:
      'Markets, corporate strategy, monetary policy, and global trade developments.',
    iconName: 'Briefcase',
  },
  {
    id: 'technology',
    name: 'Technology',
    shortName: 'Tech',
    description:
      'Computing architecture, open-source software, AI engineering, and hardware.',
    iconName: 'Cpu',
  },
  {
    id: 'science',
    name: 'Science',
    shortName: 'Science',
    description:
      'Climate observation, astrophysics, materials research, and peer-reviewed studies.',
    iconName: 'FlaskConical',
  },
  {
    id: 'health',
    name: 'Health',
    shortName: 'Health',
    description:
      'Public health policy, clinical trials, biomedical tools, and preventive medicine.',
    iconName: 'HeartPulse',
  },
  {
    id: 'sports',
    name: 'Sports',
    shortName: 'Sports',
    description:
      'International tournaments, athletics analytics, club transfers, and championships.',
    iconName: 'Trophy',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    shortName: 'Culture',
    description:
      'Cinema, architecture, publishing, performing arts, and cultural criticism.',
    iconName: 'Film',
  },
  {
    id: 'general',
    name: 'General',
    shortName: 'World',
    description:
      'Geopolitics, civic institutions, urban policy, and international dispatches.',
    iconName: 'Globe',
  },
];

export const CATEGORY_NAME_MAP = Object.fromEntries(
  NEWS_CATEGORIES.map((c) => [c.id, c.name]),
);
