import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DownloadButton() {
  return (
    <Button variant="outline" size="icon" aria-label="Download">
      <Download />
    </Button>
  );
}
