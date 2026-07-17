"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CircleCheck, CircleX, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastOptions = {
  variant?: "default" | "success" | "error";
  description?: string;
  action?: { label: string; onClick: () => void };
};

type ToastItem = ToastOptions & { id: number; title: string };

let toasts: ToastItem[] = [];
let lastId = 0;
const listeners = new Set<() => void>();
const empty: ToastItem[] = [];

function update(next: ToastItem[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Shows a message. Call it from anywhere in your code. */
export function toast(title: string, options: ToastOptions = {}) {
  update([...toasts, { ...options, title, id: ++lastId }]);
}

/** The place where messages appear. Put it once at the end of your app. */
export function Toaster({ className, ...props }: React.ComponentProps<"div">) {
  const items = useSyncExternalStore(
    subscribe,
    () => toasts,
    () => empty,
  );

  return (
    <div
      role="status"
      className={cn(
        "fixed right-4 bottom-4 z-50 grid w-[min(330px,calc(100vw-32px))] gap-2.5",
        className,
      )}
      {...props}
    >
      {items.map((item) => (
        <Toast key={item.id} {...item} />
      ))}
    </div>
  );
}

function Toast({ id, title, description, variant, action }: ToastItem) {
  const [paused, setPaused] = useState(false);
  const close = () => update(toasts.filter((item) => item.id !== id));

  useEffect(() => {
    // Errors stay, so nobody misses them
    if (paused || variant === "error") return;
    const timer = setTimeout(
      () => update(toasts.filter((item) => item.id !== id)),
      5000,
    );
    return () => clearTimeout(timer);
  }, [id, paused, variant]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex items-start gap-2.5 rounded-[calc(var(--radius)*1.5)] border bg-popover p-3.5 text-sm text-popover-foreground shadow-lg transition duration-300 motion-reduce:transition-none starting:translate-y-3 starting:opacity-0"
    >
      {variant === "success" && (
        <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
      )}
      {variant === "error" && (
        <CircleX className="mt-0.5 size-4 shrink-0 text-destructive" />
      )}
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p className="font-medium">{title}</p>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {action && (
        <button
          type="button"
          onClick={() => {
            action.onClick();
            close();
          }}
          className="cursor-pointer font-semibold underline-offset-4 hover:underline"
        >
          {action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className="mt-0.5 cursor-pointer rounded-sm text-muted-foreground hover:text-foreground"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
