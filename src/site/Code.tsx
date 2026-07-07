import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";

SyntaxHighlighter.registerLanguage("tsx", tsx);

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
