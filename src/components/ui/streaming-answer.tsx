"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type StreamingAnswerProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Everything that has arrived so far. */
  text: string;
  /** More text is coming. */
  busy?: boolean;
  /** Draws the text, for example as Markdown. */
  children?: (text: string) => React.ReactNode;
};

export function StreamingAnswer({
  text,
  busy = false,
  children,
  className,
  ...props
}: StreamingAnswerProps) {
  // Text arrives in bursts. This shows it at an even speed
  const [length, setLength] = useState(busy ? 0 : text.length);
  const arrived = useRef(text.length);
  const behind = length < text.length;
  const running = busy || behind;

  useEffect(() => {
    arrived.current = text.length;
  }, [text]);

  useEffect(() => {
    if (!behind) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(() => {
      setLength(
        (now) => now + Math.ceil((arrived.current - now) / (calm ? 1 : 8)),
      );
    }, 30);
    return () => clearInterval(timer);
  }, [behind]);

  // Half a word could jump to the next line when it grows, so wait for all of it
  const shown = running
    ? text.slice(0, length).replace(/\S{1,20}$/u, "")
    : text;

  return (
    <div
      aria-live="polite"
      aria-busy={running}
      className={cn(
        "text-sm leading-relaxed wrap-anywhere",
        running &&
          "*:last:after:ml-0.5 *:last:after:inline-block *:last:after:h-[1em] *:last:after:w-1.75 *:last:after:animate-pulse *:last:after:rounded-[1px] *:last:after:bg-primary *:last:after:align-[-2px] *:last:after:content-[''] motion-reduce:*:last:after:animate-none",
        className,
      )}
      {...props}
    >
      {children && shown ? (
        children(shown)
      ) : (
        <p className="whitespace-pre-wrap">{shown}</p>
      )}
    </div>
  );
}
