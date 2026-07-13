'use client';

import { BREAKPOINTS } from '@/constants/foundation';
import { SectionHeader } from './section-header';

export function BreakpointPage() {
  return (
    <div>
      <SectionHeader title='Breakpoint' csvKey='breakpoints' />
      <p className='text-xs text-[#8C8C8C] mb-6'>반응형 레이아웃 기준 · 모바일 우선 설계</p>

      <div className='bg-white rounded-xl border border-[#EFEFEF] overflow-hidden mb-8'>
        <div className='grid grid-cols-[140px_100px_100px_80px_70px_70px_1fr] bg-[#F7F7F7] border-b border-[#EFEFEF] px-4 py-2'>
          {['Name', 'Min', 'Max', 'Columns', 'Gutter', 'Margin', 'Note'].map((h) => (
            <span key={h} className='text-[10px] font-semibold text-[#8C8C8C] uppercase tracking-wider'>
              {h}
            </span>
          ))}
        </div>
        {BREAKPOINTS.map((b, i) => (
          <div
            key={b.name}
            className={`grid grid-cols-[140px_100px_100px_80px_70px_70px_1fr] items-center px-4 py-3 border-b border-[#F2F2F2] last:border-b-0 ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}
          >
            <span className='text-sm font-medium text-[#1C1C1C]'>{b.name}</span>
            <span className='text-xs font-mono text-[#8C8C8C]'>{b.minWidth}px</span>
            <span className='text-xs font-mono text-[#8C8C8C]'>{b.maxWidth ? b.maxWidth + 'px' : '—'}</span>
            <span className='text-xs font-mono text-[#ADADAD]'>{b.columns}</span>
            <span className='text-xs font-mono text-[#ADADAD]'>{b.gutter}px</span>
            <span className='text-xs font-mono text-[#ADADAD]'>{b.margin}px</span>
            <span className='text-xs text-[#8C8C8C]'>{b.note}</span>
          </div>
        ))}
      </div>

      <p className='text-xs font-semibold text-[#8C8C8C] uppercase tracking-widest mb-4'>Visual Grid Preview</p>
      <div className='space-y-4'>
        {BREAKPOINTS.map((b) => (
          <div key={b.name} className='bg-white rounded-xl border border-[#EFEFEF] p-4'>
            <p className='text-xs font-medium text-[#1C1C1C] mb-3'>
              {b.name} · {b.minWidth}px{b.maxWidth ? `–${b.maxWidth}px` : '+'}
            </p>
            <div className='flex gap-1 overflow-hidden rounded'>
              {Array.from({ length: b.columns }).map((_, i) => (
                <div key={i} className='flex-1 h-8 rounded-sm bg-[#FAE0D5] border border-[#F6C4AD]' />
              ))}
            </div>
            <div className='flex justify-between mt-1'>
              <span className='text-[10px] text-[#ADADAD]'>margin {b.margin}px</span>
              <span className='text-[10px] text-[#ADADAD]'>
                {b.columns} cols · {b.gutter}px gutter
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
