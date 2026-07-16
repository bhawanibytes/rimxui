import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdvancedOptions() {
  return (
    <form className="grid w-full max-w-64 gap-2">
      <Label>
        Project name
        <Input name="name" />
      </Label>
      <Accordion>
        <AccordionItem>
          <AccordionTrigger>More options</AccordionTrigger>
          <AccordionContent className="p-1 pb-3.5">
            <Label className="text-foreground">
              Folder
              <Input name="folder" defaultValue="/projects" />
            </Label>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </form>
  );
}
