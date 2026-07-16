import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function FileList() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 2000); // your request
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className="grid w-full max-w-56 justify-items-start gap-4 text-sm">
      <p role="status" className="sr-only">
        {loading ? "Loading files" : "Files loaded"}
      </p>
      {["Posters", "Invoices"].map((name) => (
        <div key={name} className="flex w-full items-center gap-3">
          {loading ? (
            <Skeleton className="size-9 rounded-full" />
          ) : (
            <span className="grid size-9 place-items-center rounded-full bg-primary/12 font-semibold text-primary">
              {name[0]}
            </span>
          )}
          {loading ? <Skeleton className="w-28" /> : name}
        </div>
      ))}
      <Button
        size="sm"
        variant="outline"
        disabled={loading}
        onClick={() => setLoading(true)}
      >
        Load again
      </Button>
    </div>
  );
}
