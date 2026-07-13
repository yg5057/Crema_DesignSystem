import { Button } from '@/components/Button';

const swatches = [
  { name: 'fill-primary', cls: 'bg-fill-primary' },
  { name: 'fill-active', cls: 'bg-fill-active' },
  { name: 'fill-selected-orange', cls: 'bg-fill-selected-orange' },
  { name: 'fill-banner-yellow', cls: 'bg-fill-banner-yellow' },
  { name: 'fill-foodbar-green', cls: 'bg-fill-foodbar-green' },
  { name: 'fill-timer-red', cls: 'bg-fill-timer-red' },
];

export default function Home() {
  return (
    <main className='mx-auto max-w-desktop px-3xs py-xl tablet:px-xs desktop:px-xl'>
      <p className='text-label5-bold uppercase tracking-widest text-label-primary'>Crema Design System</p>
      <h1 className='mt-5xs text-display1 text-label-deep'>Crema 디자인 시스템</h1>
      <p className='mt-4xs max-w-[560px] text-body1 text-label-subtle'>
        React + TypeScript + Tailwind CSS 기반의 디자인 시스템입니다. <br />
        자세한 문서는 Storybook에서 확인하세요.
      </p>

      <div className='mt-md flex flex-wrap gap-4xs'>
        <Button>primary</Button>
        <Button variant='secondary'>secondary</Button>
        <Button variant='ghost'>ghost</Button>
        <Button disabled>disabled</Button>
      </div>

      <section className='mt-7xl'>
        <h2 className='text-title3 text-label-deep'>Semantic Fill</h2>
        <div className='mt-3xs grid grid-cols-2 gap-3xs tablet:grid-cols-3 desktop:grid-cols-6'>
          {swatches.map((s) => (
            <div key={s.name} className='rounded-sm border-sm border-line-subtler p-4xs shadow-card'>
              <div className={`h-16 rounded-2xs ${s.cls}`} />
              <p className='mt-5xs text-caption2-medium text-label-subtle'>{s.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
