import { CliTabs } from "../CliTabs/CliTab.tsx";
import { Label } from "../Label/Label.tsx";
import PreviewWrapper from "../PreviewWrapper.tsx";

const LabelPage = () => {
  return (
    <>
      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
          }}
        />
      </section>
      <PreviewWrapper
        label="Labels"
        variant="centered"
        preview={
          <div className=" px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
            <div className="max-w-2xl flex flex-col gap-3 mx-auto">
              <div>
                <Label>Email</Label>
              </div>

              <div>
                <Label required>Password</Label>
              </div>

              <div>
                <Label variant="destructive" className="mb-2">
                  Error Label
                </Label>
              </div>

              <div>
                <Label size="lg">Large Label</Label>
              </div>
            </div>
          </div>
        }
        code={`
import { Label } from "@/components/label.tsx"
function label () {
return (
<div className=" px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
  <div className="max-w-2xl flex flex-col gap-3 mx-auto">
    <div>
      <Label>Email</Label>
    </div>

    <div>
      <Label required>Password</Label>
    </div>

    <div>
      <Label variant="destructive" className="mb-2">
        Error Label
      </Label>
    </div>

    <div>
      <Label size="lg">Large Label</Label>
    </div>
  </div>
</div>
    )
} 

`}
      />
      {/* <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
        <div className="max-w-2xl flex flex-col gap-3 mx-auto">
          <div>
            <Label>Email</Label>
          </div>

          <div>
            <Label required>Password</Label>
          </div>

          <div>
            <Label variant="destructive" className="mb-2">
              Error Label
            </Label>
          </div>

          <div>
            <Label size="lg">Large Label</Label>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default LabelPage;
