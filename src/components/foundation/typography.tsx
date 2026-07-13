'use client';

import { FONT, TYPOGRAPHY } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function TypographyPage() {
  const categories = ['Display', 'Title', 'Heading', 'Body', 'Label', 'Caption'];
  const grouped = categories.reduce<Record<string, typeof TYPOGRAPHY>>((acc, cat) => {
    acc[cat] = TYPOGRAPHY.filter((t) => t.hierarchy.startsWith(cat));
    return acc;
  }, {});

  return (
    <div>
      <SectionHeader title='Typography — Pretendard Variable' csvKey='typography' />
      <p className='text-xs text-[#8C8C8C] mb-6'>폰트: Pretendard Variable · Bold, Semibold, Medium, Regular 사용</p>

      <div className='bg-white rounded-xl border border-[#EFEFEF] overflow-hidden'>
        <div className='grid grid-cols-[160px_1fr_80px_60px_72px_80px] bg-[#F7F7F7] border-b border-[#EFEFEF] px-4 py-2'>
          {['Hierarchy', 'Preview', 'Weight', 'Size', 'LH', 'LS'].map((h) => (
            <span key={h} className='text-[10px] font-semibold text-[#8C8C8C] uppercase tracking-wider'>
              {h}
            </span>
          ))}
        </div>
        {Object.entries(grouped).map(([cat, items]) =>
          items.map((t, i) => (
            <div
              key={t.hierarchy}
              className={`grid grid-cols-[160px_1fr_80px_60px_72px_80px] items-center px-4 py-2 border-b border-[#F2F2F2] last:border-b-0 ${i === 0 && cat !== 'Display' ? 'border-t-2 border-t-[#EFEFEF]' : ''}`}
            >
              <span className='text-xs font-mono text-[#8C8C8C]'>{t.hierarchy}</span>
              <span
                style={{ fontSize: Math.min(t.size, 28) + 'px', fontWeight: t.weight, lineHeight: 1.2, letterSpacing: t.letterSpacing + 'px', fontFamily: FONT }}
                className='text-[#1C1C1C] truncate'
              >
                나에게 꼭 맞는 대화
              </span>
              <span className='text-xs font-mono text-[#ADADAD]'>{t.weight}</span>
              <span className='text-xs font-mono text-[#ADADAD]'>{t.size}px</span>
              <span className='text-xs font-mono text-[#ADADAD]'>{t.lineHeight}px</span>
              <span className='text-xs font-mono text-[#ADADAD]'>{t.letterSpacing}</span>
            </div>
          )),
        )}
      </div>
    </div>
  );
}
