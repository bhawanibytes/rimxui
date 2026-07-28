import { useState } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

const path = ["Files", "Clients", "Studio Nord", "2026", "Posters"];

export default function LongPath() {
  const [all, setAll] = useState(false);
  const shown = all ? path : [path[0], "…", ...path.slice(-2)];

  return (
    <Breadcrumbs>
      {shown.map((name) => {
        if (name === "…")
          return (
            <button
              key={name}
              type="button"
              aria-label="Show the whole path"
              onClick={() => setAll(true)}
              className="cursor-pointer rounded-md px-2 py-0.5 transition-colors hover:bg-muted"
            >
              {name}
            </button>
          );
        if (name === path[path.length - 1])
          return (
            <span key={name} aria-current="page">
              {name}
            </span>
          );
        return (
          <a key={name} href="#examples">
            {name}
          </a>
        );
      })}
    </Breadcrumbs>
  );
}
