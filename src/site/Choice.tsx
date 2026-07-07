import type { ReactNode } from "react";
import { Check, X } from "lucide-react";

/** The right and the wrong way next to each other. */
export function Choice({
  good,
  goodText,
  bad,
  badText,
}: {
  good: ReactNode;
  goodText: string;
  bad: ReactNode;
  badText: string;
}) {
  return (
    <div className="mt-3.5 grid gap-3.5 md:grid-cols-2">
      <Side
        color="border-good"
        text={goodText}
        icon={<Check aria-label="Right:" className="text-good" />}
      >
        {good}
      </Side>
      <Side
        color="border-destructive"
        text={badText}
        icon={<X aria-label="Wrong:" className="text-destructive" />}
      >
        {bad}
      </Side>
    </div>
  );
}

function Side({
  color,
  icon,
  text,
  children,
}: {
  color: string;
  icon: ReactNode;
  text: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div
        inert
        className={`preview flex min-h-32 flex-wrap items-center justify-center gap-2 rounded-t-[14px] rounded-b border-b-2 bg-sunk p-5 ${color}`}
      >
        {children}
      </div>
      <p className="mt-2 flex gap-2 text-[15px] [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0">
        {icon}
        {text}
      </p>
    </div>
  );
}
