/** 컴포넌트 문서 섹션: 제목 + 설명 + 회색 쇼케이스 캔버스 */
export function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className='mb-12'>
      <h2 className='text-base font-semibold text-[#1C1C1C]'>{title}</h2>
      <p className='mt-1 whitespace-pre-line text-xs text-[#595959]'>{description}</p>
      <div className='mt-4 flex flex-col items-center gap-8 rounded-2xl bg-gray-500 px-8 py-12'>{children}</div>
    </section>
  );
}
