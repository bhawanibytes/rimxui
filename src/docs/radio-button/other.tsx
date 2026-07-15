import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioButton } from "@/components/ui/radio-button";

export default function SourceQuestion() {
  const [source, setSource] = useState("");

  return (
    <fieldset className="grid w-full max-w-64 gap-2.5">
      <legend className="mb-2.5 font-semibold">How did you find us?</legend>
      {["Search", "A friend", "Other"].map((name) => (
        <Label key={name} className="flex items-center gap-2.5">
          <RadioButton
            name="source"
            value={name}
            checked={source === name}
            onChange={() => setSource(name)}
          />
          {name}
        </Label>
      ))}
      {source === "Other" && (
        <Input aria-label="Where did you find us?" placeholder="Where?" />
      )}
    </fieldset>
  );
}
