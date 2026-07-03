import { type ReactNode } from "react";

export const PreviewPageContainer: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  return (
    <div className="max-w-2xl flex flex-col gap-3">{children}</div>
  );
};
