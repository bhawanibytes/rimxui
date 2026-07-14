import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingRow() {
  const id = useId();

  return (
    <div className="flex w-full max-w-72 items-center gap-6">
      <Label htmlFor={id} className="flex-1">
        Team name
      </Label>
      <Input id={id} defaultValue="Design" className="w-36" />
    </div>
  );
}
