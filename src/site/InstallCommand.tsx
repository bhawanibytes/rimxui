import { useState } from "react";
import { CopyButton } from "./CopyButton";

const runners = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
  yarn: "yarn dlx",
};
type Manager = keyof typeof runners;

export function InstallCommand({ name }: { name: string }) {
  const [manager, setManager] = useState<Manager>(() => {
    const saved = localStorage.getItem("package-manager");
    return saved && saved in runners ? (saved as Manager) : "npm";
  });
  const command = `${runners[manager]} shadcn@latest add https://rimxui.vercel.app/registry/${name}.json`;

  return (
    <div className="mt-5 flex items-center gap-1 rounded-xl border p-1 pl-3.5">
      <code
        data-command
        className="hide-scrollbar min-w-0 flex-1 overflow-x-auto text-[13px] whitespace-nowrap"
      >
        {command}
      </code>
      <select
        aria-label="Package manager"
        value={manager}
        onChange={(event) => {
          setManager(event.target.value as Manager);
          localStorage.setItem("package-manager", event.target.value);
        }}
        className="h-8 cursor-pointer rounded-lg bg-sunk px-2 text-sm font-medium"
      >
        {Object.keys(runners).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <CopyButton text={command} label="Copy command" />
    </div>
  );
}
