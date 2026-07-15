import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";

export default function ResendCode() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <div className="grid w-full max-w-56 justify-items-start gap-3">
      <OtpInput maxLength={4} aria-label="Code" />
      <Button
        variant="outline"
        size="sm"
        disabled={seconds > 0}
        onClick={() => setSeconds(30)} // send the code here
      >
        {seconds > 0 ? `Send again in ${seconds} s` : "Send a new code"}
      </Button>
    </div>
  );
}
