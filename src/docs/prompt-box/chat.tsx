import { useRef, useState } from "react";
import { ChatMessage } from "@/components/ui/chat-message";
import { PromptBox } from "@/components/ui/prompt-box";
import { StreamingAnswer } from "@/components/ui/streaming-answer";

const sample =
  "This is a sample answer, no real AI. It shows how the text arrives word by word. You can stop it with the same button.";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);

  function stop() {
    clearInterval(timer.current);
    setBusy(false);
  }

  function send(text: string) {
    setQuestion(text);
    setAnswer("");
    setBusy(true);
    const words = sample.split(" ");
    timer.current = window.setInterval(() => {
      const word = words.shift();
      if (word) setAnswer((old) => old + word + " ");
      else stop();
    }, 80);
  }

  return (
    <div className="grid w-full gap-4">
      {question && (
        <>
          <ChatMessage from="user">{question}</ChatMessage>
          <ChatMessage from="assistant">
            <StreamingAnswer key={question} text={answer} busy={busy} />
          </ChatMessage>
        </>
      )}
      <PromptBox
        placeholder="Ask about your files"
        busy={busy}
        onSend={send}
        onStop={stop}
      />
    </div>
  );
}
