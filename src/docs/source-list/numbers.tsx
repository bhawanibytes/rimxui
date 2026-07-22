import { SourceList, SourceRef } from "@/components/ui/source-list";

// What the AI wrote, with the numbers of your passages
const answer =
  "They deliver on 12 March [1]. Changes after 4 March cost extra [2].";

const sources = [
  { title: "Offer.pdf", href: "https://example.com/offer.pdf" },
  { title: "Email from Lena", href: "https://example.com/mail" },
];

export default function NumbersFromText() {
  return (
    <div className="grid w-full gap-3 text-sm leading-relaxed">
      <p>
        {answer.split(/\s*\[(\d+)\]/).map((part, index) => {
          if (index % 2 === 0) return part; // the text between the numbers
          const source = sources[Number(part) - 1];
          // An AI can invent a number. Show it only when the source exists
          return (
            source && (
              <SourceRef key={index} number={Number(part)} href={source.href} />
            )
          );
        })}
      </p>
      <SourceList sources={sources} />
    </div>
  );
}
