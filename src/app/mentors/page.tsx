import type { Metadata } from 'next';
import { MentorSearch } from '@/components/pages/MentorSearch';

export const metadata: Metadata = {
  title: '선배 찾기 | Crema',
  description: '나와 비슷한 경험을 가진 선배를 찾아보세요.',
};

export default function MentorsPage() {
  return <MentorSearch />;
}
