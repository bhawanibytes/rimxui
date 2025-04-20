import { CliTabs } from "../CliTabs/CliTab";
import OtpInput from "../Otp/otp";
import PreviewWrapper from "../PreviewWrapper";

export default function OTPPage() {
  const handleOTPComplete = (otp: string) => {
    console.log("OTP entered:", otp);
    // Call API to verify
  };

  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-otp" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">OTP Input Component</h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            OTP Input is a compact and interactive component designed for
            securely collecting one-time passwords (OTPs) from users. It is
            commonly used in authentication systems and forms that require user
            verification through OTPs. The component supports multiple visual
            variants, making it adaptable to different design styles.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To use the OTP Input component, ensure that the necessary package is
            installed and configure the available props to adjust the length,
            variant, and event handling for user input completion.
          </p>
        </section>
        <section id="#installation">
          <h1 className="text-h4 mb-6">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/otpinputs.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/otpinputs.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/otpinputs.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/otpinputs.json",
            }}
          />
        </section>
        <div className="space-y-10 pb-16">
          <PreviewWrapper
            label="OTP Variant - Circle"
            variant="centered"
            preview={
              <OtpInput
                length={6}
                variant="circle"
                onOTPComplete={handleOTPComplete}
              />
            }
            code={`<OtpInput length={6} variant="circle" onOTPComplete={handleOTPComplete} />`}
          />

          <PreviewWrapper
            label="OTP Variant - Large"
            variant="centered"
            preview={
              <OtpInput
                length={6}
                variant="large"
                onOTPComplete={handleOTPComplete}
              />
            }
            code={`<OtpInput length={6} variant="large" onOTPComplete={handleOTPComplete} />`}
          />

          <PreviewWrapper
            label="OTP Variant - Glass"
            variant="centered"
            preview={
              <OtpInput
                length={6}
                variant="glass"
                onOTPComplete={handleOTPComplete}
              />
            }
            code={`<OtpInput length={6} variant="glass" onOTPComplete={handleOTPComplete} />`}
          />

          <PreviewWrapper
            label="OTP Variant - Animated"
            variant="centered"
            preview={
              <OtpInput
                length={6}
                variant="animated"
                onOTPComplete={handleOTPComplete}
              />
            }
            code={`<OtpInput length={6} variant="animated" onOTPComplete={handleOTPComplete} />`}
          />
        </div>

        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">OtpInput Props</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse border dark:border-zinc-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-zinc-800">
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Prop
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Type
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Default
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Required
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="p-2 border dark:border-zinc-700">length</td>
                  <td className="p-2 border dark:border-zinc-700">number</td>
                  <td className="p-2 border dark:border-zinc-700">6</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The number of OTP digits (e.g., 6, 4).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">variant</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">"circle"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines the style of the OTP input (options: "circle",
                    "large", "glass", "animated").
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    onOTPComplete
                  </td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is called when the OTP input is
                    completed.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
