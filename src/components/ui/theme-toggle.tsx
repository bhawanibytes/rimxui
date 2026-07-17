"use client";

import { Contrast } from "lucide-react";
import { Button } from "@/components/ui/button";

type ThemeToggleProps = Omit<
  React.ComponentProps<typeof Button>,
  "onClick" | "children"
>;

export function ThemeToggle(props: ThemeToggleProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark"
      {...props}
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("theme", dark ? "dark" : "light");
      }}
    >
      <Contrast />
    </Button>
  );
}
