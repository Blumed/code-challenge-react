import type { ReactNode } from "react";
import { IconHeartBroken } from "@components/Icons";

import "@components/styles/ErrorMessage.css";

type ErrorMessageProps = {
  className?: string;
  children?: ReactNode;
};

export function ErrorMessage({ className, children }: ErrorMessageProps) {
  return (
    <div aria-live="assertive" className={`message ${className}`} role="alert">
      <IconHeartBroken />
      <p>{children}</p>
    </div>
  );
}
