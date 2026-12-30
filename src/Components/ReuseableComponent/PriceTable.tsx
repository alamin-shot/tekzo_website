import type { ReactNode } from "react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { PriceTableRow } from "@/types/components/priceTable.types";
import { formatNumber } from "@/lib/formatNumber";

interface PriceTableProps {
  id: string;
  title: string;
  note?: ReactNode;
  /** Headings of the three columns. */
  columns: [string, string, string];
  rows: PriceTableRow[];
}

/** Prices as a real table in the page's HTML, so search engines can read them. */
export default function PriceTable({ id, title, note, columns, rows }: PriceTableProps) {
  if (rows.length === 0) return null;
  return (
    <section aria-labelledby={id} className="my-6 lg:my-10 rounded-2xl lg:rounded-[32px] bg-white p-5 md:p-8">
      <h2 id={id} className="text-lg md:text-2xl font-bold text-gray-900">{title}</h2>
      {note ? <p className="mt-1 text-sm text-gray-600">{note}</p> : null}
      <table className="mt-4 w-full text-left text-sm md:text-base">
        <thead>
          <tr className="border-b border-gray-200 text-gray-600">
            {columns.map((column) => <th key={column} scope="col" className="py-2 pr-3 font-semibold last:pr-0 last:text-right">{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-gray-100 last:border-0">
              <th scope="row" className="py-3 pr-3 font-semibold text-gray-900">
                {row.href ? <PreFetchLink prefetch={false} href={row.href} className="hover:text-secondary hover:underline">{row.label}</PreFetchLink> : row.label}
              </th>
              <td className="whitespace-nowrap py-3 pr-3 text-gray-900">{`৳${formatNumber(row.price)}`}</td>
              <td className="py-3 text-right text-gray-700">{row.availability}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
