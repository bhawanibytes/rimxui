import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function CommentForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid w-full max-w-72 gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSent(true); // your request
      }}
    >
      <Textarea
        required
        aria-label="Comment"
        placeholder="Write a comment"
        onChange={() => setSent(false)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey))
            event.currentTarget.form?.requestSubmit();
        }}
      />
      <Button>Send</Button>
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? "Comment sent" : "Ctrl + Enter also sends it"}
      </p>
    </form>
  );
}
