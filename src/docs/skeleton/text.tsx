import { Skeleton } from "@/components/ui/skeleton";

export default function TextSkeleton() {
  return (
    <div className="grid w-full max-w-60 gap-2.5">
      <Skeleton className="mb-1.5 h-6 w-3/5" />
      <Skeleton />
      <Skeleton />
      <Skeleton className="w-2/3" />
    </div>
  );
}
