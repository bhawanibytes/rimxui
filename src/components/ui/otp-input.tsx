"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type OtpInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  value?: string;
  defaultValue?: string;
};

/** One real input lies invisible over the boxes, so pasting and filling in from an SMS work. */
export function OtpInput({
  className,
  maxLength = 6,
  value,
  defaultValue = "",
  onChange,
  ...props
}: OtpInputProps) {
  const [typed, setTyped] = useState(defaultValue);
  const code = value ?? typed;

  return (
    <div className={cn("relative flex w-full max-w-74 gap-2", className)}>
      <input
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern={`[0-9]{${maxLength}}`}
        className="peer absolute inset-0 cursor-text opacity-0 disabled:cursor-not-allowed"
        {...props}
        value={code}
        onChange={(event) => {
          const input = event.currentTarget;
          input.value = input.value.replace(/\D/g, "").slice(0, maxLength);
          setTyped(input.value);
          onChange?.(event);
        }}
        onSelect={(event) => {
          // Keep the cursor at the end, where the next digit goes
          const { selectionStart, selectionEnd } = event.currentTarget;
          if (selectionStart === selectionEnd && selectionEnd !== code.length)
            event.currentTarget.setSelectionRange(code.length, code.length);
        }}
      />
      {Array.from({ length: maxLength }, (_, index) => (
        <span
          key={index}
          aria-hidden
          data-active={index === Math.min(code.length, maxLength - 1)}
          className="pointer-events-none grid h-12 min-w-0 flex-1 place-items-center rounded-lg border border-input bg-background text-lg font-semibold text-foreground transition-[border-color,box-shadow] peer-enabled:peer-hover:border-foreground/30 peer-focus:data-[active=true]:border-ring peer-focus:data-[active=true]:ring-3 peer-focus:data-[active=true]:ring-ring/30 peer-disabled:opacity-50 peer-aria-invalid:border-destructive motion-reduce:transition-none dark:bg-input/30 peer-focus:data-[active=true]:empty:after:h-5 peer-focus:data-[active=true]:empty:after:w-0.5 peer-focus:data-[active=true]:empty:after:animate-pulse peer-focus:data-[active=true]:empty:after:rounded-full peer-focus:data-[active=true]:empty:after:bg-foreground motion-reduce:after:animate-none"
        >
          {code[index] && (
            <span className="transition motion-reduce:transition-none starting:scale-50 starting:opacity-0">
              {code[index]}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
