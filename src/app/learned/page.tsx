import type { Metadata } from "next";
import OpenLinkedLesson from "@/components/OpenLinkedLesson";
import PageBackdrop from "@/components/PageBackdrop";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { lessonGroups } from "@/data/lessons";
import { text } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Things I learned – Pryce Tharpe",
  description: "What Pryce Tharpe has learned from building with AI, with numbers from small tests.",
  alternates: { canonical: "/learned" },
};

export default function Learned() {
  return (
    <main id="main" data-accent="learned" className="relative isolate bg-neutral-900 text-neutral-100 px-4 sm:px-8 md:px-16 lg:px-32 py-12 min-h-screen">
      <PageBackdrop page="learned" />
      <OpenLinkedLesson />
      <section className="text-center mb-12 sm:mb-16">
        <h1 className={`${text.pageTitle} mb-6`}>Things I learned</h1>
        <p className="text-lg text-neutral-300 leading-relaxed">
          From building with AI. The numbers come from my own small tests.
        </p>
      </section>

      <div className="max-w-3xl mx-auto space-y-12">
        {lessonGroups.map((group) => (
          <ScrollFadeIn key={group.name}>
            <section>
              <h2 className={`${text.subTitle} mb-4`}>{group.name}</h2>
              <div className="divide-y divide-neutral-800 border-y border-neutral-800">
                {group.lessons.map((lesson) => (
                  <details key={lesson.id} id={lesson.id} className="group scroll-mt-28">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-base sm:text-lg font-medium text-white transition-colors hover:text-accent-300 [&::-webkit-details-marker]:hidden">
                      {lesson.title}
                      <svg className="mt-1 size-5 shrink-0 text-accent-400 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="space-y-3 pb-5 pr-9 text-neutral-300 leading-relaxed">
                      {lesson.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </ScrollFadeIn>
        ))}
      </div>
    </main>
  );
}
