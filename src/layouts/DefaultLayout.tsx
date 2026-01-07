import type { ReactNode } from "react";
import { DefaultFooter } from "@layouts/DefaultFooter";
import { DefaultHeader } from "@layouts/DefaultHeader";

type DefaultLayoutProps = {
  children: ReactNode;
  pageContainerClassName: string;
};

export function DefaultLayout({
  children,
  pageContainerClassName,
}: DefaultLayoutProps) {
  return (
    <div className="layout-default">
      <DefaultHeader />
      <main className={pageContainerClassName} id="main-content">
        {children}
      </main>
      <DefaultFooter />
    </div>
  );
}
