'use client';

import { ChevronRight } from 'lucide-react';
import { COMPONENT_NAV_ITEMS, NAV_ITEMS, type NavItem, type PageKey } from '@/constants/foundation';

function NavGroup({ title, items, page, onChange }: { title: string; items: NavItem[]; page: PageKey; onChange: (page: PageKey) => void }) {
  return (
    <>
      <p className='text-[10px] font-semibold text-[#C7C7C7] uppercase tracking-widest px-4 mb-3'>{title}</p>
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => onChange(item.key)}
          className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors ${page === item.key ? 'bg-[#FAE0D5] text-[#B83A16]' : 'text-[#595959] hover:bg-[#F7F7F7]'}`}
        >
          <span className='text-[10px] font-mono text-[#C7C7C7] w-5'>{item.num}</span>
          <span className='text-sm font-medium'>{item.label}</span>
          {page === item.key && <ChevronRight size={12} className='ml-auto text-[#E55A2B]' />}
        </button>
      ))}
    </>
  );
}

export function Sidebar({ page, onChange }: { page: PageKey; onChange: (page: PageKey) => void }) {
  return (
    <aside className='w-52 bg-white border-r border-[#EFEFEF] flex-shrink-0 py-4'>
      <NavGroup title='Foundation' items={NAV_ITEMS} page={page} onChange={onChange} />
      <div className='my-4 border-t border-[#EFEFEF]' />
      <NavGroup title='Components' items={COMPONENT_NAV_ITEMS} page={page} onChange={onChange} />
    </aside>
  );
}
