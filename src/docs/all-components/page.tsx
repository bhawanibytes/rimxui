import type { ReactNode } from "react";
import { Check, CircleCheck, Contrast } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatMessage } from "@/components/ui/chat-message";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";
import { CliTabs } from "@/components/ui/cli-tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OtpInput } from "@/components/ui/otp-input";
import { Pagination } from "@/components/ui/pagination";
import { PromptBox } from "@/components/ui/prompt-box";
import { RadioButton } from "@/components/ui/radio-button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { SourceList } from "@/components/ui/source-list";
import { StreamingAnswer } from "@/components/ui/streaming-answer";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ROUTES } from "@/routes/routes";
import { pageGroups } from "@/site/pages";

const groups = pageGroups.slice(1);
const count = groups.flatMap((group) => group.pages).length;

export default function AllComponentsPage() {
  return (
    <>
      <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.045em]">
        All components
      </h1>
      <p className="mt-2 max-w-[38em] text-lg text-muted-foreground">
        {count} components. Each one is a single file you can read in a few
        minutes.
      </p>
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="mt-11 text-xl font-semibold tracking-tight">
            {group.title}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3.5 xl:grid-cols-4">
            {group.pages.map((page) => (
              <div
                key={page.path}
                className="relative grid grid-rows-[132px_auto] overflow-hidden rounded-[18px] bg-sunk transition-colors hover:bg-muted md:grid-rows-[164px_auto]"
              >
                <div
                  inert
                  className="preview grid place-items-center overflow-hidden p-3 max-md:*:[zoom:0.72] md:p-4.5"
                >
                  {pictures[page.path]}
                </div>
                <Link
                  to={page.path}
                  className="px-4 pb-4 font-semibold after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-foreground"
                >
                  {page.title}
                </Link>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

const pictures: Record<string, ReactNode> = {
  [ROUTES.promptBoxDocs]: (
    <PromptBox placeholder="Ask anything" onSend={() => {}} />
  ),
  [ROUTES.chatMessageDocs]: (
    <div className="grid w-full gap-2">
      <ChatMessage from="user">When is it due?</ChatMessage>
      <ChatMessage from="assistant">On 12 March.</ChatMessage>
    </div>
  ),
  [ROUTES.streamingAnswerDocs]: (
    <StreamingAnswer busy text="They print 500 posters and deliver " />
  ),
  [ROUTES.sourceListDocs]: (
    <SourceList
      className="w-full"
      sources={[
        { title: "Offer.pdf", detail: "page 2", href: "" },
        { title: "Email", detail: "28 Feb", href: "" },
      ]}
    />
  ),
  [ROUTES.buttonsDocs]: <Button>Send invite</Button>,
  [ROUTES.inputDocs]: <Input placeholder="you@example.com" />,
  [ROUTES.textareaDocs]: <Textarea placeholder="Your message" />,
  [ROUTES.labelDocs]: (
    <Label className="w-full">
      Email
      <Input />
    </Label>
  ),
  [ROUTES.checkboxDocs]: (
    <Label className="flex items-center gap-2">
      <Checkbox defaultChecked />
      Send me news
    </Label>
  ),
  [ROUTES.radioButtonDocs]: (
    <div className="grid gap-2.5">
      <Label className="flex items-center gap-2">
        <RadioButton name="picture" defaultChecked />
        Can edit
      </Label>
      <Label className="flex items-center gap-2">
        <RadioButton name="picture" />
        Can view
      </Label>
    </div>
  ),
  [ROUTES.switchDocs]: <Switch defaultChecked />,
  [ROUTES.selectDocs]: (
    <Select>
      <option>Can edit</option>
    </Select>
  ),
  [ROUTES.otpDocs]: <OtpInput maxLength={4} defaultValue="27" />,
  [ROUTES.cardsDocs]: (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Posters</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button size="sm">Open</Button>
      </CardFooter>
    </Card>
  ),
  [ROUTES.accordionDocs]: (
    <Accordion>
      <AccordionItem open>
        <AccordionTrigger>Can I cancel?</AccordionTrigger>
        <AccordionContent>Yes, at any time.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  [ROUTES.chipsDocs]: (
    <div className="flex gap-1.5">
      <Chip variant="primary">New</Chip>
      <Chip>Draft</Chip>
    </div>
  ),
  [ROUTES.skeletonDocs]: (
    <div className="grid w-full gap-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  ),
  [ROUTES.BreadcrumbsPage]: (
    <Breadcrumbs>
      <a href="">Files</a>
      <span aria-current="page">Posters</span>
    </Breadcrumbs>
  ),
  [ROUTES.PaginationPage]: (
    <Pagination page={2} pages={3} onPageChange={() => {}} />
  ),
  [ROUTES.cliDocs]: (
    <CliTabs commands={{ npm: "npm install", pnpm: "pnpm install" }} />
  ),
  [ROUTES.modalsDocs]: (
    <Card>
      <CardHeader>
        <CardTitle>Delete it?</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button size="sm" variant="outline">
          Keep
        </Button>
        <Button size="sm" variant="destructive">
          Delete
        </Button>
      </CardFooter>
    </Card>
  ),
  [ROUTES.toastsDocs]: (
    <div className="flex items-center gap-2.5 rounded-[calc(var(--radius)*1.5)] border bg-popover p-3.5 text-sm font-medium shadow-lg">
      <CircleCheck className="size-4 text-primary" />
      Invoice sent
    </div>
  ),
  [ROUTES.morphedDocs]: (
    <Button>
      <Check />
      Done
    </Button>
  ),
  [ROUTES.darkModeDocs]: (
    <Button size="icon" variant="outline">
      <Contrast />
    </Button>
  ),
};
