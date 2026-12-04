import { HomePage } from '@/features/home/components/home-page';
import { HobbyListError } from '@/features/home/components/hobby-list-error';
import { getBookmarkedHobbyIds, getHobbies } from '@/features/hobby/api';

export default async function Page() {
  const result = await getHobbies();

  if (!result.ok) {
    return <HobbyListError />;
  }

  const bookmarkedIds = await getBookmarkedHobbyIds();

  return <HomePage hobbies={result.hobbies} bookmarkedIds={bookmarkedIds} />;
}
