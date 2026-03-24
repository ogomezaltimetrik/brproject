import { clsx } from "clsx";
import React from "react";

interface Column<T> {
  key:        keyof T | string;
  header:     string;
  width?:     string;
  align?:     "left" | "center" | "right";
  render?:    (row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns:    Column<T>[];
  data:       T[];
  striped?:   boolean;
  hoverable?: boolean;
  compact?:   boolean;
  className?: string;
}

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  striped   = false,
  hoverable = true,
  compact   = false,
  className,
}: TableProps<T>) {
  const cellPad = compact ? "px-4 py-2" : "px-4 py-3";

  return (
    <div className={clsx("w-full overflow-x-auto rounded-xl border border-[#E6E6E6]", className)}>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-[#F5F5F5] border-b border-[#E6E6E6]">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={col.width ? { width: col.width } : undefined}
                className={clsx(
                  "font-semibold text-[#4D4D4D] uppercase tracking-wide text-xs whitespace-nowrap",
                  cellPad,
                  col.align === "center" && "text-center",
                  col.align === "right"  && "text-right",
                  (!col.align || col.align === "left") && "text-left"
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className={clsx(
                "border-b border-[#E6E6E6] last:border-0",
                striped && i % 2 === 0 && "bg-white",
                striped && i % 2 !== 0 && "bg-[#FAFAFA]",
                !striped && "bg-white",
                hoverable && "hover:bg-[#E5EFF5] transition-colors duration-100"
              )}
            >
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className={clsx(
                    "text-[#333333]",
                    cellPad,
                    col.align === "center" && "text-center",
                    col.align === "right"  && "text-right"
                  )}
                >
                  {col.render
                    ? col.render(row)
                    : (row[col.key as keyof T] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
