"use client";

import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type MorphedButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "onClick" | "loading"
> & {
  /** Your work. The button shows that it is running until this is finished. */
  action: () => Promise<unknown>;
  /** What the button says when it worked. */
  done?: string;
};

export function MorphedButton({
  action,
  done = "Done",
  children,
  ...props
}: MorphedButtonProps) {
  const [state, setState] = useState<"ready" | "busy" | "done">("ready");
  const [width, setWidth] = useState<number>();
  const content = useRef<HTMLSpanElement>(null);

  // The width can only change smoothly when it is a number, so measure it
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(content.current!);
    return () => observer.disconnect();
  }, [state]);

  useEffect(() => {
    if (state !== "done") return;
    const timer = setTimeout(() => setState("ready"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function run() {
    if (state !== "ready") return;
    setState("busy");
    try {
      await action();
      setState("done");
    } catch (error) {
      setState("ready");
      throw error;
    }
  }

  return (
    <Button
      type="button"
      {...props}
      aria-disabled={state !== "ready"}
      onClick={run}
    >
      <span
        style={{ width }}
        className="flex justify-center overflow-hidden transition-[width] duration-300 ease-out motion-reduce:transition-none"
      >
        <span
          key={state}
          ref={content}
          role={state === "ready" ? undefined : "status"}
          className="flex w-max shrink-0 items-center gap-2 transition duration-300 motion-reduce:transition-none starting:scale-75 starting:opacity-0"
        >
          {state === "ready" && children}
          {state === "busy" && (
            <LoaderCircle aria-label="Working" className="animate-spin" />
          )}
          {state === "done" && (
            <>
              <Check />
              {done}
            </>
          )}
        </span>
      </span>
    </Button>
  );
}
