import { useState } from "react";
import { Select } from "@/components/ui/select";

const files = [
  { name: "Notes.txt", size: 120 },
  { name: "Invoice.pdf", size: 12 },
  { name: "Logo.svg", size: 4 },
];

export default function SortedFiles() {
  const [sort, setSort] = useState("name");
  const sorted = [...files].sort((a, b) =>
    sort === "name" ? a.name.localeCompare(b.name) : b.size - a.size,
  );

  return (
    <div className="grid w-full max-w-60 gap-3 text-sm">
      <Select
        aria-label="Sort by"
        className="w-40"
        value={sort}
        onChange={(event) => setSort(event.target.value)}
      >
        <option value="name">Name</option>
        <option value="size">Largest first</option>
      </Select>
      <ul className="grid gap-1.5">
        {sorted.map((file) => (
          <li key={file.name} className="flex justify-between">
            {file.name}
            <span className="text-muted-foreground">{file.size} KB</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
