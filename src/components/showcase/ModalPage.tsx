import { CliTabs } from "@/components/ui/cli-tabs";
import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  ModalClose,
} from "../Modals/modal";
import PreviewWrapper from "../PreviewWrapper";
import { Trash2 } from "lucide-react";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export const ModalPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-4">
      <ShowcaseHeader
        title="Modal"
        description="A versatile modal component for presenting content in an overlay format with various styles and customizations. Perfect for forms, confirmations, and focused content display."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/modal.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/modal.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/modal.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/modal.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-12">
      <PreviewWrapper
        label="Edit Profile"
        variant="centered"
        preview={
          <Modal>
            <div className="flex justify-center items-center ">
              <ModalTrigger>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow-sm">
                  Edit Profile
                </button>
              </ModalTrigger>
            </div>
            <ModalContent>
              <ModalHeader>
                <ModalTitle>Edit Profile</ModalTitle>
                <ModalDescription>Update your personal info</ModalDescription>
              </ModalHeader>
              <ModalBody>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-sm p-2"
                />
              </ModalBody>
              <ModalFooter>
                <ModalClose>
                  <button className="px-4 py-2 border rounded-sm">Cancel</button>
                </ModalClose>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-sm">
                  Save
                </button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        }
        code={`
import { Modal, ModalTrigger, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter, ModalClose } from "@/components/ui/modal"

function Modals() {
  return (
    <Modal>
      <div className="flex justify-center items-center">
        <ModalTrigger>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow-sm">
            Edit Profile
          </button>
        </ModalTrigger>
      </div>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Edit Profile</ModalTitle>
          <ModalDescription>Update your personal info</ModalDescription>
        </ModalHeader>
        <ModalBody>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-sm p-2"
          />
        </ModalBody>
        <ModalFooter>
          <ModalClose>
            <button className="px-4 py-2 border rounded-sm">Cancel</button>
          </ModalClose>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-sm">
            Save
          </button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}`}
      />

      <PreviewWrapper
        label="Delete Confirmation"
        variant="centered"
        preview={
          <Modal>
            <div className="flex justify-center items-center ">
              <ModalTrigger>
                <button className="px-4 py-2 bg-red-500 text-white rounded-xl shadow-sm flex items-center gap-2">
                  <Trash2 /> Delete
                </button>
              </ModalTrigger>
            </div>
            <ModalContent>
              <ModalBody>
                <div className="text-center">
                  <Trash2 size={48} className="mx-auto text-red-500" />
                  <ModalTitle className="mt-4">Delete Item?</ModalTitle>
                  <ModalDescription>
                    This action cannot be undone.
                  </ModalDescription>
                </div>
              </ModalBody>
              <ModalFooter>
                <ModalClose>
                  <button className="px-4 py-2 bg-gray-100 text-black rounded-sm">
                    Cancel
                  </button>
                </ModalClose>
                <button className="px-4 py-2 bg-red-500 text-white rounded-sm">
                  Delete
                </button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        }
        code={`
import { Modal, ModalTrigger, ModalContent, ModalTitle, ModalDescription, ModalBody, ModalFooter, ModalClose } from "@/components/ui/modal"
import { Trash2 } from "lucide-react";

function DeleteModal() {
  return (
    <Modal>
      <div className="flex justify-center items-center">
        <ModalTrigger>
          <button className="px-4 py-2 bg-red-500 text-white rounded-xl shadow-sm flex items-center gap-2">
            <Trash2 /> Delete
          </button>
        </ModalTrigger>
      </div>
      <ModalContent>
        <ModalBody>
          <div className="text-center">
            <Trash2 size={48} className="mx-auto text-red-500" />
            <ModalTitle className="mt-4">Delete Item?</ModalTitle>
            <ModalDescription>This action cannot be undone.</ModalDescription>
          </div>
        </ModalBody>
        <ModalFooter>
          <ModalClose>
            <button className="px-4 py-2 bg-gray-100 rounded-sm">Cancel</button>
          </ModalClose>
          <button className="px-4 py-2 bg-red-500 text-white rounded-sm">Delete</button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}`}
      />

      <PreviewWrapper
        label="Share Link"
        variant="centered"
        preview={
          <Modal>
            <div className="flex justify-center items-center ">
              <ModalTrigger>
                <button className="px-4 py-2 bg-green-600 text-white rounded-xl shadow-sm">
                  Share
                </button>
              </ModalTrigger>
            </div>
            <ModalContent>
              <ModalHeader>
                <ModalTitle>Share link</ModalTitle>
              </ModalHeader>
              <ModalBody>
                <div className="flex gap-2">
                  <input
                    value="https://example.com/share/123"
                    readOnly
                    className="w-full border rounded-sm text-black p-2"
                  />
                  <button className="bg-green-500 text-white px-3 rounded-sm">
                    Copy
                  </button>
                </div>
              </ModalBody>
              <ModalFooter>
                <ModalClose>
                  <button className="text-sm px-4 py-2 bg-gray-100 text-black rounded-sm">
                    Close
                  </button>
                </ModalClose>
              </ModalFooter>
            </ModalContent>
          </Modal>
        }
        code={`
import { Modal, ModalTrigger, ModalContent, ModalHeader, ModalTitle, ModalBody, ModalFooter, ModalClose } from "@/components/ui/modal"

function ShareModal() {
  return (
    <Modal>
      <div className="flex justify-center items-center">
        <ModalTrigger>
          <button className="px-4 py-2 bg-green-600 text-white rounded-xl shadow-sm">Share</button>
        </ModalTrigger>
      </div>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Share link</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <div className="flex gap-2">
            <input value="https://example.com/share/123" readOnly className="w-full border rounded-sm p-2" />
            <button className="bg-green-500 text-white px-3 rounded-sm">Copy</button>
          </div>
        </ModalBody>
        <ModalFooter>
          <ModalClose>
            <button className="text-sm px-4 py-2 bg-gray-100 text-black rounded-sm">Close</button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Purpose",
        description:
          "Ensure the modal has a clear purpose and the content is focused and concise.",
      },
      {
        title: "Accessible Labels",
        description:
          "Always provide clear labels and descriptions for better accessibility.",
      },
      {
        title: "Keyboard Navigation",
        description:
          "Ensure the modal can be closed with the Escape key and supports keyboard navigation.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Nested Modals",
        description:
          "Avoid opening modals within modals as it can create a confusing user experience.",
      },
      {
        title: "Long Content",
        description:
          "Avoid putting long content in modals. Consider using a full page or drawer instead.",
      },
      {
        title: "Missing Close Button",
        description:
          "Always provide a clear way to close the modal, either through a close button or clicking outside.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Modal Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const modalProps = [
      {
        name: "open",
        type: "boolean",
        defaultValue: "false",
        description: "Controls whether the modal is open or closed.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        description: "Callback fired when the modal's open state changes.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the modal container.",
      },
    ];

    const modalContentProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the modal content.",
      },
      {
        name: "onCloseAutoFocus",
        type: "(event: Event) => void",
        defaultValue: "undefined",
        description:
          "Callback fired when the modal closes and focus is returned to the trigger.",
      },
    ];

    const modalTriggerProps = [
      {
        name: "asChild",
        type: "boolean",
        defaultValue: "false",
        description: "Whether to render the trigger as a child component.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Modal Props",
            props: modalProps,
          },
          {
            title: "ModalContent Props",
            props: modalContentProps,
          },
          {
            title: "ModalTrigger Props",
            props: modalTriggerProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderExamples()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
};

export default ModalPage;
