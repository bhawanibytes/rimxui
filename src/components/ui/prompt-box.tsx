"use client";

import { useRef } from "react";
import { ArrowUp, Paperclip, Square } from "lucide-react";
import { cn } from "@/lib/utils";

type PromptBoxProps = React.ComponentProps<"textarea"> & {
  /** Gets the text. Empty text is never sent. */
  onSend: (text: string) => void;
  /** An answer is arriving. Send becomes Stop. */
  busy?: boolean;
  onStop?: () => void;
  /** Shows a paper clip, and gets the chosen files. */
  onAttach?: (files: File[]) => void;
};

export function PromptBox({
  onSend,
  busy = false,
  onStop,
  onAttach,
  onKeyDown,
  disabled,
  className,
  ...props
}: PromptBoxProps) {
  const files = useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return onStop?.();
    const form = event.currentTarget;
    const text = form.querySelector("textarea")!.value.trim();
    if (!text) return;
    onSend(text);
    form.reset();
  }

  function sendWithEnter(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    onKeyDown?.(event);
    // 229: Enter also confirms a word in Japanese or Chinese. That must not send
    if (event.key !== "Enter" || event.shiftKey || event.keyCode === 229)
      return;
    event.preventDefault();
    if (!busy) event.currentTarget.form!.requestSubmit();
  }

  return (
    <form
      onSubmit={submit}
      className={cn(
        "group w-full rounded-[calc(var(--radius)*1.4)] border border-input bg-background p-2.5 transition-[border-color,box-shadow] not-has-[textarea:disabled]:hover:border-foreground/30 has-[textarea:disabled]:opacity-50 has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/30 motion-reduce:transition-none dark:bg-input/30",
        className,
      )}
    >
      <textarea
        rows={1}
        enterKeyHint="send"
        aria-label={props.placeholder}
        disabled={disabled}
        onKeyDown={sendWithEnter}
        className="field-sizing-content max-h-40 w-full resize-none bg-transparent px-1 pt-0.5 pb-2 text-base text-foreground outline-hidden placeholder:text-muted-foreground md:text-sm"
        {...props}
      />
      <div className="flex items-center justify-between">
        {onAttach && (
          <>
            <button
              type="button"
              aria-label="Attach files"
              disabled={disabled}
              onClick={() => files.current?.click()}
              className="grid size-8 cursor-pointer place-items-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-90 disabled:pointer-events-none motion-reduce:transition-none"
            >
              <Paperclip className="size-4" />
            </button>
            <input
              ref={files}
              type="file"
              multiple
              hidden
              onChange={(event) => {
                onAttach([...event.target.files!]);
                event.target.value = ""; // so the same file can be chosen again
              }}
            />
          </>
        )}
        <button
          aria-label={busy ? "Stop" : "Send"}
          disabled={disabled}
          className={cn(
            "ml-auto grid size-8 cursor-pointer place-items-center rounded-lg bg-primary text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-90 disabled:pointer-events-none motion-reduce:transition-none",
            !busy && "group-has-[textarea:placeholder-shown]:opacity-45",
          )}
        >
          {busy ? (
            <Square className="size-3 fill-current transition motion-reduce:transition-none starting:scale-50 starting:opacity-0" />
          ) : (
            <ArrowUp className="size-4" />
          )}
        </button>
      </div>
    </form>
  );
}
