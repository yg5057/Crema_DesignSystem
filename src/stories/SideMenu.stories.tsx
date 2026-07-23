import type { Meta, StoryObj } from '@storybook/react';
import { SideMenu, SideMenuCollapsible, SideMenuProfile, SideMenuSection } from '@/components/organisms';

const MY_PAGE_ITEMS = [{ label: '대시보드' }, { label: '후기' }, { label: '프로필 정보' }];

const TOPIC_GROUPS = [
  { title: '서류 및 면접', options: ['이력서', '자소서', '포트폴리오', '면접'] },
  { title: '회사 생활', options: ['실무', '조직문화', '인간관계', '워라밸'] },
  { title: '커리어', options: ['합격 경험', '업계 트렌드', '직무 전환', '이직'] },
];

const meta: Meta<typeof SideMenu> = {
  title: 'Organisms/SideMenu',
  component: SideMenu,
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

type Story = StoryObj<typeof SideMenu>;

export const 선배메뉴: Story = {
  render: () => (
    <SideMenu>
      <SideMenuProfile role='선배' nickname='선배닉네임' point={3000} actionLabel='커피챗 편집' />
      <SideMenuSection title='선배 마이페이지' items={MY_PAGE_ITEMS} />
      <SideMenuSection title='후배 마이페이지' items={MY_PAGE_ITEMS} />
    </SideMenu>
  ),
};

export const 후배메뉴: Story = {
  render: () => (
    <SideMenu>
      <SideMenuProfile role='후배' nickname='후배닉네임' point={3000} actionLabel='선배 신청하기' />
      <SideMenuSection title='마이페이지' items={MY_PAGE_ITEMS} />
    </SideMenu>
  ),
};

export const 카테고리메뉴: Story = {
  render: () => (
    <SideMenu>
      <SideMenuSection
        title='커피챗 분야'
        items={[{ label: '디자인' }, { label: '기획 / 전략' }, { label: '마케팅 / 홍보' }, { label: '경영 / 지원' }, { label: 'IT 개발 / 데이터' }, { label: '연구 / R&D' }]}
      />
      <p className='px-6xs py-6xs text-label3-semibold text-label-deep'>커피챗 주제</p>
      {TOPIC_GROUPS.map((group) => (
        <SideMenuCollapsible key={group.title} title={group.title} items={group.options.map((label) => ({ label }))} />
      ))}
    </SideMenu>
  ),
};
