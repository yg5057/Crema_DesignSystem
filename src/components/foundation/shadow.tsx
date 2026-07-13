'use client';

import { SHADOWS } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function ShadowPage() {
  return (
    <div>
      <SectionHeader title='Shadow' csvKey='shadow' />
      <p className='text-xs text-[#8C8C8C] mb-6'>dropdown / card / emphasize 3가지 스타일</p>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {SHADOWS.map((s) => (
          <div key={s.name} className='flex flex-col gap-4'>
            <div className='h-32 bg-white rounded-2xl' style={{ boxShadow: s.css }} />
            <div>
              <p className='text-sm font-semibold text-[#1C1C1C] mb-2'>{s.name}</p>
              {s.layers.map((l, i) => (
                <div key={i} className='text-xs font-mono text-[#8C8C8C] leading-relaxed'>
                  <span className='text-[#ADADAD]'>Layer {i + 1} · </span>
                  X:{l.x} Y:{l.y} Blur:{l.blur} Spread:{l.spread}
                  <br />
                  <span style={{ color: l.color !== '#000000' ? '#5F5F60' : '#1C1C1C' }}>{l.color}</span> {l.opacity}
                </div>
              ))}
              <p className='text-[10px] font-mono text-[#C7C7C7] mt-2 break-all leading-relaxed'>{s.css}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}