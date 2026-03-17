'use client';

import { useState, useMemo, type HTMLAttributes } from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Types
// ============================================

export type SortDirection = 'asc' | 'desc' | null;

export interface DataTableColumn<T> {
  key: string;
  header: string | React.ReactNode;
  accessor?: (row: T) => React.ReactNode;
  sortable?: boolean;
  sortFn?: (a: T, b: T, direction: 'asc' | 'desc') => number;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
  hidden?: boolean;
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  data: T[];
  columns: DataTableColumn<T>[];
  getRowKey: (row: T, index: number) => string | number;
  selectable?: boolean;
  selectedKeys?: (string | number)[];
  onSelectionChange?: (keys: (string | number)[]) => void;
  pagination?: boolean;
  pageSize?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  loading?: boolean;
  emptyText?: string;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
  onRowClick?: (row: T, index: number) => void;
}

/**
 * DataTable Component
 *
 * A feature-rich data table with sorting, pagination, and selection.
 *
 * @example
 * ```tsx
 * <DataTable
 *   data={users}
 *   columns={[
 *     { key: 'name', header: 'Name', sortable: true },
 *     { key: 'email', header: 'Email' },
 *   ]}
 *   getRowKey={(row) => row.id}
 *   pagination
 *   pageSize={10}
 * />
 * ```
 */
export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  getRowKey,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
  pagination = false,
  pageSize = 10,
  currentPage: controlledPage,
  onPageChange,
  loading = false,
  emptyText = 'No data available',
  striped = false,
  hoverable = true,
  compact = false,
  onRowClick,
  className,
  ...props
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [internalPage, setInternalPage] = useState(1);
  const page = controlledPage ?? internalPage;

  const setPage = (newPage: number) => {
    if (onPageChange) {
      onPageChange(newPage);
    } else {
      setInternalPage(newPage);
    }
  };

  const visibleColumns = columns.filter((col) => !col.hidden);

  const sortedData = useMemo(() => {
    if (!sortKey || !sortDirection) return data;
    const column = columns.find((col) => col.key === sortKey);
    if (!column) return data;

    return [...data].sort((a, b) => {
      if (column.sortFn) {
        return column.sortFn(a, b, sortDirection);
      }
      const aVal = a[sortKey as keyof T];
      const bVal = b[sortKey as keyof T];
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      const comparison = aVal < bVal ? -1 : 1;
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [data, sortKey, sortDirection, columns]);

  const paginatedData = useMemo(() => {
    if (!pagination) return sortedData;
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, pagination, page, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, sortedData.length);

  const allSelected = paginatedData.length > 0 && paginatedData.every((row, i) => selectedKeys.includes(getRowKey(row, i)));
  const someSelected = paginatedData.some((row, i) => selectedKeys.includes(getRowKey(row, i))) && !allSelected;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const newKeys = paginatedData.map((row, i) => getRowKey(row, i));
      onSelectionChange?.([...new Set([...selectedKeys, ...newKeys])]);
    } else {
      const pageKeys = paginatedData.map((row, i) => getRowKey(row, i));
      onSelectionChange?.(selectedKeys.filter((k) => !pageKeys.includes(k)));
    }
  };

  const handleSelectRow = (rowKey: string | number, checked: boolean) => {
    if (checked) {
      onSelectionChange?.([...selectedKeys, rowKey]);
    } else {
      onSelectionChange?.(selectedKeys.filter((k) => k !== rowKey));
    }
  };

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  return (
    <div className={cn('w-full', className)} {...props}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              {selectable && (
                <th className="w-10 p-3 text-left">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => { if (el) el.indeterminate = someSelected; }}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="h-4 w-4 rounded border-input"
                  />
                </th>
              )}
              {visibleColumns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    'text-left font-medium text-sm text-muted-foreground',
                    compact ? 'p-2' : 'p-3',
                    column.sortable && 'cursor-pointer select-none hover:text-foreground',
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right'
                  )}
                  style={{ width: column.width }}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <span className="inline-flex items-center">
                    {column.header}
                    {column.sortable && sortKey === column.key && (
                      <svg className={cn('ml-1 w-4 h-4', sortDirection === 'desc' && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="p-8 text-center text-muted-foreground">
                  <div className="flex justify-center items-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Loading...
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="p-8 text-center text-muted-foreground">
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIndex) => {
                const rowKey = getRowKey(row, rowIndex);
                const isSelected = selectedKeys.includes(rowKey);

                return (
                  <tr
                    key={rowKey}
                    className={cn(
                      'border-b border-border transition-colors',
                      striped && rowIndex % 2 === 1 && 'bg-muted/30',
                      hoverable && 'hover:bg-muted/50',
                      isSelected && 'bg-primary/10',
                      onRowClick && 'cursor-pointer'
                    )}
                    onClick={() => onRowClick?.(row, rowIndex)}
                  >
                    {selectable && (
                      <td className={compact ? 'p-2' : 'p-3'}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => handleSelectRow(rowKey, e.target.checked)}
                          onClick={(e) => e.stopPropagation()}
                          className="h-4 w-4 rounded border-input"
                        />
                      </td>
                    )}
                    {visibleColumns.map((column) => (
                      <td
                        key={column.key}
                        className={cn(
                          'text-sm',
                          compact ? 'p-2' : 'p-3',
                          column.align === 'center' && 'text-center',
                          column.align === 'right' && 'text-right'
                        )}
                      >
                        {column.accessor ? column.accessor(row) : (row[column.key as keyof T] as React.ReactNode)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-3 py-3 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Showing {startItem} to {endItem} of {sortedData.length} results
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setPage(1)} disabled={page === 1} className="px-2 py-1 rounded text-sm hover:bg-muted disabled:opacity-50">««</button>
            <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1} className="px-2 py-1 rounded text-sm hover:bg-muted disabled:opacity-50">«</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number;
              if (totalPages <= 5) pageNum = i + 1;
              else if (page <= 3) pageNum = i + 1;
              else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
              else pageNum = page - 2 + i;
              return (
                <button key={pageNum} type="button" onClick={() => setPage(pageNum)} className={cn('px-3 py-1 rounded text-sm', pageNum === page ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')}>
                  {pageNum}
                </button>
              );
            })}
            <button type="button" onClick={() => setPage(page + 1)} disabled={page === totalPages} className="px-2 py-1 rounded text-sm hover:bg-muted disabled:opacity-50">»</button>
            <button type="button" onClick={() => setPage(totalPages)} disabled={page === totalPages} className="px-2 py-1 rounded text-sm hover:bg-muted disabled:opacity-50">»»</button>
          </div>
        </div>
      )}
    </div>
  );
}

DataTable.displayName = 'DataTable';
