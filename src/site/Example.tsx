import type { ReactNode } from "react";
import { Code } from "./Code";
import { CopyButton } from "./CopyButton";

/** A live example with its code. Both come from the same file. */
export function Example({
  title,
  text,
  code,
  children,
}: {
  title: string;
  text: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-6.5">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-[15px] text-muted-foreground">{text}</p>
      <div className="mt-3 grid overflow-hidden rounded-2xl border border-hair bg-sunk md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
        <div className="preview grid min-h-40 place-items-center px-[18px] py-6">
          {children}
        </div>
        <div className="relative min-w-0 border-hair max-md:border-t md:border-l">
          <div className="max-h-[340px] overflow-auto px-[18px] py-4">
            <Code>{code}</Code>
          </div>
          <CopyButton
            text={code}
            label="Copy code"
            className="absolute top-2.5 right-2.5"
          />
        </div>
      </div>
    </div>
  );
}
