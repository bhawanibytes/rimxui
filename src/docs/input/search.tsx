import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function SearchField() {
  return (
    <div className="relative w-full max-w-64">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        aria-label="Search files"
        placeholder="Search files"
        className="pl-9"
      />
    </div>
  );
}
