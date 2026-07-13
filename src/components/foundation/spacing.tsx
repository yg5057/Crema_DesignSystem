'use client';

import { SPACING } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function SpacingPage() {
  return (
    <div>
      <SectionHeader title='Spacing' csvKey='spacing' />
      <p className='text-xs text-[#8C8C8C] mb-6'>8pt Grid System · 4px 단위 · 0px – 64px</p>

      <div className='bg-white rounded-xl border border-[#EFEFEF] overflow-hidden'>
        <div className='grid grid-cols-[100px_140px_80px_1fr] bg-[#F7F7F7] border-b border-[#EFEFEF] px-4 py-2'>
          {['Variable', 'Primitive', 'Pixel', 'Visual'].map((h) => (
            <span key={h} className='text-[10px] font-semibold text-[#8C8C8C] uppercase tracking-wider'>
              {h}
            </span>
          ))}
        </div>
        {SPACING.map((s, i) => (
          <div key={s.name} className={`grid grid-cols-[100px_140px_80px_1fr] items-center px-4 py-2 border-b border-[#F2F2F2] last:border-b-0 ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
            <span className='text-xs font-mono text-[#1C1C1C]'>{s.name}</span>
            <span className='text-xs font-mono text-[#8C8C8C]'>{s.primitive}</span>
            <span className='text-xs font-mono text-[#ADADAD]'>{s.px}px</span>
            <div className='flex items-center'>{s.px > 0 && <div className='bg-[#E55A2B] rounded-sm' style={{ width: Math.min(s.px * 2, 128) + 'px', height: '10px' }} />}</div>
          </div>
        ))}
      </div>
    </div>
  );
}