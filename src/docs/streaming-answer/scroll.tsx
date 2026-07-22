import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StreamingAnswer } from "@/components/ui/streaming-answer";

const line =
  "The box follows the newest line. Scroll up, and it leaves you there. ";

export default function StayAtTheEnd() {
  const [text, setText] = useState(line.repeat(4));
  const [busy, setBusy] = useState(false);

  function more() {
    setBusy(true);
    let left = 40;
    const timer = setInterval(() => {
      setText((old) => old + "One more sentence. ");
      if (--left > 0) return;
      clearInterval(timer);
      setBusy(false);
    }, 120);
  }

  return (
    <div className="grid w-full gap-4">
      {/* flex-col-reverse makes the browser start and stay at the end */}
      <div
        tabIndex={0}
        role="region"
        aria-label="Chat"
        className="flex h-44 flex-col-reverse overflow-y-auto rounded-lg border p-3"
      >
        <StreamingAnswer text={text} busy={busy} />
      </div>
      <Button variant="outline" size="sm" disabled={busy} onClick={more}>
        Write more
      </Button>
    </div>
  );
}
