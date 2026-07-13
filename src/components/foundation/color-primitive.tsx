'use client';

import { useState } from 'react';
import { PRIMITIVE_COLORS } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function ColorPrimitivePage() {
  const [copied, setCopied] = useState('');

  function copy(hex: string) {
    navigator.clipboard.writeText(hex);
    setCopied(hex);
    setTimeout(() => setCopied(''), 1200);
  }

  return (
    <div>
      <SectionHeader title='Color Primitive' csvKey='colors_primitive' />
      {Object.entries(PRIMITIVE_COLORS).map(([group, swatches]) => (
        <div key={group} className='mb-8'>
          <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-3'>{group}</p>
          <div className='flex flex-wrap gap-2'>
            {swatches.map((s) => (
              <button key={String(s.step)} onClick={() => copy(s.hex)} title={s.hex} className='flex flex-col items-center gap-1 group'>
                <div className='w-12 h-12 rounded-lg border border-black/10 transition-transform group-hover:scale-110' style={{ background: s.hex }} />
                <span className='text-[10px] font-mono text-[#8C8C8C] leading-none'>{copied === s.hex ? 'Copied' : String(s.step)}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
