import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SourceList } from "@/components/ui/source-list";

const sources = [
  { title: "Offer.pdf", detail: "page 2" },
  { title: "Offer.pdf", detail: "page 4" },
  { title: "Email from Lena", detail: "28 Feb" },
  { title: "Poster sizes and paper for the summer festival", detail: "page 1" },
].map((source) => ({ ...source, href: "https://example.com" }));

export default function ManySources() {
  return (
    <Accordion className="w-full">
      <AccordionItem>
        <AccordionTrigger>{sources.length} sources</AccordionTrigger>
        <AccordionContent>
          <SourceList sources={sources} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
