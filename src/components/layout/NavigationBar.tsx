"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navigationLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function NavigationBar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function renderLinks() {
    return navigationLinks.map(({ href, label }) => {
      const isSectionLink = href.startsWith("#");
      const NavigationLink = isSectionLink ? "a" : Link;
      const isCurrentPage = pathname === href;
      return (
        <NavigationLink
          key={href}
          href={isSectionLink && pathname !== "/developer" ? `/developer${href}` : href}
          aria-current={isCurrentPage ? "page" : undefined}
          className={cn(
            "flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-blue-50 hover:text-blue-800 dark:hover:bg-slate-800 dark:hover:text-sky-200",
            isCurrentPage ? "bg-blue-50 text-blue-800 dark:bg-slate-800 dark:text-sky-200" : "text-slate-700 dark:text-slate-200",
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          {label}
        </NavigationLink>
      );
    });
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-700 dark:bg-[#07152f]/95"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a href="#main-content" className="button-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10">Skip to content</a>
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 lg:h-[4.35rem]">
          <Link href="/" aria-label="SoftWorks home" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
            <Image
              src="/softworks-community-logo-mobile.webp"
              alt=""
              width={56}
              height={37}
              className="h-9 w-auto rounded-lg object-contain"
            />
            <span className="text-sm font-black uppercase tracking-[0.12em]">{siteConfig.name}</span>
          </Link>
          <nav className="hidden items-center lg:flex" aria-label="Primary">
            {renderLinks()}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="button-secondary lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </Container>
      <div id="mobile-nav" hidden={!isMenuOpen} className="max-h-[70dvh] overflow-auto border-t border-slate-200 lg:hidden dark:border-slate-700">
        <Container className="py-2">
          <nav className="flex flex-col" aria-label="Mobile Primary">
            {renderLinks()}
          </nav>
        </Container>
      </div>
    </header>
  );
}
