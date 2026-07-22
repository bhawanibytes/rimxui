import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StreamingAnswer } from "@/components/ui/streaming-answer";

export default function AnswerFromServer() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState(0);

  async function ask() {
    setText("");
    setBusy(true);
    setRound(round + 1);
    const response = await fakeFetch(); // your fetch("/api/answer")
    const reader = response
      .body!.pipeThrough(new TextDecoderStream())
      .getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setText((old) => old + value);
    }
    setBusy(false);
  }

  return (
    <div className="grid w-full gap-4">
      <StreamingAnswer key={round} text={text} busy={busy} />
      <Button variant="outline" size="sm" disabled={busy} onClick={ask}>
        Ask
      </Button>
    </div>
  );
}

/** Answers in uneven pieces, like a real server. */
async function fakeFetch() {
  const pieces = [
    "The printer delivers ",
    "on 12 March. ",
    "Changes are free until 4 March, and after that each one costs ",
    "extra.",
  ];
  return new Response(
    new ReadableStream({
      async pull(stream) {
        await new Promise((next) => setTimeout(next, 500));
        const piece = pieces.shift();
        if (piece) stream.enqueue(new TextEncoder().encode(piece));
        else stream.close();
      },
    }),
  );
}
