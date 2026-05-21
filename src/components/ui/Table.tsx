import { ReactNode } from "react";

export interface Column<T> {
  key: string;
  header: ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
  valign?: "top" | "middle" | "bottom";
  render: (item: T, index: number) => ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyState?: ReactNode;
  skeletonRows?: number;
  onRowClick?: (item: T, index: number) => void;
}

function TableSkeleton({
  columns,
  rows,
}: {
  columns: Column<any>[];
  rows: number;
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="border-b border-white/5">
          {columns.map((col, colIndex) => {
            // Render different skeleton based on column key
            let skeletonContent;

            if (col.key === "preview") {
              skeletonContent = (
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-lg bg-white/5 animate-pulse shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-white/5 rounded w-3/4 animate-pulse" />
                  </div>
                </div>
              );
            } else if (col.key === "account") {
              skeletonContent = (
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-white/5 animate-pulse" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 bg-white/5 rounded w-24 animate-pulse" />
                    <div className="h-2.5 bg-white/5 rounded w-16 animate-pulse" />
                  </div>
                </div>
              );
            } else if (col.key === "platform") {
              skeletonContent = (
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-md bg-white/5 animate-pulse" />
                  <div className="h-3 bg-white/5 rounded w-20 animate-pulse" />
                </div>
              );
            } else if (col.key === "status") {
              skeletonContent = (
                <div className="h-6 bg-white/5 rounded-full w-20 animate-pulse" />
              );
            } else if (col.key === "date") {
              skeletonContent = (
                <div className="h-3 bg-white/5 rounded w-32 animate-pulse" />
              );
            } else if (col.key === "actions") {
              skeletonContent = (
                <div className="flex justify-end">
                  <div className="size-6 bg-white/5 rounded animate-pulse" />
                </div>
              );
            } else {
              // Default skeleton
              skeletonContent = (
                <div
                  className="h-8 bg-white/5 rounded animate-pulse"
                  style={{ width: col.width || "100%" }}
                />
              );
            }

            return (
              <td key={colIndex} className="px-4 py-3">
                {skeletonContent}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

export default function Table<T>({
  columns,
  data,
  isLoading = false,
  emptyState,
  skeletonRows = 8,
  onRowClick,
}: TableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr
            className="border-b border-white/5"
            style={{ background: "var(--color-dark4)" }}
          >
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-${col.align || "left"} text-[11px] font-semibold uppercase tracking-wider`}
                style={{
                  color: "var(--color-placeholder)",
                  fontFamily: "var(--font-sans)",
                  width: col.width,
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <TableSkeleton columns={columns} rows={skeletonRows} />
          ) : data.length === 0 ? (
            <tr className="h-full">
              <td
                colSpan={columns.length}
                className="px-4"
                style={{ height: "calc(100vh - 320px)" }}
              >
                <div className="flex items-center justify-center h-full">
                  {emptyState || (
                    <div
                      className="text-center"
                      style={{
                        color: "var(--color-muted3)",
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      No data available
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={index}
                className={`border-b border-white/5 hover:bg-white/2 transition-colors ${
                  onRowClick ? "cursor-pointer" : ""
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
                onClick={() => onRowClick?.(item, index)}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-4"
                    style={{ verticalAlign: col.valign ?? "middle" }}
                  >
                    {col.render(item, index)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
