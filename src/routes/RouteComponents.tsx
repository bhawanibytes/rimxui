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
            CHILD_ROUTES.docs.paginationpage,
            () => import("@/docs/pagination/page"),
          ),
          page(
            CHILD_ROUTES.docs.promptBox,
            () => import("@/docs/prompt-box/page"),
          ),
          page(
            CHILD_ROUTES.docs.chatMessage,
            () => import("@/docs/chat-message/page"),
          ),
          page(
            CHILD_ROUTES.docs.streamingAnswer,
            () => import("@/docs/streaming-answer/page"),
          ),
          page(
            CHILD_ROUTES.docs.sourceList,
            () => import("@/docs/source-list/page"),
          ),
          page(CHILD_ROUTES.docs.buttons, () => import("@/docs/button/page")),
          page(CHILD_ROUTES.docs.cards, () => import("@/docs/card/page")),
          page(CHILD_ROUTES.docs.modals, () => import("@/docs/modal/page")),
          page(CHILD_ROUTES.docs.toasts, () => import("@/docs/toast/page")),
          page(
            CHILD_ROUTES.docs.breadcrumpspage,
            () => import("@/docs/breadcrumbs/page"),
          ),
          page(
            CHILD_ROUTES.docs.skeleton,
            () => import("@/docs/skeleton/page"),
          ),
          page(CHILD_ROUTES.docs.chips, () => import("@/docs/chip/page")),
          page(
            CHILD_ROUTES.docs.accordion,
            () => import("@/docs/accordion/page"),
          ),
          page(
            CHILD_ROUTES.docs.darkMode,
            () => import("@/docs/theme-toggle/page"),
          ),
          page(CHILD_ROUTES.docs.label, () => import("@/docs/label/page")),
          page(CHILD_ROUTES.docs.input, () => import("@/docs/input/page")),
          page(
            CHILD_ROUTES.docs.textarea,
            () => import("@/docs/textarea/page"),
          ),
          page(CHILD_ROUTES.docs.switch, () => import("@/docs/switch/page")),
          page(
            CHILD_ROUTES.docs.radioButton,
            () => import("@/docs/radio-button/page"),
          ),
          page(
            CHILD_ROUTES.docs.checkbox,
            () => import("@/docs/checkbox/page"),
          ),
          page(CHILD_ROUTES.docs.select, () => import("@/docs/select/page")),
          page(
            CHILD_ROUTES.docs.morphed,
            () => import("@/docs/morphed-button/page"),
          ),
          page(CHILD_ROUTES.docs.otp, () => import("@/docs/otp-input/page")),
          page(CHILD_ROUTES.docs.cli, () => import("@/docs/cli-tabs/page")),
        ],
      },
    ],
  },
];
