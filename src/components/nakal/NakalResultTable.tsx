import { cn } from '@/lib/utils';

type Props = {
  id: string;
  title: string;
  description?: string;
  highlighted?: boolean;
  columns: string[];
  rows: string[][];
};

export function NakalResultTable({ id, title, description, highlighted, columns, rows }: Props) {
  return (
    <section className={cn(
      'overflow-hidden rounded-xl border border-[#D8E0E6] bg-white',
      highlighted && 'bg-[#F7F6F2]',
    )}>
      <div className="flex flex-col gap-1 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id} className="font-serif text-xl font-semibold text-[#2B102D]">{title}</h2>
          <span className="text-xs font-semibold tabular-nums text-[#5A4D5B]">{rows.length} {rows.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        {description && <p className="text-[13px] leading-5 text-[#5A4D5B]">{description}</p>}
      </div>

      {/* Stacked rows on small screens keep long Hindi names and mutation notes readable. */}
      <ul className="flex flex-col gap-2 border-t border-[#D8E0E6] bg-[#F8FAFB] p-3 md:hidden" aria-labelledby={id}>
        {rows.map((row, index) => (
          <li key={index} className="flex flex-col gap-2 rounded-lg border border-[#D8E0E6] bg-white p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E0E6] pb-2">
              <span className="text-xs font-semibold tabular-nums text-[#2B102D]">{columns[0]} · {row[0]}</span>
              {row[1] && columns[1] && <span className="rounded bg-[#F5EFF5] px-2 py-1 text-[10px] font-semibold text-[#2B102D]">{row[1]}</span>}
            </div>
            <dl className="space-y-2">
              {row.slice(1).map((value, column) => (
                <div key={column} className="flex flex-col gap-0.5">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-[#5A4D5B]">{columns[column + 1]}</dt>
                  <dd className="break-words text-[13px] leading-5 text-[#2B102D] [overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto border-t border-[#D8E0E6] md:block">
        <table className="w-full border-collapse text-left text-[13px]" aria-labelledby={id}>
          <thead>
            <tr className="border-b border-[#D8E0E6] bg-[#F8FAFB] text-[11px] font-bold uppercase tracking-wide text-[#5A4D5B]">
              {columns.map((label, index) => (
                <th scope="col" key={index} className="px-4 py-3 align-top">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D8E0E6] text-[#2B102D]">
            {rows.map(([first, ...cells], index) => (
              <tr key={index} className={index % 2 ? 'bg-[#F8FAFB]' : 'bg-white'}>
                <th scope="row" className="px-4 py-3 align-top text-left font-semibold tabular-nums [overflow-wrap:anywhere]">{first}</th>
                {cells.map((value, column) => (
                  <td key={column} className="px-4 py-3 align-top leading-5 [overflow-wrap:anywhere]">{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
