import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CheckboxGroup, RadioGroup } from '@/components/molecules';

const JOB_OPTIONS = [
  { value: 'design', label: '디자인' },
  { value: 'plan', label: '기획 / 전략' },
  { value: 'marketing', label: '마케팅 / 홍보' },
  { value: 'management', label: '경영 / 지원' },
  { value: 'it', label: 'IT 개발 / 데이터' },
  { value: 'research', label: '연구 / R&D' },
];

const TOPIC_GROUPS = [
  { title: '서류 및 면접', options: ['이력서', '자소서', '포트폴리오', '면접'] },
  { title: '회사 생활', options: ['실무', '조직문화', '인간관계', '워라밸'] },
  { title: '커리어', options: ['합격 경험', '업계 트렌드', '직무 전환', '이직'] },
];

function JobCheckboxGroup() {
  const [values, setValues] = useState(['design', 'plan']);
  return (
    <div className='grid w-[480px] grid-cols-2 gap-x-md rounded-xs bg-fill-white p-3xs'>
      <CheckboxGroup options={JOB_OPTIONS.slice(0, 3)} values={values} onChange={setValues} />
      <CheckboxGroup options={JOB_OPTIONS.slice(3)} values={values} onChange={setValues} />
    </div>
  );
}

function TitledCheckboxColumns() {
  const [values, setValues] = useState<string[]>([]);
  return (
    <div className='flex w-[560px] divide-x divide-line-subtler rounded-xs bg-fill-white p-3xs'>
      {TOPIC_GROUPS.map((group) => (
        <CheckboxGroup
          key={group.title}
          title={group.title}
          options={group.options.map((o) => ({ value: o, label: o }))}
          values={values}
          onChange={setValues}
          className='flex-1 px-3xs first:pl-0 last:pr-0'
        />
      ))}
    </div>
  );
}

function TitledRadioColumns() {
  const [value, setValue] = useState<string>();
  return (
    <div className='flex w-[560px] divide-x divide-line-subtler rounded-xs bg-fill-white p-3xs'>
      {TOPIC_GROUPS.map((group) => (
        <RadioGroup
          key={group.title}
          name='topic'
          title={group.title}
          options={group.options.map((o) => ({ value: o, label: o }))}
          value={value}
          onChange={setValue}
          className='flex-1 px-3xs first:pl-0 last:pr-0'
        />
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Molecules/OptionGroup',
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

export const 체크박스그룹: StoryObj = { render: () => <JobCheckboxGroup /> };
export const 제목있는체크박스: StoryObj = { render: () => <TitledCheckboxColumns /> };
export const 제목있는라디오: StoryObj = { render: () => <TitledRadioColumns /> };
