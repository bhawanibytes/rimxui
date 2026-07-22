import { cn } from "@/lib/utils";

const number =
  "inline-grid h-4.25 min-w-4.25 shrink-0 place-items-center rounded-[min(5px,var(--radius))] bg-foreground/10 px-1 text-[11px] leading-none font-semibold";

export type Source = {
  title: string;
  href: string;
  /** Where in the source, for example "page 2". */
  detail?: string;
};

type SourceListProps = React.ComponentProps<"ol"> & { sources: Source[] };

export function SourceList({ sources, className, ...props }: SourceListProps) {
  return (
    <ol
      aria-label="Sources"
      className={cn("grid gap-1.5 text-sm", className)}
      {...props}
    >
      {sources.map((source, index) => (
        <li key={index}>
          <a
            href={source.href}
            target="_blank"
            className="flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
          >
            <span className={number}>{index + 1}</span>
            <span className="truncate">{source.title}</span>
            {source.detail && (
              <span className="ml-auto shrink-0 text-[13px] text-muted-foreground">
                {source.detail}
              </span>
            )}
          </a>
        </li>
      ))}
    </ol>
  );
}

type SourceRefProps = Omit<React.ComponentProps<"a">, "children"> & {
  number: number;
};

/** The small number in the text. It opens the source. */
export function SourceRef({
  number: value,
  className,
  ...props
}: SourceRefProps) {
  return (
    <a
      target="_blank"
      aria-label={`Source ${value}`}
      className={cn(
        number,
        "mx-0.5 align-[1px] transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {value}
    </a>
  );
}
