/** Turns the docs page around an element into Markdown. */
export function pageAsMarkdown(element: Element) {
  const page = element.closest("article")!;
  const parts = page.querySelectorAll<HTMLElement>(
    "h1, h2, h3, summary, p, pre, tr, [data-command]",
  );
  return (
    [...parts]
      .filter((part) => !part.closest(".preview, [data-skip]"))
      .map(partAsMarkdown)
      .join("\n\n")
      // The rows of a table belong together
      .replace(/\|\n\n\|/g, "|\n|") + "\n"
  );
}

function partAsMarkdown(part: HTMLElement) {
  const text = part.textContent ?? "";
  switch (part.tagName) {
    case "H1":
      return `# ${text}`;
    case "H2":
      return `## ${text}`;
    case "H3":
    case "SUMMARY":
      return `### ${text}`;
    case "PRE":
      return `\`\`\`tsx\n${text}\n\`\`\``;
    case "CODE":
      return `Run: \`${text}\``;
    case "TR": {
      const cells = [...part.children].map((cell) =>
        (cell as HTMLElement).innerText
          .trim()
          .replace(/\s*\n\s*/g, ": ")
          .replace(/\|/g, "\\|"),
      );
      const row = `| ${cells.join(" | ")} |`;
      const isHead = part.parentElement?.tagName === "THEAD";
      return isHead ? `${row}\n|${" --- |".repeat(cells.length)}` : row;
    }
    default: {
      // "Right:" and "Wrong:" are only icons on the page
      const icon = part.querySelector("svg[aria-label]");
      return icon ? `- ${icon.getAttribute("aria-label")} ${text}` : text;
    }
  }
}
