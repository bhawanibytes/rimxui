import { Contrast, SearchIcon } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "@/components/DarkMode/ThemeProvider";
import { ROUTES } from "../routes/routes";

const linkClass = "hover:text-foreground aria-[current=page]:text-foreground";

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

export function Header({ onSearch }: { onSearch: () => void }) {
  const { toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-[1240px] items-center gap-3 px-4 text-[15px] font-medium md:gap-6 md:px-6">
        <Link
          to={ROUTES.home}
          className="text-[19px] font-bold tracking-tight"
          aria-label="RiMX UI, home"
        >
          R<span className="text-primary">i</span>MX
        </Link>
        <nav
          aria-label="Main"
          className="mr-auto flex gap-3.5 text-muted-foreground md:gap-[22px]"
        >
          <NavLink to={ROUTES.docs} end className={linkClass}>
            Docs
          </NavLink>
          <NavLink to={ROUTES.componentsOverview} className={linkClass}>
            Components
          </NavLink>
          <a
            href="https://github.com/bhawanibytes/rimxui"
            className={`max-md:hidden ${linkClass}`}
          >
            GitHub
          </a>
        </nav>
        <button
          type="button"
          onClick={onSearch}
          className="flex h-9 w-[210px] items-center gap-2.5 rounded-lg border border-hair bg-sunk pr-2 pl-3 text-sm text-muted-foreground hover:text-foreground max-md:hidden"
        >
          <SearchIcon className="size-4" />
          Search
          <kbd className="ml-auto rounded-[5px] border px-1.5 font-mono text-xs">
            {shortcut}
          </kbd>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between light and dark"
          className="grid size-9 place-items-center rounded-lg hover:bg-sunk"
        >
          <Contrast className="size-[18px]" />
        </button>
      </div>
    </header>
  );
}
