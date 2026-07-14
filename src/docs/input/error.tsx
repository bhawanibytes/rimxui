import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EmailForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  return (
    <form
      noValidate
      className="grid w-full max-w-64 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setError(email.includes("@") ? "" : "Add the part with the @");
      }}
    >
      <Label>
        Email
        <Input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={error !== ""}
          aria-describedby="email-error"
        />
      </Label>
      <p id="email-error" role="alert" className="text-sm text-destructive">
        {error}
      </p>
      <Button>Continue</Button>
    </form>
  );
}
