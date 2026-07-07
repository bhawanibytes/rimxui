import type { ReactNode } from "react";

export function Table({
  head,
  children,
}: {
  head: string[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[15px] [&_td]:border-b [&_td]:border-hair [&_td]:py-[11px] [&_td]:pr-4 [&_td]:align-top [&_th]:border-b [&_th]:border-hair [&_th]:py-[11px] [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold">
        <thead>
          <tr>
            {head.map((title) => (
              <th key={title}>{title}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** One row of the options table. */
export function Option({
  name,
  type,
  text,
  initial,
}: {
  name: string;
  type: string;
  text: string;
  initial?: string;
}) {
  return (
    <tr>
      <td>
        <code className="text-[13px]">{name}</code>
      </td>
      <td>
        <code className="code-type text-[13px]">{type}</code>
        <span className="mt-0.5 block text-sm text-muted-foreground">
          {text}
        </span>
      </td>
      <td>{initial && <code className="text-[13px]">{initial}</code>}</td>
    </tr>
  );
}

export function Key({ children }: { children: string }) {
  return (
    <kbd className="inline-block rounded-md border border-b-2 bg-sunk px-2 py-0.5 font-sans text-[12.5px] font-medium whitespace-nowrap">
      {children}
    </kbd>
  );
}
