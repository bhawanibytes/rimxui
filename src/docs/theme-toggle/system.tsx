import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export default function ThemeSetting() {
  const [theme, setTheme] = useState("system");

  // Read it here, because a server has no localStorage
  useEffect(() => setTheme(localStorage.getItem("theme") ?? "system"), []);

  function choose(next: string) {
    setTheme(next);
    if (next === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", next);

    const systemIsDark = matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle(
      "dark",
      next === "system" ? systemIsDark : next === "dark",
    );
  }

  return (
    <Label className="w-full max-w-52">
      Theme
      <Select value={theme} onChange={(event) => choose(event.target.value)}>
        <option value="system">Like my device</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </Select>
    </Label>
  );
}
