import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CategoryPage } from '@/features/category/components/category-page';
import { HobbyListError } from '@/features/home/components/hobby-list-error';
import { getBookmarkedHobbyIds, getHobbies } from '@/features/hobby/api';
import { CATEGORIES, isCategorySlug } from '@/features/hobby/constants/categories';

type CategoryRouteProps = {
  params: Promise<{ type: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ type: category.slug }));
}

export async function generateMetadata({ params }: CategoryRouteProps): Promise<Metadata> {
  const { type } = await params;
  const category = CATEGORIES.find((item) => item.slug === type);

  if (!category) {
    return { title: 'HobbyFind' };
  }

  return {
    title: `${category.name} · HobbyFind`,
    description: category.description,
  };
}

export default async function Page({ params }: CategoryRouteProps) {
  const { type } = await params;

  if (!isCategorySlug(type)) {
    notFound();
  }

  const category = CATEGORIES.find((item) => item.slug === type);

  if (!category) {
    notFound();
  }

  const result = await getHobbies();

  if (!result.ok) {
    return <HobbyListError />;
  }

  const hobbies = result.hobbies.filter((hobby) => hobby.category === type);
  const bookmarkedIds = await getBookmarkedHobbyIds();

  return <CategoryPage category={category} hobbies={hobbies} bookmarkedIds={bookmarkedIds} />;
}
