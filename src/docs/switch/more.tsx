import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function BackupSettings() {
  const [backup, setBackup] = useState(false);

  return (
    <div className="grid w-full max-w-60 gap-4">
      <Label className="flex items-center justify-between">
        Back up my files
        <Switch
          checked={backup}
          onChange={(event) => setBackup(event.target.checked)}
        />
      </Label>
      <Label className="flex items-center justify-between">
        Also on mobile data
        <Switch disabled={!backup} />
      </Label>
    </div>
  );
}
