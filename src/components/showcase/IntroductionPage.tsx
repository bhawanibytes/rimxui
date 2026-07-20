import {
  Code,
  Layers,
  Moon,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ROUTES } from "../../routes/routes";
import { PreviewPageContainer } from "./common";

const features = [
  {
    icon: <Palette size={24} />,
    title: "Modern Design",
    description: "Built with React, TypeScript, and Tailwind CSS",
  },
  {
    icon: <Layers size={24} />,
    title: "Component Library",
    description: "Comprehensive set of customizable components",
  },
  {
    icon: <Moon size={24} />,
    title: "Dark Mode",
    description: "Seamless dark mode integration out of the box",
  },
  {
    icon: <Code size={24} />,
    title: "Developer Friendly",
    description: "Type-safe with excellent documentation",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Accessible",
    description: "Built with accessibility in mind",
  },
  {
    icon: <Smartphone size={24} />,
    title: "Responsive",
    description: "Works on all screen sizes",
  },
];

const IntroductionPage = () => {
  return (
    <PreviewPageContainer>
      {/* Introduction */}
      <section className="mb-12">
        <h1 className="mb-6 text-3xl font-bold">
          Welcome to{" "}
          <span className="bg-linear-to-b from-zinc-900 to-zinc-500 dark:from-zinc-200 dark:to-zinc-900 bg-clip-text text-transparent font-bold">
            R<span className="text-red-500 drop-shadow-md">i</span>MX UI
          </span>{" "}
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          RiMX UI is a modern React component library built with TypeScript and
          Tailwind CSS. It provides a comprehensive set of accessible,
          customizable components to help you build stunning web applications
          quickly and efficiently.
        </p>
        <div className="flex gap-4">
          <Link to={ROUTES.docs}>
            <Button>Documentation</Button>
          </Link>
          <Link to="https://github.com/bhawanibytes/rimxui">
            <Button variant="outline">GitHub</Button>
          </Link>
        </div>
      </section>

      {/* Key Features */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold">Key Features</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="h-full">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section>
        <h2 className="mb-6 text-2xl font-semibold">Ready to Get Started?</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Link to={ROUTES.componentsOverview}>
            <Card className="h-full hover:border-primary transition-colors hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/12 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">
                    Browse Components
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  Explore our comprehensive collection of UI components and
                  their usage.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </PreviewPageContainer>
  );
};

export default IntroductionPage;
