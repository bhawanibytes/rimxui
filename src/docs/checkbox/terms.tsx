import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function TermsForm() {
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => event.preventDefault()} // your request
    >
      <Label className="flex items-center gap-2.5">
        <Checkbox name="terms" required />I accept the terms
      </Label>
      <Button>Create account</Button>
    </form>
  );
}
