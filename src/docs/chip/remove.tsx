import { useState } from "react";
import { X } from "lucide-react";
import { Chip } from "@/components/ui/chip";

export default function TagList() {
  const [tags, setTags] = useState(["Design", "Invoices", "2026"]);

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Chip key={tag}>
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => setTags(tags.filter((name) => name !== tag))}
            className="-mr-1 cursor-pointer rounded-full p-0.5 opacity-60 hover:opacity-100"
          >
            <X />
          </button>
        </Chip>
      ))}
    </div>
  );
}
