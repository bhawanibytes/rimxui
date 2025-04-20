import Navbarone from "../Navbar/Navbarone";
import NavbarCenteredLogo from "../Navbar/NavbarCenteredLogo";
import NavbarGradient from "../Navbar/NavbarGradient";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const responsiveNavbarCode = `
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md w-full rounded-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-2xl font-bold text-blue-600">Rimxui</div>
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#services" className="hover:text-blue-500">Services</a>
            <a href="#pricing" className="hover:text-blue-500">Pricing</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </div>
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 py-4 space-y-2 flex flex-col text-gray-700 font-medium">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#services" className="hover:text-blue-500">Services</a>
            <a href="#pricing" className="hover:text-blue-500">Pricing</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbarone;
`.trim();

const centeredLogoCode = `
const NavbarCenteredLogo = () => {
  return (
    <nav className="bg-white shadow-md w-full rounded-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-2xl font-bold text-blue-600 mx-auto">Rimxui</div>
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium absolute right-4">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#services" className="hover:text-blue-500">Services</a>
            <a href="#pricing" className="hover:text-blue-500">Pricing</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarCenteredLogo;
`.trim();

const gradientNavbarCode = `
const NavbarGradient = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white w-full rounded-xl shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-2xl font-bold">Rimxui</div>
          <div className="hidden md:flex space-x-8 font-medium">
            <a href="#home" className="hover:text-gray-200">Home</a>
            <a href="#about" className="hover:text-gray-200">About</a>
            <a href="#services" className="hover:text-gray-200">Services</a>
            <a href="#pricing" className="hover:text-gray-200">Pricing</a>
            <a href="#contact" className="hover:text-gray-200">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarGradient;
`.trim();

function NavbarPage() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Navbar"
        description="The Navbar component provides a flexible and responsive navigation bar for your application. It supports various layouts, styles, and customization options to create a professional and user-friendly navigation experience."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/navbar.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/navbar.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/navbar.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/navbar.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-10">
      <PreviewWrapper
        variant="centered"
        label="Responsive Navbar"
        preview={<Navbarone />}
        code={responsiveNavbarCode}
      />
      <PreviewWrapper
        variant="centered"
        label="Centered Logo Navbar"
        preview={<NavbarCenteredLogo />}
        code={centeredLogoCode}
      />
      <PreviewWrapper
        variant="centered"
        label="Gradient Navbar"
        preview={<NavbarGradient />}
        code={gradientNavbarCode}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Responsive Design",
        description: "Always implement mobile-friendly navigation with a hamburger menu for smaller screens.",
      },
      {
        title: "Clear Navigation",
        description: "Use descriptive labels for navigation items and maintain a logical hierarchy.",
      },
      {
        title: "Consistent Styling",
        description: "Maintain consistent spacing, colors, and typography across all navigation elements.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overcrowding",
        description: "Avoid adding too many navigation items that could overwhelm users.",
      },
      {
        title: "Inconsistent Behavior",
        description: "Don't mix different navigation patterns or behaviors within the same navbar.",
      },
      {
        title: "Poor Mobile Experience",
        description: "Avoid using desktop-only navigation patterns that don't work well on mobile devices.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Navbar Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const navbarProps = [
      {
        name: "variant",
        type: '"default" | "centered" | "gradient"',
        defaultValue: '"default"',
        description: "The visual style variant of the navbar.",
      },
      {
        name: "logo",
        type: "ReactNode",
        defaultValue: "undefined",
        description: "The logo or brand element to display in the navbar.",
      },
      {
        name: "menuItems",
        type: "Array<{ label: string; href: string }>",
        defaultValue: "[]",
        description: "Array of navigation items to display in the navbar.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the navbar.",
      },
      {
        name: "mobileMenuClassName",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the mobile menu.",
      },
      {
        name: "onMobileMenuToggle",
        type: "(isOpen: boolean) => void",
        defaultValue: "undefined",
        description: "Callback function when the mobile menu state changes.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Navbar Props",
            props: navbarProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-3xl mx-auto space-y-16">
        {renderIntroduction()}
        {renderExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
}

export default NavbarPage;
