import { useRef, useState, type ReactNode } from "react";
import { CircleCheck, Download } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChatMessage } from "@/components/ui/chat-message";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MorphedButton } from "@/components/ui/morphed-button";
import { OtpInput } from "@/components/ui/otp-input";
import { Pagination } from "@/components/ui/pagination";
import { PromptBox } from "@/components/ui/prompt-box";
import { RadioButton } from "@/components/ui/radio-button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { SourceList, SourceRef } from "@/components/ui/source-list";
import { StreamingAnswer } from "@/components/ui/streaming-answer";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast, Toaster } from "@/components/ui/toast";
import TypeFilter from "@/docs/chip/filter";
import DeleteProject from "@/docs/modal/delete";

/** Small app screens that work. Between phone and desktop, the outer two columns are left out. */
export function Wall() {
  return (
    <>
      <div className="preview grid items-start justify-center gap-4 overflow-clip px-4 pt-2 pb-6 text-sm md:grid-cols-[repeat(3,320px)] md:px-0 md:mask-x-from-87% xl:grid-cols-[repeat(5,320px)]">
        <Column className="order-2 md:hidden xl:order-none xl:mt-18 xl:grid xl:delay-150">
          <Notifications />
          <FileTypes />
          <Loading />
        </Column>
        <Column className="order-3 delay-75 md:order-none md:mt-7.5">
          <CreateAccount />
          <Saved />
          <Actions />
        </Column>
        <Column className="order-1 md:order-none">
          <Chat />
          <Files />
        </Column>
        <Column className="order-4 delay-75 md:order-none md:mt-7.5">
          <Plans />
          <CheckInbox />
        </Column>
        <Column className="order-5 md:hidden xl:order-none xl:mt-18 xl:grid xl:delay-150">
          <Invite />
          <Questions />
        </Column>
      </div>
      {/* Outside, because the wall fades out at its sides */}
      <div className="preview">
        <Toaster />
      </div>
    </>
  );
}

function Column({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid min-w-0 gap-4 transition duration-900 ease-out motion-reduce:transition-none starting:translate-y-11 starting:opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}

function Notifications() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what reaches you.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {["Mentions", "New files", "Weekly summary"].map((name, index) => (
          <Label key={name} className="flex items-center justify-between">
            {name}
            <Switch defaultChecked={index < 2} />
          </Label>
        ))}
      </CardContent>
    </Card>
  );
}

function FileTypes() {
  return (
    <Card>
      <CardContent>
        <TypeFilter />
      </CardContent>
    </Card>
  );
}

function Loading() {
  return (
    <Card>
      <CardContent aria-label="Loading" role="img" className="grid gap-4">
        {["w-3/4", "w-1/2"].map((width) => (
          <div key={width} className="flex items-center gap-3">
            <Skeleton className="size-9.5 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className={width} />
              <Skeleton className="w-2/5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CreateAccount() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>Free for up to 3 projects.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          autoComplete="off"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            toast("This is only a sample", {
              description: "Nothing was sent or saved.",
            });
          }}
        >
          <Label>
            Email
            <Input type="email" placeholder="you@example.com" />
          </Label>
          <Label>
            Project name
            <Input placeholder="Night market" />
          </Label>
          <Label className="flex items-center gap-2.5">
            <Checkbox defaultChecked />
            Send me news
          </Label>
          <Button>Create account</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Saved() {
  return (
    <Card>
      <CardContent className="flex items-start gap-3">
        <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="flex-1">
          <p className="font-medium">Invoice sent</p>
          <p className="text-muted-foreground">To studio@example.com</p>
        </div>
        <button
          type="button"
          onClick={() => toast("Sending cancelled")}
          className="font-semibold underline-offset-4 hover:underline"
        >
          Undo
        </button>
      </CardContent>
    </Card>
  );
}

function Actions() {
  return (
    <Card>
      <CardContent className="flex flex-wrap gap-2">
        <DeleteProject />
        <MorphedButton
          variant="secondary"
          action={() => new Promise((done) => setTimeout(done, 1300))}
        >
          <Download />
          Download
        </MorphedButton>
      </CardContent>
    </Card>
  );
}

const sources = [
  {
    title: "Offer.pdf",
    detail: "page 2",
    href: "https://example.com/offer.pdf",
  },
  {
    title: "Email from Lena",
    detail: "28 Feb",
    href: "https://example.com/mail",
  },
];
const sample =
  "This is a sample answer, no real AI. It shows how the text arrives word by word. You can stop it with the same button.";

function Chat() {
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
    <Card className="py-4">
      <CardContent className="grid gap-4 px-4">
        <div className="grid min-h-59 content-start gap-3.5">
          <ChatMessage from="user">
            {question || "What did we agree on with the printer?"}
          </ChatMessage>
          <ChatMessage from="assistant">
            {question ? (
              <StreamingAnswer key={question} text={answer} busy={busy} />
            ) : (
              <>
                <p>
                  They print 500 posters for €340 and deliver on 12 March.
                  <SourceRef number={1} href={sources[0].href} /> Changes after
                  4 March cost extra.
                  <SourceRef number={2} href={sources[1].href} />
                </p>
                <SourceList sources={sources} />
              </>
            )}
          </ChatMessage>
        </div>
        <PromptBox
          placeholder="Ask about your files"
          busy={busy}
          onSend={send}
          onStop={stop}
        />
      </CardContent>
    </Card>
  );
}

