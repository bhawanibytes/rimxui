import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LinkCard() {
  return (
    <Card className="relative w-full max-w-64 transition-colors focus-within:border-ring hover:bg-muted">
      <CardHeader>
        <CardTitle>
          <a
            href="/docs/button"
            className="outline-hidden after:absolute after:inset-0"
          >
            Button
          </a>
        </CardTitle>
        <CardDescription>Starts an action.</CardDescription>
      </CardHeader>
    </Card>
  );
}
