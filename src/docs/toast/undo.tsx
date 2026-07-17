import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function DeleteWithUndo() {
  const [files, setFiles] = useState(3);

  return (
    <div className="grid justify-items-center gap-3 text-sm">
      {files} files
      <Button
        variant="outline"
        disabled={files === 0}
        onClick={() => {
          setFiles((count) => count - 1);
          toast("File deleted", {
            action: {
              label: "Undo",
              onClick: () => setFiles((count) => count + 1),
            },
          });
        }}
      >
        Delete a file
      </Button>
    </div>
  );
}
