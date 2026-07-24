import { Code } from "./Code";
import { CopyButton } from "./CopyButton";

/** Code in a box, with a copy button. */
export function CodeBlock({ children }: { children: string }) {
  return (
    <div className="relative mt-3.5 overflow-hidden rounded-2xl border border-hair bg-sunk">
      <div className="max-h-[420px] overflow-auto px-[18px] py-4">
        <Code>{children}</Code>
      </div>
      <CopyButton
        text={children}
        label="Copy code"
        className="absolute top-2.5 right-2.5"
      />
    </div>
  );
}
