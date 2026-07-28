"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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
  const toaster = useRef<HTMLDivElement>(null);
  const newest = items[items.length - 1]?.id;

  useEffect(() => {
    // An open modal covers everything, except what is shown after it
    if (!newest || !document.querySelector("dialog:modal")) return;
    toaster.current?.hidePopover();
    toaster.current?.showPopover();
  }, [newest]);

  return (
    <div
      popover="manual"
      role="status"
      className={cn(
        "fixed inset-auto right-4 bottom-4 z-50 grid w-[min(330px,calc(100vw-32px))] overflow-visible bg-transparent",
        className,
      )}
      {...props}
      ref={toaster}
    >
      {items.map((item) => (
        <Toast key={item.id} {...item} />
      ))}
    </div>
  );
}

function Toast({ id, title, description, variant, action }: ToastItem) {
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Errors stay, so nobody misses them
    if (paused || variant === "error") return;
    const timer = setTimeout(() => setLeaving(true), 5000);
    return () => clearTimeout(timer);
  }, [paused, variant]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(
      () => update(toasts.filter((item) => item.id !== id)),
      200, // the time it needs to fade out
    );
    return () => clearTimeout(timer);
  }, [id, leaving]);

  return (
    <div
      inert={leaving}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      // The row grows and shrinks, so the other messages move out of the way
      className={cn(
        "grid transition-[grid-template-rows,opacity,scale,translate] ease-out motion-reduce:transition-none starting:translate-y-3 starting:grid-rows-[0fr] starting:opacity-0",
        leaving
          ? "scale-95 grid-rows-[0fr] opacity-0 duration-200"
          : "grid-rows-[1fr] duration-300",
      )}
    >
      <div className="min-h-0 pt-2.5">
        <div className="flex items-start gap-2.5 rounded-[calc(var(--radius)*1.5)] border bg-popover p-3.5 text-sm text-popover-foreground shadow-lg">
          {variant === "success" && (
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          )}
          {variant === "error" && (
            <CircleX className="mt-0.5 size-4 shrink-0 text-destructive" />
          )}
          <div className="min-w-0 flex-1 wrap-anywhere">
            <p className="font-medium">{title}</p>
            {description && (
              <p className="text-muted-foreground">{description}</p>
            )}
          </div>
          {action && (
            <button
              type="button"
              onClick={() => {
                action.onClick();
                setLeaving(true);
              }}
              className="cursor-pointer font-semibold underline-offset-4 transition-opacity hover:underline active:opacity-60 motion-reduce:transition-none"
            >
              {action.label}
            </button>
          )}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLeaving(true)}
            className="-m-1 cursor-pointer rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-90 motion-reduce:transition-none"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
