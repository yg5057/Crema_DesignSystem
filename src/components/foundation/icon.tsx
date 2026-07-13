'use client';

import { ICON_SIZES } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function IconPage() {
  return (
    <div>
      <SectionHeader title='Icon' />
      <p className='text-xs text-[#8C8C8C] mb-6'>기준 크기 24px · 주요 사용: 12px, 18px, 24px</p>

      <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-4'>Icon Size</p>
      <div className='flex flex-wrap items-end gap-8 p-6 bg-white rounded-xl border border-[#EFEFEF] mb-8'>
        {ICON_SIZES.map((s) => (
          <div key={s.name} className='flex flex-col items-center gap-3'>
            <div className='rounded border-2 border-[#1C1C1C]' style={{ width: s.px, height: s.px }} />
            <div className='text-center'>
              <p className='text-[10px] font-mono text-[#1C1C1C]'>{s.name}</p>
              <p className='text-[10px] font-mono text-[#ADADAD]'>{s.px}px</p>
            </div>
          </div>
        ))}
      </div>

      <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-4'>Icon Style Guide</p>
      <div className='bg-white rounded-xl border border-[#EFEFEF] p-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
        {[
          ['라이브러리', 'Phosphor Icons / Lucide Icons'],
          ['기준 크기', '24px (Viewport)'],
          ['최소 크기', '12px'],
          ['스트로크', 'Regular (1.5px)'],
          ['색상', 'Label 시맨틱 토큰 사용'],
          ['정렬', '픽셀 그리드 맞춤'],
        ].map(([k, v]) => (
          <div key={k} className='flex gap-3'>
            <span className='text-xs font-medium text-[#8C8C8C] w-24 flex-shrink-0'>{k}</span>
            <span className='text-xs text-[#1C1C1C]'>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
