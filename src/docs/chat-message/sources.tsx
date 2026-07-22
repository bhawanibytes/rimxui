import { ChatMessage } from "@/components/ui/chat-message";
import { SourceList, SourceRef } from "@/components/ui/source-list";

const sources = [
  {
    title: "Offer.pdf",
    href: "https://example.com/offer.pdf",
    detail: "page 2",
  },
  { title: "Email from Lena", href: "https://example.com/mail" },
];

export default function AnswerWithSources() {
  return (
    <div className="grid w-full gap-4">
      <ChatMessage from="user">
        What did we agree on with the printer?
      </ChatMessage>
      <ChatMessage
        from="assistant"
        copy="They print 500 posters and deliver on 12 March. Changes after 4 March cost extra."
      >
        <p>
          They print 500 posters and deliver on 12 March.
          <SourceRef number={1} href={sources[0].href} /> Changes after 4 March
          cost extra.
          <SourceRef number={2} href={sources[1].href} />
        </p>
        <SourceList sources={sources} />
      </ChatMessage>
    </div>
  );
}
