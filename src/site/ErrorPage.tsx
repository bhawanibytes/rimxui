import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "../routes/routes";
import { useMeta } from "./useMeta";

/** For addresses that don't exist, and for pages that fail to load. */
export function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? "Page not found" : "This page didn't load";
  useMeta(title);

  return (
    <main className="mx-auto flex min-h-dvh max-w-[520px] flex-col items-start justify-center gap-3 px-4">
      <meta name="robots" content="noindex" />
      <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="text-lg text-muted-foreground">
        {notFound
          ? "The address may be wrong, or the page has moved."
          : "Check your connection, then load it again."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {!notFound && (
          <Button onClick={() => location.reload()}>Load again</Button>
        )}
        <Link
          to={ROUTES.componentsOverview}
          reloadDocument
          className={buttonVariants({
            variant: notFound ? "default" : "outline",
          })}
        >
          All components
        </Link>
        <Link
          to={ROUTES.home}
          reloadDocument
          className={buttonVariants({ variant: "outline" })}
        >
          Home
        </Link>
      </div>
    </main>
  );
}
