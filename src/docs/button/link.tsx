import { buttonVariants } from "@/components/ui/button";

export default function ComponentsLink() {
  return (
    <a
      href="/docs/components"
      className={buttonVariants({ variant: "secondary" })}
    >
      All components
    </a>
  );
}