function Files() {
  const [page, setPage] = useState(2);

  return (
    <Card>
      <CardContent className="grid justify-items-start gap-4">
        <Breadcrumbs>
          <span>Files</span>
          <span>Clients</span>
          <span aria-current="page">Posters</span>
        </Breadcrumbs>
        <Pagination page={page} pages={5} onPageChange={setPage} />
      </CardContent>
    </Card>
  );
}

function Plans() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pick a plan</CardTitle>
        <CardDescription>You can switch any time.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2.5">
        {[
          ["Solo", "For your own work", "€0"],
          ["Team", "Shared projects and roles", "€12"],
          ["Studio", "Clients and invoices", "€29"],
        ].map(([name, text, price]) => (
          <Label
            key={name}
            className="flex cursor-pointer gap-3 rounded-lg border p-3 has-checked:border-primary has-checked:bg-accent"
          >
            <RadioButton name="wall-plan" defaultChecked={name === "Team"} />
            <span className="flex-1">
              {name}
              <span className="block font-normal text-muted-foreground">
                {text}
              </span>
            </span>
            {price}
          </Label>
        ))}
        <Button className="mt-1.5" onClick={() => toast("Plan changed")}>
          Continue
        </Button>
      </CardContent>
    </Card>
  );
}

function CheckInbox() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Check your inbox</CardTitle>
        <CardDescription>Enter the code we sent you.</CardDescription>
      </CardHeader>
      <CardContent>
        <OtpInput aria-label="Code" defaultValue="419" />
      </CardContent>
    </Card>
  );
}

function Invite() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite people</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Label>
          Email
          <Input type="email" placeholder="name@example.com" />
        </Label>
        <Label>
          Role
          <Select defaultValue="edit">
            <option value="view">Can view</option>
            <option value="edit">Can edit</option>
            <option value="owner">Owner</option>
          </Select>
        </Label>
        <Label>
          Message
          <Textarea defaultValue="Have a look at the new posters." />
        </Label>
        <Button onClick={() => toast("Invite sent")}>Send invite</Button>
      </CardContent>
    </Card>
  );
}

function Questions() {
  return (
    <Card className="py-2">
      <CardContent>
        <Accordion>
          <AccordionItem name="wall-questions" open>
            <AccordionTrigger>Who can see my files?</AccordionTrigger>
            <AccordionContent>Only people you invite.</AccordionContent>
          </AccordionItem>
          <AccordionItem name="wall-questions">
            <AccordionTrigger>Can I export them?</AccordionTrigger>
            <AccordionContent>Yes, all at once as a zip.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
