import { Card } from '@/components/ui/card';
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
    <Card className={cn('overflow-hidden', highlighted && 'border-notice-border bg-notice/40')}>
      <div className="p-4 sm:p-5">
        <h2 id={id} className="text-xl">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      <ul className="divide-y border-t md:hidden" aria-labelledby={id}>
        {rows.map((row, index) => (
          <li key={index} className="px-4 py-3">
            <dl className="space-y-2 text-sm">
              {row.map((value, column) => (
                <div key={column} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3">
                  <dt className="text-muted-foreground">{columns[column]}</dt>
                  <dd className={cn('break-words [overflow-wrap:anywhere]', column === 0 && 'font-semibold text-primary')}>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto border-t md:block">
        <table className="w-full text-left text-sm" aria-labelledby={id}>
          <thead className={highlighted ? 'bg-notice' : 'bg-muted/60'}>
            <tr>{columns.map((label, index) => <th scope="col" key={index} className="px-3 py-2 align-top font-semibold">{label}</th>)}</tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(([first, ...cells], index) => (
              <tr key={index} className="odd:bg-background/40">
                <th scope="row" className="px-3 py-2 align-top font-semibold [overflow-wrap:anywhere]">{first}</th>
                {cells.map((value, column) => <td key={column} className="px-3 py-2 align-top [overflow-wrap:anywhere]">{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
