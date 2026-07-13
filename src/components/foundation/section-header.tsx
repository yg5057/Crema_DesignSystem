'use client';

import { Download } from 'lucide-react';
import { CSV_GENERATORS } from '@/lib/csv';

export function SectionHeader({ title, csvKey }: { title: string; csvKey?: keyof typeof CSV_GENERATORS }) {
  return (
    <div className='flex items-center justify-between mb-6'>
      <h2 className='text-base font-semibold text-[#1C1C1C]'>{title}</h2>
      {csvKey && (
        <button
          onClick={() => CSV_GENERATORS[csvKey]()}
          className='flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-[#DCDCDC] text-[#6E6E6E] hover:border-[#E55A2B] hover:text-[#E55A2B] transition-colors'
        >
          <Download size={12} />
          CSV 다운로드
        </button>
      )}
    </div>
  );
}
