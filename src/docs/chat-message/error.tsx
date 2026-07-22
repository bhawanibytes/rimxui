import { useState } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "@/components/ui/chat-message";

export default function FailedAnswer() {
  const [failed, setFailed] = useState(true);

  return (
    <div className="grid w-full gap-4">
      <ChatMessage from="user">When is it due?</ChatMessage>
      <ChatMessage from="assistant">
        {failed ? (
          <>
            <p role="alert">The answer didn't arrive. Your question is safe.</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setFailed(false)}
            >
              <RotateCw />
              Try again
            </Button>
          </>
        ) : (
          <p>On 12 March.</p>
        )}
      </ChatMessage>
    </div>
  );
}
