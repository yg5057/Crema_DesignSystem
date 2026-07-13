'use client';

import { BORDER_WEIGHT, RADIUS } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function ShapePage() {
  return (
    <div>
      <SectionHeader title='Shape' csvKey='shape' />

      <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-3'>Radius</p>
      <div className='flex flex-wrap gap-6 mb-8 p-6 bg-white rounded-xl border border-[#EFEFEF]'>
        {RADIUS.map((r) => (
          <div key={r.name} className='flex flex-col items-center gap-2'>
            <div className='w-14 h-14 bg-[#E55A2B]' style={{ borderRadius: Math.min(r.px, 28) + 'px' }} />
            <span className='text-[10px] font-mono text-[#1C1C1C] text-center leading-tight'>{r.name}</span>
            <span className='text-[10px] font-mono text-[#ADADAD]'>{r.px === 999 ? '999px' : r.px + 'px'}</span>
          </div>
        ))}
      </div>

      <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-3'>Border Weight</p>
      <div className='flex flex-col gap-4 p-6 bg-white rounded-xl border border-[#EFEFEF]'>
        {BORDER_WEIGHT.map((b) => (
          <div key={b.name} className='flex items-center gap-4'>
            <span className='text-xs font-mono text-[#1C1C1C] w-40'>{b.name}</span>
            <span className='text-xs font-mono text-[#ADADAD] w-12'>{b.px}px</span>
            <div className='flex-1 bg-[#1C1C1C] rounded' style={{ height: b.px + 'px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
