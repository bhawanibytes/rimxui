import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  { question: "Who can see my files?", answer: "Only you, until you share." },
  { question: "Can I export them?", answer: "Yes, as a ZIP file." },
  { question: "How do I cancel?", answer: "In the settings, at any time." },
];

export default function Faq() {
  return (
    <Accordion className="max-w-64">
      {questions.map(({ question, answer }) => (
        <AccordionItem key={question} name="faq">
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
