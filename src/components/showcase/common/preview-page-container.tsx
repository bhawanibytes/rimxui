import { type ReactNode } from "react";

export const PreviewPageContainer: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-2xl flex flex-col gap-3">{children}</div>
    </div>
  );
};
