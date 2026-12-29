import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 dark:border-slate-700 dark:bg-slate-950/80">
      <Container className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">{siteConfig.name} · {siteConfig.owner}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{siteConfig.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm font-semibold text-blue-700 dark:text-sky-300" aria-label="Footer">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Preserve the destination fragment across routes. */}
          <a href="/developer#featured-projects" className="hover:underline">Projects</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Preserve the destination fragment across routes. */}
          <a href="/developer#contact" className="hover:underline">Contact</a>
          <a href={siteConfig.github} className="hover:underline">GitHub</a>
        </nav>
      </Container>
    </footer>
  );
}
