import { useState } from "react";
import { Label } from "@/components/ui/label";
import { OtpInput } from "@/components/ui/otp-input";

export default function CodeCheck() {
  const [code, setCode] = useState("");
  const complete = code.length === 6;
  const correct = code === "123456"; // your server checks this

  return (
    <div className="grid w-full max-w-74 gap-2 text-sm">
      <Label>
        Code from your email
        <OtpInput
          value={code}
          onChange={(event) => setCode(event.target.value)}
          aria-invalid={complete && !correct}
          aria-describedby="code-result"
        />
      </Label>
      <p id="code-result" role="status" className="text-muted-foreground">
        {!complete && "Try 123456"}
        {complete && (correct ? "That's right" : "Wrong code. Check it again")}
      </p>
    </div>
  );
}
