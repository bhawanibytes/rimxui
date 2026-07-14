import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function OptionalField() {
  return (
    <Label className="w-full max-w-64">
      <span>
        Website{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
      </span>
      <Input type="url" autoComplete="url" placeholder="https://" />
    </Label>
  );
}
