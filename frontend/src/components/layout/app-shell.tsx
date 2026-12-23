"use client";

import { NavItem } from "@/components/layout/nav-item";
import { Button } from "@/components/ui/button";
import {
  HEADER_PLACEHOLDER_TEXT,
  NAV_ITEMS,
  PRODUCT_NAME,
  WORKSPACE_LABEL,
  getActiveNavHref,
  getActiveNavItem,
} from "@/lib/navigation";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const activeHref = getActiveNavHref(pathname);
  const activeItem = getActiveNavItem(pathname);
  const pageTitle = activeItem?.pageTitle ?? "Overview";

  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeDrawer = useCallback((returnFocus = true) => {
    setDrawerOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  const handleDrawerLinkClick = () => {
    setDrawerOpen(false);
  };

  return (
    <div className="flex min-h-screen w-full min-w-0 bg-canvas text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to main content
      </a>

      {/* Desktop persistent sidebar (240px) */}
      <aside className="hidden w-sidebar shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="px-6 pt-7 pb-3">
          <p className="text-[22px] font-bold leading-tight tracking-tight text-text-primary">
            {PRODUCT_NAME}
          </p>
          <p className="mt-2 text-xs text-text-secondary">{WORKSPACE_LABEL}</p>
        </div>

        <nav
          aria-label="Applicant navigation"
          className="flex flex-col gap-0.5 px-6 pb-6"
        >
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              active={activeHref === item.href}
              variant="template"
            />
          ))}
        </nav>
      </aside>

      {/* Tablet & mobile collapsible drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-text-primary/35"
            onClick={() => closeDrawer(true)}
          />
          <aside
            id="mobile-sidebar-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Applicant navigation"
            className="fixed inset-y-0 left-0 z-50 flex w-sidebar max-w-[85vw] flex-col border-r border-border bg-surface"
          >
            <div className="flex items-start justify-between gap-2 px-6 pt-5 pb-3">
              <div className="min-w-0">
                <p className="text-[22px] font-bold leading-tight tracking-tight text-text-primary">
                  {PRODUCT_NAME}
                </p>
                <p className="mt-1.5 text-xs text-text-secondary">
                  {WORKSPACE_LABEL}
                </p>
              </div>
              <Button
                ref={closeButtonRef}
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => closeDrawer(true)}
                aria-label="Close navigation menu"
              >
                Close
              </Button>
            </div>

            <nav
              aria-label="Applicant navigation"
              className="flex flex-col gap-0.5 overflow-y-auto px-6 pb-6"
            >
              {NAV_ITEMS.map((item) => (
                <NavItem
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  active={activeHref === item.href}
                  variant="template"
                  onClick={handleDrawerLinkClick}
                />
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Right column: header + main canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-header shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              ref={menuButtonRef}
              type="button"
              variant="secondary"
              size="sm"
              className="lg:hidden"
              aria-expanded={drawerOpen}
              aria-controls="mobile-sidebar-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              Menu
            </Button>

            <p className="truncate text-sm text-text-secondary">
              <span className="hidden sm:inline">{WORKSPACE_LABEL}</span>
              <span className="hidden sm:inline px-2" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-text-primary sm:font-normal sm:text-text-secondary">
                {pageTitle}
              </span>
            </p>
          </div>

          <span
            data-slot="header-user-placeholder"
            className="hidden shrink-0 text-sm font-medium text-text-primary sm:inline"
          >
            {HEADER_PLACEHOLDER_TEXT}
          </span>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 bg-canvas px-4 py-6 focus-visible:outline-none sm:px-6 lg:px-8 lg:py-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
