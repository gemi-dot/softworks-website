import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <Container className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10">
        <SectionHeading title="About Me" />
        <div className="space-y-4 leading-relaxed text-slate-700 dark:text-slate-300">
          <p>I’m a former COBOL programmer with experience in Microsoft Access, business systems, and telecommunications. That background informs how I approach data, administrative workflows, and the needs of the people who use an application daily.</p>
          <p>Today I build applications with Python, Django, Next.js, and SQL. I use GitHub and AI-assisted development tools to support implementation, while reviewing changes and testing them against business requirements.</p>
        </div>
      </Container>
    </section>
  );
}
