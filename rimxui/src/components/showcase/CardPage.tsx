import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "../Cards/Card";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export const CardPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Card"
        description="A versatile card component for displaying content in a contained format with various styles and customizations. Cards are perfect for organizing and presenting information in a clean, structured way."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/card.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/card.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/card.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/card.json",
          }}
        />
      </section>
    </div>
  );

  const renderBasicExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Basic Examples
        </Typography>
        <Typography>
          Cards can be used in various ways to display different types of
          content. Here are some common examples:
        </Typography>
      </div>

      <PreviewWrapper
        label="Basic Card"
        variant="centered"
        preview={
          <Card>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
            <CardContent>
              This is the main content of the card. You can put any content
              here.
            </CardContent>
            <CardFooter>Card Footer</CardFooter>
          </Card>
        }
        code={`<Card>
  <CardTitle>Card Title</CardTitle>
  <CardDescription>Card Description</CardDescription>
  <CardContent>
    This is the main content of the card. You can put any content here.
  </CardContent>
  <CardFooter>Card Footer</CardFooter>
</Card>`}
      />

      <PreviewWrapper
        label="Card with Form"
        variant="centered"
        preview={
          <Card>
            <CardTitle>Login</CardTitle>
            <CardDescription>Enter your credentials to login</CardDescription>
            <CardContent className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <button className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors">
                Login
              </button>
            </CardContent>
            <CardFooter className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <a href="#" className="text-blue-500 hover:underline">
                Sign up
              </a>
            </CardFooter>
          </Card>
        }
        code={`<Card>
  <CardTitle>Login</CardTitle>
  <CardDescription>Enter your credentials to login</CardDescription>
  <CardContent className="flex flex-col gap-4">
    <div>
      <label className="block text-sm font-medium mb-1">Email</label>
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full p-2 border rounded-md"
      />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Password</label>
      <input
        type="password"
        placeholder="Enter your password"
        className="w-full p-2 border rounded-md"
      />
    </div>
    <button className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors">
      Login
    </button>
  </CardContent>
  <CardFooter className="text-center text-sm text-gray-500">
    Don't have an account? <a href="#" className="text-blue-500 hover:underline">Sign up</a>
  </CardFooter>
</Card>`}
      />

      <PreviewWrapper
        label="Card with Image"
        variant="centered"
        preview={
          <Card>
            <img
              src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538"
              alt="Card image"
              className="w-full h-48 object-cover rounded-t-xl"
            />
            <CardContent className="pt-4">
              <h3 className="text-xl font-semibold mb-2">
                Beautiful Landscape
              </h3>
              <p className="text-gray-600">
                This is a beautiful landscape image displayed in a card with a
                title and description.
              </p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Posted by John Doe</span>
              <button className="text-blue-500 hover:text-blue-600">
                Read more
              </button>
            </CardFooter>
          </Card>
        }
        code={`<Card>
  <img
    src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538"
    alt="Card image"
    className="w-full h-48 object-cover rounded-t-xl"
  />
  <CardContent className="pt-4">
    <h3 className="text-xl font-semibold mb-2">Beautiful Landscape</h3>
    <p className="text-gray-600">
      This is a beautiful landscape image displayed in a card with a title and description.
    </p>
  </CardContent>
  <CardFooter className="flex justify-between items-center">
    <span className="text-sm text-gray-500">Posted by John Doe</span>
    <button className="text-blue-500 hover:text-blue-600">Read more</button>
  </CardFooter>
</Card>`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Consistent Structure",
        description:
          "Maintain a consistent structure in your cards (title → description → content → footer) for better user experience.",
      },
      {
        title: "Clear Hierarchy",
        description:
          "Use appropriate typography and spacing to establish clear visual hierarchy within cards.",
      },
      {
        title: "Responsive Design",
        description:
          "Ensure cards are responsive and adapt well to different screen sizes.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overcrowding",
        description:
          "Avoid putting too much content in a single card. Break complex information into multiple cards if needed.",
      },
      {
        title: "Inconsistent Styling",
        description:
          "Don't mix different card styles within the same section or page.",
      },
      {
        title: "Poor Contrast",
        description:
          "Avoid using colors or text that don't provide sufficient contrast for readability.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Card Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const cardProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the card container.",
      },
    ];

    const cardTitleProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the card title.",
      },
    ];

    const cardDescriptionProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the card description.",
      },
    ];

    const cardContentProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the card content.",
      },
    ];

    const cardFooterProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the card footer.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Card Props",
            props: cardProps,
          },
          {
            title: "CardTitle Props",
            props: cardTitleProps,
          },
          {
            title: "CardDescription Props",
            props: cardDescriptionProps,
          },
          {
            title: "CardContent Props",
            props: cardContentProps,
          },
          {
            title: "CardFooter Props",
            props: cardFooterProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-16">
        {renderIntroduction()}
        {renderBasicExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
};
