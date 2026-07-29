import { useSyncExternalStore } from "react";
import { Select } from "@/components/ui/select";
import { CopyButton } from "./CopyButton";

const runners = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
  yarn: "yarn dlx",
};
type Manager = keyof typeof runners;

// All commands on a page change together
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function savedManager(): Manager {
  const saved = localStorage.getItem("package-manager");
  return saved && saved in runners ? (saved as Manager) : "npm";
}

/** A shadcn command, for the package manager people use. */
export function Command({ children }: { children: string }) {
  const manager = useSyncExternalStore(subscribe, savedManager);
  const command = `${runners[manager]} shadcn@latest ${children}`;

  return (
    <div className="mt-5 flex items-center gap-1 rounded-xl border p-1 pl-3.5">
      <code
        data-command
        className="hide-scrollbar min-w-0 flex-1 overflow-x-auto text-[13px] whitespace-nowrap"
      >
        {command}
      </code>
      <Select
        aria-label="Package manager"
        value={manager}
        onChange={(event) => {
          localStorage.setItem("package-manager", event.target.value);
          listeners.forEach((listener) => listener());
        }}
        className="h-8 w-auto border-0 bg-sunk pr-7 pl-2.5 font-medium md:text-sm dark:bg-sunk"
      >
        {Object.keys(runners).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </Select>
      <CopyButton text={command} label="Copy command" />
    </div>
  );
}

/** Adds something from registry.json. */
export function InstallCommand({ name }: { name: string }) {
  return (
    <Command>{`add https://rimx.bhawanibytes.space/registry/${name}.json`}</Command>
  );
}
