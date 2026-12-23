import { AppShell } from "@/components/layout/app-shell";
import { PRODUCT_NAME, getActiveNavItem } from "@/lib/navigation";
import { AnnouncementsPage } from "@/pages/announcements-page";
import { ApplicationsPage } from "@/pages/applications-page";
import { DocumentsPage } from "@/pages/documents-page";
import { HelpPage } from "@/pages/help-page";
import { MessagesPage } from "@/pages/messages-page";
import { NewApplicationPage } from "@/pages/new-application-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { OverviewPage } from "@/pages/overview-page";
import { SystemStatusPage } from "@/pages/system-status-page";
import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";

const DevDesignSystemPage = import.meta.env.DEV
  ? lazy(() => import("@/pages/design-system-page"))
  : null;

function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const activeItem = getActiveNavItem(pathname);
    if (activeItem) {
      document.title = `${activeItem.pageTitle} | ${PRODUCT_NAME}`;
      return;
    }

    if (pathname === "/system-status") {
      document.title = `System status | ${PRODUCT_NAME}`;
      return;
    }

    if (import.meta.env.DEV && pathname === "/design-system") {
      document.title = `Design System (Dev Only) | ${PRODUCT_NAME}`;
      return;
    }

    document.title = `Page not found | ${PRODUCT_NAME}`;
  }, [pathname]);
}

export function App() {
  useDocumentTitle();

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/applications/new" element={<NewApplicationPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/help" element={<HelpPage />} />
      </Route>

      <Route path="/system-status" element={<SystemStatusPage />} />

      {DevDesignSystemPage && (
        <Route
          path="/design-system"
          element={
            <Suspense fallback={null}>
              <DevDesignSystemPage />
            </Suspense>
          }
        />
      )}

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
