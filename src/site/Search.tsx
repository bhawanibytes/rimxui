import { useState, type KeyboardEvent, type RefObject } from "react";
import { SearchIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { pageGroups } from "./pages";

/** Finds a docs page. Without a search word it lists all of them. */
export function Search({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const words = query.toLowerCase().split(" ").filter(Boolean);
  const groups = pageGroups
    .map(({ title, pages }) => ({
      title,
      pages: pages.filter((page) => {
        const text = `${page.title} ${page.also ?? ""}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.pages.length > 0);
  const results = groups.flatMap((group) => group.pages);

  function open(path: string) {
    ref.current?.close();
    navigate(path);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      open(results[active].path);
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length > 0) {
      event.preventDefault();
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document.getElementById(`result-${next}`)?.scrollIntoView({
        block: "nearest",
      });
    }
  }

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-label="Search"
      onClose={() =>
        // After it has faded out, so the list doesn't change before that
        setTimeout(() => {
          setQuery("");
          setActive(0);
        }, 200)
      }
      onClick={(event) => {
        // A click on the dialog itself is a click next to the box inside it
        if (event.target === ref.current) ref.current.close();
      }}
      className="mx-auto mt-[12vh] w-[min(560px,calc(100vw-32px))] rounded-2xl border bg-card text-card-foreground outline-none max-md:mt-4 -translate-y-2 scale-98 opacity-0 transition-[opacity,translate,scale,display,overlay] transition-discrete duration-200 ease-out open:translate-y-0 open:scale-100 open:opacity-100 motion-reduce:transition-none starting:open:-translate-y-2 starting:open:scale-98 starting:open:opacity-0 backdrop:bg-black/60 backdrop:opacity-0 backdrop:backdrop-blur-[3px] backdrop:transition-opacity backdrop:duration-200 open:backdrop:opacity-100 motion-reduce:backdrop:transition-none starting:open:backdrop:opacity-0"
    >
      <div className="flex items-center gap-3 border-b px-4">
        <SearchIcon className="size-[18px] shrink-0 text-muted-foreground" />
        <input
          role="combobox"
          aria-label="Search the docs"
          aria-expanded="true"
          aria-controls="results"
          aria-activedescendant={results[active] && `result-${active}`}
          placeholder="Search the docs"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-[52px] w-full bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="rounded-md border px-1.5 py-0.5 text-xs text-muted-foreground hover:text-foreground"
        >
          Close
        </button>
      </div>
      <div
        id="results"
        role="listbox"
        aria-label="Pages"
        className="h-[min(420px,64dvh)] overflow-y-auto overscroll-contain p-2"
      >
        {groups.map((group) => (
          <div key={group.title} role="group" aria-label={group.title}>
            <p className="px-3 pt-3 pb-1 text-sm text-muted-foreground">
              {group.title}
            </p>
            {group.pages.map((page) => {
              const index = results.indexOf(page);
              return (
                <div
                  key={page.path}
                  id={`result-${index}`}
                  role="option"
                  aria-selected={index === active}
                  onClick={() => open(page.path)}
                  onMouseMove={() => setActive(index)}
                  className="cursor-pointer rounded-lg px-3 py-2 font-medium aria-selected:bg-muted"
                >
                  {page.title}
                </div>
              );
            })}
          </div>
        ))}
        {results.length === 0 && (
          <p className="px-3 py-10 text-center text-muted-foreground">
            No page found for “{query}”. Try another word.
          </p>
        )}
      </div>
    </dialog>
  );
}
