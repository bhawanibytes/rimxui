import { useState } from "react";
import { chipVariants } from "@/components/ui/chip";

const types = ["Docs", "Photos", "Videos", "Music"];

export default function TypeFilter() {
  const [active, setActive] = useState(["Photos"]);

  return (
    <div role="group" aria-label="File type" className="flex flex-wrap gap-2">
      {types.map((type) => (
        <button
          key={type}
          type="button"
          aria-pressed={active.includes(type)}
          onClick={() =>
            setActive(
              active.includes(type)
                ? active.filter((name) => name !== type)
                : [...active, type],
            )
          }
          className={chipVariants()}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
