import { Link } from "lucide-react";
import { MorphedButton } from "@/components/ui/morphed-button";

export default function CopyLink() {
  return (
    <MorphedButton
      variant="outline"
      done="Copied"
      action={() => navigator.clipboard.writeText(location.href)}
    >
      <Link />
      Copy link
    </MorphedButton>
  );
}
