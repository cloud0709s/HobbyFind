import { CATEGORIES, type Hobby } from '@/features/hobby/constants/categories';

const sports = CATEGORIES[0];
const intelligence = CATEGORIES[1];
const art = CATEGORIES[2];

export const HOBBIES: Hobby[] = [
  {
    id: 1,
    name: '조깅/러닝',
    description: '리듬에 맞춰 달리며 몸을 깨우는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 2,
    name: '요가',
    description: '호흡과 함께 몸을 부드럽게 풀어 주는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 3,
    name: '수영',
    description: '물속에서 전신을 고르게 움직이는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 4,
    name: '자전거',
    description: '바람을 가르며 길을 달리는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 5,
    name: '클라이밍',
    description: '손과 발로 벽을 오르며 집중하는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 6,
    name: '댄스',
    description: '음악에 몸을 맡기고 표현하는 취미예요.',
    category: sports.slug,
    categoryName: sports.name,
  },
  {
    id: 7,
    name: '독서',
    description: '한 권의 책으로 생각을 넓히는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 8,
    name: '퍼즐',
    description: '조각을 맞춰 가며 집중력을 키우는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 9,
    name: '체스',
    description: '수를 읽으며 전략을 겨루는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 10,
    name: '프로그래밍',
    description: '문제를 코드로 풀어 가는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 11,
    name: '외국어 학습',
    description: '새로운 말로 세상을 넓히는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 12,
    name: '사진 촬영',
    description: '순간을 프레임에 담아 보는 취미예요.',
    category: intelligence.slug,
    categoryName: intelligence.name,
  },
  {
    id: 13,
    name: '그림 그리기',
    description: '색과 선으로 마음을 표현하는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
  {
    id: 14,
    name: '악기 연주',
    description: '소리로 감정을 전하는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
  {
    id: 15,
    name: '요리',
    description: '재료를 다듬어 한 상을 만드는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
  {
    id: 16,
    name: '서예',
    description: '붓끝으로 글자에 마음을 담는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
  {
    id: 17,
    name: '도자기 만들기',
    description: '흙을 빚어 쓸모 있는 형태를 만드는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
  {
    id: 18,
    name: '정원 가꾸기',
    description: '식물을 돌보며 계절을 느끼는 취미예요.',
    category: art.slug,
    categoryName: art.name,
  },
];
