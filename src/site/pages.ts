import { ROUTES } from "../routes/routes";

export type Page = {
  title: string;
  path: string;
  /** Other words people search for */
  also?: string;
};

/** All docs pages, in reading order. The sidebar, the search and Previous/Next use this list. */
export const pageGroups: { title: string; pages: Page[] }[] = [
  {
    title: "Start here",
    pages: [
      {
        title: "Get started",
        path: ROUTES.docs,
        also: "installation setup introduction",
      },
      {
        title: "Theming",
        path: ROUTES.theming,
        also: "colours css font dark mode shadcn",
      },
      { title: "All components", path: ROUTES.componentsOverview },
    ],
  },
  {
    title: "AI apps",
    pages: [
      {
        title: "Prompt box",
        path: ROUTES.promptBoxDocs,
        also: "ai chat input composer",
      },
      {
        title: "Chat message",
        path: ROUTES.chatMessageDocs,
        also: "ai bubble conversation",
      },
      {
        title: "Streaming answer",
        path: ROUTES.streamingAnswerDocs,
        also: "ai text typing markdown",
      },
      {
        title: "Source list",
        path: ROUTES.sourceListDocs,
        also: "ai citation reference rag",
      },
    ],
  },
  {
    title: "Forms",
    pages: [
      { title: "Button", path: ROUTES.buttonsDocs },
      { title: "Input", path: ROUTES.inputDocs, also: "text field form" },
      { title: "Textarea", path: ROUTES.textareaDocs, also: "text field form" },
      { title: "Label", path: ROUTES.labelDocs },
      { title: "Checkbox", path: ROUTES.checkboxDocs, also: "tick form" },
      {
        title: "Radio button",
        path: ROUTES.radioButtonDocs,
        also: "radio group form",
      },
      { title: "Switch", path: ROUTES.switchDocs, also: "toggle on off" },
      { title: "Select", path: ROUTES.selectDocs, also: "dropdown" },
      {
        title: "OTP input",
        path: ROUTES.otpDocs,
        also: "code pin verification",
      },
    ],
  },
  {
    title: "Content",
    pages: [
      { title: "Card", path: ROUTES.cardsDocs, also: "box panel" },
      { title: "Accordion", path: ROUTES.accordionDocs, also: "faq collapse" },
      { title: "Chip", path: ROUTES.chipsDocs, also: "tag badge" },
      {
        title: "Skeleton",
        path: ROUTES.skeletonDocs,
        also: "loading placeholder",
      },
      { title: "Breadcrumbs", path: ROUTES.BreadcrumbsPage },
      { title: "Pagination", path: ROUTES.PaginationPage },
      { title: "CLI tabs", path: ROUTES.cliDocs, also: "command terminal" },
    ],
  },
  {
    title: "Overlays and motion",
    pages: [
      { title: "Modal", path: ROUTES.modalsDocs, also: "dialog popup" },
      {
        title: "Toast",
        path: ROUTES.toastsDocs,
        also: "notification message alert",
      },
      { title: "Morphed button", path: ROUTES.morphedDocs, also: "animation" },
      {
        title: "Theme toggle",
        path: ROUTES.darkModeDocs,
        also: "dark mode light",
      },
    ],
  },
];

export const pages = pageGroups.flatMap((group) => group.pages);

/** Without the guides. */
export const componentGroups = pageGroups.slice(1);
export const components = componentGroups.flatMap((group) => group.pages);
