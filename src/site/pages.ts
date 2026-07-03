import { ROUTES } from "../routes/routes";

type Page = { title: string; path: string };

/** All docs pages, in reading order. The menus and Previous/Next use this list. */
export const pageGroups: { title: string; pages: Page[] }[] = [
  {
    title: "Start here",
    pages: [
      { title: "Introduction", path: ROUTES.docs },
      { title: "Installation", path: ROUTES.installation },
      { title: "All components", path: ROUTES.componentsOverview },
    ],
  },
  {
    title: "Forms",
    pages: [
      { title: "Button", path: ROUTES.buttonsDocs },
      { title: "Input", path: ROUTES.inputDocs },
      { title: "Textarea", path: ROUTES.textareaDocs },
      { title: "Label", path: ROUTES.labelDocs },
      { title: "Checkbox", path: ROUTES.checkboxDocs },
      { title: "Radio button", path: ROUTES.radioButtonDocs },
      { title: "Toggle", path: ROUTES.toggleDocs },
      { title: "Select", path: ROUTES.selectDocs },
      { title: "OTP input", path: ROUTES.otpDocs },
    ],
  },
  {
    title: "Content",
    pages: [
      { title: "Card", path: ROUTES.cardsDocs },
      { title: "Accordion", path: ROUTES.accordionDocs },
      { title: "Chips", path: ROUTES.chipsDocs },
      { title: "Skeleton", path: ROUTES.skeletonDocs },
      { title: "Breadcrumbs", path: ROUTES.BreadcrumbsPage },
      { title: "Pagination", path: ROUTES.PaginationPage },
      { title: "CLI tabs", path: ROUTES.cliDocs },
    ],
  },
  {
    title: "Overlays and motion",
    pages: [
      { title: "Modal", path: ROUTES.modalsDocs },
      { title: "Toast", path: ROUTES.toastsDocs },
      { title: "Morphed button", path: ROUTES.morphedDocs },
      { title: "Dark mode", path: ROUTES.darkModeDocs },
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
