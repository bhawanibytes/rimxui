import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";

// Only this language. All of them together are 520 KB
SyntaxHighlighter.registerLanguage("tsx", tsx);

export { SyntaxHighlighter };
