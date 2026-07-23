'use client';

import { Download } from 'lucide-react';
import { COMPONENT_NAV_ITEMS, NAV_ITEMS, type PageKey } from '@/constants/foundation';
import { downloadAll } from '@/lib/csv';

export function Header({ page, onChange }: { page: PageKey; onChange: (page: PageKey) => void }) {
  return (
    <header className='bg-[#1C1C1C] text-white h-12 flex items-center px-6 flex-shrink-0'>
      <div className='flex items-center gap-2.5 mr-8'>
        <div className='w-5 h-5 rounded bg-[#E55A2B] flex items-center justify-center'>
          <span className='text-white text-[9px] font-bold'>C</span>
        </div>
        <span className='text-sm font-semibold tracking-tight'>Crema Design System</span>
      </div>
      <div className='flex items-center gap-1 overflow-x-auto'>
        {[...NAV_ITEMS, ...COMPONENT_NAV_ITEMS].map((item) => (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap transition-colors ${page === item.key ? 'bg-[#E55A2B] text-white' : 'text-[#8C8C8C] hover:text-white'}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <button
        onClick={downloadAll}
        className='ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-[#E55A2B] text-white hover:bg-[#B83A16] transition-colors whitespace-nowrap'
      >
        <Download size={11} />
        전체 CSV 다운로드
      </button>
    </header>
  );
}
