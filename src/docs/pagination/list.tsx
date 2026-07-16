import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

const invoices = Array.from({ length: 58 }, (_, i) => `Invoice ${i + 1}`);
const size = 5;

export default function InvoiceList() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * size;
  const shown = invoices.slice(start, start + size);

  return (
    <div className="grid w-full gap-3 text-sm">
      <p role="status" className="text-muted-foreground">
        {start + 1} to {start + shown.length} of {invoices.length}
      </p>
      <ul className="min-h-40 divide-y">
        {shown.map((name) => (
          <li key={name} className="py-1.5">
            {name}
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        pages={Math.ceil(invoices.length / size)}
        onPageChange={setPage}
      />
    </div>
  );
}
