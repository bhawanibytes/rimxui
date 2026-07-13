import { SyntaxHighlighter } from "./highlighter";

/** Coloured code. The colours are in index.css. */
export function Code({ children }: { children: string }) {
  return (
    <SyntaxHighlighter
      language="tsx"
      useInlineStyles={false}
      className="font-mono text-[13px] leading-[1.7]"
    >
      {children.trim()}
    </SyntaxHighlighter>
  );
}
