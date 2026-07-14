import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const max = 160;

export default function BioField() {
  const [bio, setBio] = useState("");

  return (
    <div className="grid w-full max-w-72 gap-1.5">
      <Label>
        About you
        <Textarea
          maxLength={max}
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          aria-describedby="bio-left"
        />
      </Label>
      <p id="bio-left" className="text-sm text-muted-foreground">
        {max - bio.length} characters left
      </p>
    </div>
  );
}
