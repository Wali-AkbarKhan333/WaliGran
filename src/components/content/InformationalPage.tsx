import type { ReactNode } from "react";

interface InformationalPageSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface InformationalPageProps {
  eyebrow?: string;
  title: string;
  description: string;
  sections: readonly InformationalPageSection[];
}

export function InformationalPage({
  eyebrow,
  title,
  description,
  sections,
}: Readonly<InformationalPageProps>) {
  return (
    <main>
      <section className="border-b border-[var(--border-color)] bg-[var(--background-section)]">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            {description}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                {section.title}
              </h2>

              <div className="mt-4 space-y-4 leading-8 text-[var(--text-secondary)]">
                {section.content}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
