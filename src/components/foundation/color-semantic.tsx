'use client';

import { SEMANTIC_COLORS } from '@/constants/foundation';
import { SectionHeader } from './section-header';

function Tag({ children }: { children: React.ReactNode }) {
  return <span className='inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAE0D5] text-[#B83A16]'>{children}</span>;
}

export function ColorSemanticPage() {
  return (
    <div>
      <SectionHeader title='Color Semantic' csvKey='colors_semantic' />
      {Object.entries(SEMANTIC_COLORS).map(([group, tokens]) => (
        <div key={group} className='mb-8'>
          <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-3'>{group}</p>
          <div className='bg-white rounded-xl border border-[#EFEFEF] overflow-hidden'>
            {tokens.map((t, i) => (
              <div key={t.name} className={`flex items-center gap-4 px-4 py-2.5 ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                <div className='w-8 h-8 rounded-md border border-black/10 flex-shrink-0' style={{ background: t.hex }} />
                <span className='w-36 text-sm font-medium text-[#1C1C1C]'>{t.name}</span>
                <Tag>{t.ref}</Tag>
                <span className='ml-auto text-xs font-mono text-[#8C8C8C]'>{t.hex}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
