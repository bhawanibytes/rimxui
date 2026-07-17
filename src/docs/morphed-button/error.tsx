import { useState } from "react";
import { MorphedButton } from "@/components/ui/morphed-button";

const fakeRequest = () =>
  new Promise((_, fail) =>
    setTimeout(() => fail(new Error("No connection")), 1200),
  );

export default function SendInvoice() {
  const [error, setError] = useState("");

  async function send() {
    setError("");
    try {
      await fakeRequest(); // your request
    } catch (problem) {
      setError("Not sent. Check your connection and try again.");
      throw problem; // so the button doesn't say "Done"
    }
  }

  return (
    <div className="grid w-full max-w-56 justify-items-center gap-3 text-center">
      <MorphedButton action={send}>Send invoice</MorphedButton>
      <p role="alert" className="text-sm text-destructive">
        {error}
      </p>
    </div>
  );
}
