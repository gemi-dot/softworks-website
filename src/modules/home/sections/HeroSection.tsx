import { Container } from "@/components/ui/Container";
import { DownloadCVLink } from "@/components/ui/DownloadCVLink";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section id="home" className="py-8 sm:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#07152f] via-[#102758] to-[#174797] px-6 py-14 text-white shadow-xl sm:px-12 sm:py-20 lg:px-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">{siteConfig.owner}</h1>
            <p className="mt-5 max-w-2xl text-xl font-semibold text-sky-100 sm:text-2xl">{siteConfig.role}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-blue-100">
              I build practical applications for business and community workflows, drawing on my experience with legacy systems and modern web development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#featured-projects" className="button-primary">View Projects</a>
              <a href="#contact" className="inline-flex min-h-11 items-center rounded-xl border border-white/50 px-5 py-2.5 font-semibold hover:bg-white/10">Hire Me / Contact</a>
              <DownloadCVLink className="button-primary bg-sky-100 text-blue-950 hover:bg-white dark:bg-sky-100 dark:text-blue-950 dark:hover:bg-white" />
            </div>
            <p className="mt-4 leading-relaxed text-blue-100">
              Open to remote software development roles focused on business systems, data management, and workflow automation.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
