'use client';

import { useState } from 'react';
import { FONT, type PageKey } from '@/constants/foundation';
import { Header } from '@/components/foundation/header';
import { Sidebar } from '@/components/foundation/sidebar';
import { ColorPrimitivePage } from '@/components/foundation/color-primitive';
import { ColorSemanticPage } from '@/components/foundation/color-semantic';
import { TypographyPage } from '@/components/foundation/typography';
import { SpacingPage } from '@/components/foundation/spacing';
import { ShapePage } from '@/components/foundation/shape';
import { ShadowPage } from '@/components/foundation/shadow';
import { IconPage } from '@/components/foundation/icon';
import { BreakpointPage } from '@/components/foundation/breakpoint';

export default function Home() {
  const [page, setPage] = useState<PageKey>('color-primitive');

  const pages: Record<PageKey, React.ReactNode> = {
    'color-primitive': <ColorPrimitivePage />,
    'color-semantic': <ColorSemanticPage />,
    typography: <TypographyPage />,
    spacing: <SpacingPage />,
    shape: <ShapePage />,
    shadow: <ShadowPage />,
    icon: <IconPage />,
    breakpoint: <BreakpointPage />,
  };

  return (
    <div className='min-h-screen bg-[#F7F7F7] flex flex-col' style={{ fontFamily: FONT }}>
      <Header page={page} onChange={setPage} />

      <div className='flex flex-1 min-h-0'>
        <Sidebar page={page} onChange={setPage} />

        <main className='flex-1 overflow-y-auto'>
          {/* max-w-4xl은 crema spacing 토큰(4xl=52px)과 충돌하므로 원래 값(56rem)을 직접 지정 */}
          <div className='max-w-[56rem] mx-auto px-8 py-8'>{pages[page]}</div>
        </main>
      </div>
    </div>
  );
}
