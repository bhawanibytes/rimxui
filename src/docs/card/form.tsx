import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InviteCard() {
  return (
    <Card className="w-full max-w-72">
      <CardHeader>
        <CardTitle>Invite someone</CardTitle>
        <CardDescription>They get an email with a link.</CardDescription>
      </CardHeader>
      <CardContent>
        <Label>
          Email
          <Input type="email" placeholder="name@example.com" />
        </Label>
      </CardContent>
      <CardFooter>
        <Button className="flex-1">Send invite</Button>
      </CardFooter>
    </Card>
  );
}
