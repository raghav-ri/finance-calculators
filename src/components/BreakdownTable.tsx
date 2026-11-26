import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface TableColumn {
  key: string;
  header: string;
  align?: 'left' | 'right';
  highlightEmerald?: boolean;
}

export interface TableRowData {
  id: string | number;
  cells: Record<string, string | number>;
}

interface BreakdownTableProps {
  title: string;
  subtitle?: string;
  columns: TableColumn[];
  rows: TableRowData[];
  initialVisibleCount?: number;
}

export function BreakdownTable({
  title,
  subtitle,
  columns,
  rows,
  initialVisibleCount = 5,
}: BreakdownTableProps) {
  const [expanded, setExpanded] = useState(false);

  const hasMore = rows.length > initialVisibleCount;
  const visibleRows = expanded ? rows : rows.slice(0, initialVisibleCount);

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A]">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[#64748B]">{subtitle}</p>
          )}
        </div>
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
          >
            {expanded ? (
              <>
                Show Less <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                View All {rows.length} Years <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`whitespace-nowrap px-4 py-3 ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {visibleRows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-[#F8FAFC]/80"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`tabular-nums whitespace-nowrap px-4 py-3 ${
                      col.align === 'right' ? 'text-right' : 'text-left font-medium text-[#0F172A]'
                    } ${
                      col.highlightEmerald
                        ? 'font-semibold text-[#059669]'
                        : 'text-[#0F172A]'
                    }`}
                  >
                    {row.cells[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hasMore && !expanded && (
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]/60 px-5 py-2.5 text-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="text-xs font-semibold text-[#059669] hover:underline"
          >
            Expand remaining {rows.length - initialVisibleCount} rows
          </button>
        </div>
      )}
    </div>
  );
}
