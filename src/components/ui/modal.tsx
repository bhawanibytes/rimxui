"use client";

import { createContext, useContext, useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

const TitleId = createContext("");

type ModalProps = Omit<React.ComponentProps<"dialog">, "ref"> & {
  open: boolean;
  /** Runs when someone presses Escape or clicks outside. Set `open` to false here. */
  onClose: () => void;
};

export function Modal({ open, className, children, ...props }: ModalProps) {
  const modal = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (open) modal.current?.showModal();
    else modal.current?.close();
  }, [open]);

  return (
    <dialog
      aria-labelledby={titleId}
      onMouseDown={(event) => {
        // Only the area outside belongs to the dialog itself, the rest to the div
        if (event.target !== modal.current) return;
        event.preventDefault(); // so the focus can go back to the button
        modal.current.close();
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-md overscroll-contain rounded-[calc(var(--radius)*1.5+2px)] border bg-popover text-popover-foreground shadow-xl outline-hidden backdrop:bg-black/50 backdrop:backdrop-blur-[3px]",
        // Appears softly. The browser keeps it visible until it has faded out
        "translate-y-2 scale-96 opacity-0 transition-[opacity,translate,scale,display,overlay] transition-discrete duration-200 ease-out open:translate-y-0 open:scale-100 open:opacity-100 motion-reduce:transition-none starting:open:translate-y-2 starting:open:scale-96 starting:open:opacity-0",
        "backdrop:opacity-0 backdrop:transition-opacity backdrop:duration-200 open:backdrop:opacity-100 motion-reduce:backdrop:transition-none starting:open:backdrop:opacity-0",
        className,
      )}
      {...props}
      ref={modal}
    >
      <TitleId value={titleId}>
        <div className="grid gap-4 p-5 text-sm">{children}</div>
      </TitleId>
    </dialog>
  );
}

export function ModalTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      id={useContext(TitleId)}
      className={cn("text-lg leading-tight font-semibold", className)}
      {...props}
    />
  );
}

export function ModalDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p className={cn("-mt-2 text-muted-foreground", className)} {...props} />
  );
}

export function ModalFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex justify-end gap-2", className)} {...props} />;
}
