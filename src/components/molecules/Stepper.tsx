export interface StepperProps {
  /** 단계 라벨 목록 */
  steps: string[];
  /** 현재 활성 단계 인덱스 (0부터) */
  activeIndex?: number;
  className?: string;
}

/** 세로 방향 단계 표시기. 활성 단계는 주황으로 강조됩니다. */
export function Stepper({ steps, activeIndex = 0, className = '' }: StepperProps) {
  return (
    <ol className={`flex flex-col ${className}`}>
      {steps.map((step, i) => {
        const active = i === activeIndex;
        const isLast = i === steps.length - 1;
        return (
          <li key={step} className='flex gap-5xs'>
            <div className='flex flex-col items-center'>
              <span className={`h-4xs w-4xs shrink-0 rounded-circle ${active ? 'bg-fill-primary' : 'bg-fill-light'}`} aria-hidden />
              {!isLast && <span className='w-[2px] flex-1 bg-fill-disabled' aria-hidden />}
            </div>
            <span className={`-mt-[3px] pb-md text-caption3 ${active ? 'text-label-primary' : 'text-label-subtler'}`}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
