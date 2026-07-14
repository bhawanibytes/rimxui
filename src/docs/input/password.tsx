import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PasswordField() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full max-w-64">
      <Input
        type={visible ? "text" : "password"}
        autoComplete="current-password"
        aria-label="Password"
        placeholder="Password"
        className="pr-10"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute top-0 right-0"
        aria-label="Show password"
        aria-pressed={visible}
        onClick={() => setVisible(!visible)}
      >
        {visible ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}
