export const CATEGORY_SLUGS = ['sports', 'intelligence', 'art'] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export type HobbyFilter = 'all' | CategorySlug;

export type Hobby = {
  id: number;
  name: string;
  description: string;
  category: CategorySlug;
  categoryName: string;
};

export const CATEGORIES = [
  {
    id: 1,
    slug: 'sports',
    name: '운동형',
    description: '몸을 움직이며 활력을 얻는 취미',
  },
  {
    id: 2,
    slug: 'intelligence',
    name: '지능형',
    description: '생각하고 배우며 성장하는 취미',
  },
  {
    id: 3,
    slug: 'art',
    name: '예술형',
    description: '손으로 만들고 표현하는 취미',
  },
] as const;

export const HOBBY_FILTERS: { value: HobbyFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'sports', label: '운동형' },
  { value: 'intelligence', label: '지능형' },
  { value: 'art', label: '예술형' },
];

export const CATEGORY_THUMBNAIL: Record<CategorySlug, string> = {
  sports: 'bg-sports-50',
  intelligence: 'bg-intelligence-50',
  art: 'bg-art-50',
};

export const CATEGORY_BADGE: Record<CategorySlug, string> = {
  sports: 'bg-sports-50 text-sports-500',
  intelligence: 'bg-intelligence-50 text-intelligence-500',
  art: 'bg-art-50 text-art-500',
};

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_SLUGS.some((slug) => slug === value);
}
