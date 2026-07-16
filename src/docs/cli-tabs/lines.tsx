import { CliTabs } from "@/components/ui/cli-tabs";

export default function StartProject() {
  return (
    <CliTabs
      commands={{
        npm: "npm create vite@latest my-app\ncd my-app\nnpm install",
        pnpm: "pnpm create vite my-app\ncd my-app\npnpm install",
      }}
    />
  );
}
