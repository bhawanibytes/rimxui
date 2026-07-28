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
      onClick={(event) =>
        changeInCircle(event.currentTarget, () => {
          const dark = document.documentElement.classList.toggle("dark");
          localStorage.setItem("theme", dark ? "dark" : "light");
        })
      }
    >
      <Contrast className="[&_path]:fill-current" />
    </Button>
  );
}

/** Shows a change of the page in a circle that grows from `button`. */
export function changeInCircle(button: Element, change: () => void) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Older browsers change at once
  if (calm || !document.startViewTransition) return change();

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Far enough to reach the corner that is furthest away
  const size = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );

  function animate(part: string, keyframes: PropertyIndexedKeyframes) {
    document.documentElement.animate(keyframes, {
      duration: 600,
      easing: "cubic-bezier(.4, 0, .1, 1)",
      pseudoElement: `::view-transition${part}`,
    });
  }

  // The browser would fade both pictures, so keep them fully visible
  const visible = { opacity: [1, 1], mixBlendMode: ["normal", "normal"] };

  const transition = document.startViewTransition(change);
  transition.ready
    .then(() => {
      animate("-old(root)", visible);
      animate("-new(root)", {
        ...visible,
        clipPath: [
          `circle(0 at ${x}px ${y}px)`,
          `circle(${size}px at ${x}px ${y}px)`,
        ],
      });
    })
    .catch(() => {}); // a second click ends the first change

  // The browser blocks the page meanwhile. So a click ends the change, and is repeated
  function repeat({ target, clientX, clientY }: MouseEvent) {
    if (target !== document.documentElement) return;
    transition.skipTransition();
    requestAnimationFrame(() =>
      document
        .elementFromPoint(clientX, clientY)
        ?.closest<HTMLElement>("a, button, input, label, summary")
        ?.click(),
    );
  }
  addEventListener("click", repeat);
  transition.finished.finally(() => removeEventListener("click", repeat));
}
