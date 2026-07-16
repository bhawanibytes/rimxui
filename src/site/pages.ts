import { ROUTES } from "../routes/routes";

type Page = {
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
      { title: "Introduction", path: ROUTES.docs },
      {
        title: "Installation",
        path: ROUTES.installation,
        also: "setup get started",
      },
      { title: "All components", path: ROUTES.componentsOverview },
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
        title: "Dark mode",
        path: ROUTES.darkModeDocs,
        also: "theme toggle light",
      },
    ],
  },
  {
    // These pages go in step 4 of the roadmap.
    title: "Version 1 only",
    pages: [
      { title: "Design system", path: ROUTES.designSystemDocs },
      { title: "Shadows", path: ROUTES.shadowsDocs },
      { title: "Typography", path: ROUTES.typographyDocs },
      { title: "Layout", path: ROUTES.layoutDocs },
      { title: "List", path: ROUTES.listsDocs },
      { title: "Navbar", path: ROUTES.NavbarPage },
      { title: "Sidebar", path: ROUTES.SidebarPagePage },
      { title: "Countdown", path: ROUTES.counterDocs },
      { title: "Chat notification", path: ROUTES.notificationDocs },
    ],
  },
];

export const pages = pageGroups.flatMap((group) => group.pages);
