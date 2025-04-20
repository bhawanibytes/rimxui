import { CliTabs } from "../CliTabs/CliTab";
import OtpInput from "../Otp/otp";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export default function OTPPage() {
  const handleOTPComplete = (otp: string) => {
    console.log("OTP entered:", otp);
    // Call API to verify
  };

  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="OTP Input"
        description="A secure and user-friendly component for collecting one-time passwords (OTPs). The OTP Input component provides multiple visual variants and supports keyboard navigation, making it perfect for authentication flows and verification processes."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/otp-input.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/otp-input.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/otp-input.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/otp-input.json",
          }}
        />
      </section>
    </div>
  );

  const renderBasicUsage = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Basic Usage
        </Typography>
        <Typography>
          The OTP Input component is simple to use and highly customizable.
          Here's a basic example of how to implement it in your application.
        </Typography>
      </div>

      <PreviewWrapper
        label="Basic OTP Input"
        preview={
          <OtpInput
            length={6}
            variant="circle"
            onOTPComplete={handleOTPComplete}
          />
        }
        code={`
<OtpInput
  length={6}
  variant="circle"
  onOTPComplete={handleOTPComplete}
/>
        `}
        variant="default"
      />
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Variants
        </Typography>
        <Typography>
          The OTP Input component comes with multiple visual variants to match
          your application's design system.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Circle Variant"
          preview={
            <OtpInput
              length={6}
              variant="circle"
              onOTPComplete={handleOTPComplete}
            />
          }
          code={`
<OtpInput
  length={6}
  variant="circle"
  onOTPComplete={handleOTPComplete}
/>
          `}
          variant="default"
        />

        <PreviewWrapper
          label="Large Variant"
          preview={
            <OtpInput
              length={6}
              variant="large"
              onOTPComplete={handleOTPComplete}
            />
          }
          code={`
<OtpInput
  length={6}
  variant="large"
  onOTPComplete={handleOTPComplete}
/>
          `}
          variant="default"
        />

        <PreviewWrapper
          label="Glass Variant"
          preview={
            <OtpInput
              length={6}
              variant="glass"
              onOTPComplete={handleOTPComplete}
            />
          }
          code={`
<OtpInput
  length={6}
  variant="glass"
  onOTPComplete={handleOTPComplete}
/>
          `}
          variant="default"
        />

        <PreviewWrapper
          label="Animated Variant"
          preview={
            <OtpInput
              length={6}
              variant="animated"
              onOTPComplete={handleOTPComplete}
            />
          }
          code={`
<OtpInput
  length={6}
  variant="animated"
  onOTPComplete={handleOTPComplete}
/>
          `}
          variant="default"
        />
      </div>
    </div>
  );

  const renderGuidelines = () => (
    <ShowcaseGuidelines
      title="Best Practices"
      bestPractices={[
        {
          title: "Length Considerations",
          description:
            "Choose an appropriate OTP length based on your security requirements. Common lengths are 4-6 digits, but you can customize this based on your needs.",
        },
        {
          title: "Variant Selection",
          description:
            "Select a variant that matches your application's design language. Consider using the 'glass' or 'animated' variants for a more modern look.",
        },
        {
          title: "Error Handling",
          description:
            "Implement proper error handling for invalid OTPs. Consider adding visual feedback when the user enters an incorrect code.",
        },
        {
          title: "Accessibility",
          description:
            "Ensure your OTP input is accessible by providing clear instructions and error messages. The component supports keyboard navigation by default.",
        },
      ]}
      thingsToAvoid={[
        {
          title: "Using Short OTP Lengths",
          description:
            "Avoid using OTP lengths shorter than 4 digits as they may compromise security.",
        },
        {
          title: "Missing Error States",
          description:
            "Don't forget to handle error states and provide clear feedback to users when they enter incorrect codes.",
        },
        {
          title: "Poor Mobile Experience",
          description:
            "Avoid using variants that don't work well on mobile devices or have poor touch targets.",
        },
      ]}
    />
  );

  const renderAPIDocs = () => (
    <ShowcaseAPIReference
      title="API Reference"
      propTables={[
        {
          title: "OtpInput Props",
          props: [
            {
              name: "length",
              type: "number",
              defaultValue: "6",
              description: "The number of OTP digits to be entered.",
            },
            {
              name: "variant",
              type: '"circle" | "large" | "glass" | "animated"',
              defaultValue: '"circle"',
              description: "The visual style of the OTP input component.",
            },
            {
              name: "onOTPComplete",
              type: "(otp: string) => void",
              defaultValue: "-",
              description:
                "Callback function that is called when the OTP input is completed with the entered value.",
            },
          ],
        },
      ]}
    />
  );

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderBasicUsage()}
      {renderVariants()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
}
