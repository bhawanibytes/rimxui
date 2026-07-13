import type { ComponentType } from "react";
import type { RouteObject } from "react-router-dom";
import { DocsLayout } from "@/site/DocsLayout";
import { ErrorPage } from "@/site/ErrorPage";
import { CHILD_ROUTES, ROUTES } from "./routes";

/** A page whose code only loads when someone opens it. */
function page(
  path: string,
  load: () => Promise<{ default: ComponentType }>,
): RouteObject {
  return { path, lazy: async () => ({ Component: (await load()).default }) };
}

export const ROUTE_COMPONENTS: RouteObject[] = [
  {
    ErrorBoundary: ErrorPage,
    // Shown while the code of the first page loads
    HydrateFallback: () => null,
    children: [
      page(ROUTES.home, () => import("@/pages/HomePage")),
      {
        path: ROUTES.docs,
        Component: DocsLayout,
        children: [
          page(
            ROUTES.docs,
            () => import("@/components/showcase/IntroductionPage"),
          ),
          page(
            ROUTES.installation,
            () => import("@/components/Installation/Installation"),
          ),
          page(
            ROUTES.componentsOverview,
            () => import("@/components/showcase/ComponentsPage"),
          ),
          page(
            CHILD_ROUTES.docs.navbarpage,
            () => import("@/components/showcase/NavbarPage"),
          ),
          page(
            CHILD_ROUTES.docs.sidebarpage,
            () => import("@/components/showcase/SidebarPage"),
          ),
          page(
            CHILD_ROUTES.docs.paginationpage,
            () => import("@/components/showcase/PaginationPage"),
          ),
          page(
            CHILD_ROUTES.docs.designSystem,
            () => import("@/components/showcase/DesignSystemShowcasePage"),
          ),
          page(
            CHILD_ROUTES.docs.typography,
            () => import("@/components/showcase/TypographyPage"),
          ),
          page(CHILD_ROUTES.docs.buttons, () => import("@/docs/button/page")),
          page(
            CHILD_ROUTES.docs.cards,
            () => import("@/components/showcase/CardPage"),
          ),
          page(
            CHILD_ROUTES.docs.lists,
            () => import("@/components/showcase/ListPage"),
          ),
          page(
            CHILD_ROUTES.docs.layout,
            () => import("@/components/showcase/LayoutPage"),
          ),
          page(
            CHILD_ROUTES.docs.shadows,
            () => import("@/components/showcase/ShadowShowcase"),
          ),
          page(
            CHILD_ROUTES.docs.modals,
            () => import("@/components/showcase/ModalPage"),
          ),
          page(
            CHILD_ROUTES.docs.toasts,
            () => import("@/components/showcase/ToastPage"),
          ),
          page(
            CHILD_ROUTES.docs.breadcrumpspage,
            () => import("@/components/showcase/BreadcrumpPage"),
          ),
          page(
            CHILD_ROUTES.docs.skeleton,
            () => import("@/components/showcase/SkeletonPage"),
          ),
          page(
            CHILD_ROUTES.docs.chips,
            () => import("@/components/showcase/ChipsPage"),
          ),
          page(
            CHILD_ROUTES.docs.accordion,
            () => import("@/components/showcase/AccordionPage"),
          ),
          page(
            CHILD_ROUTES.docs.counter,
            () => import("@/components/showcase/CounterPage"),
          ),
          page(
            CHILD_ROUTES.docs.darkMode,
            () => import("@/components/showcase/DarkMode"),
          ),
          page(
            CHILD_ROUTES.docs.notification,
            () => import("@/components/showcase/NotificationPage"),
          ),
          page(
            CHILD_ROUTES.docs.label,
            () => import("@/components/showcase/LabelPage"),
          ),
          page(
            CHILD_ROUTES.docs.input,
            () => import("@/components/showcase/InputPage"),
          ),
          page(
            CHILD_ROUTES.docs.textarea,
            () => import("@/components/showcase/TextAreaPage"),
          ),
          page(
            CHILD_ROUTES.docs.toggle,
            () => import("@/components/showcase/TogglePage"),
          ),
          page(
            CHILD_ROUTES.docs.radioButton,
            () => import("@/components/showcase/RadioButtonPage"),
          ),
          page(
            CHILD_ROUTES.docs.checkbox,
            () => import("@/components/showcase/CheckboxPage"),
          ),
          page(
            CHILD_ROUTES.docs.select,
            () => import("@/components/showcase/SelectPage"),
          ),
          page(
            CHILD_ROUTES.docs.morphed,
            () => import("@/components/showcase/MorphedButton"),
          ),
          page(
            CHILD_ROUTES.docs.otp,
            () => import("@/components/showcase/OtpPage"),
          ),
          page(
            CHILD_ROUTES.docs.cli,
            () => import("@/components/showcase/CliTabPage"),
          ),
        ],
      },
    ],
  },
];
