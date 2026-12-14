import { MessageSquareQuote } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface TestimonialsSectionProps {
  testimonials: PortfolioData["testimonials"];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Endorsements & Feedback"
          description="Only verified, genuine feedback from real collaborators and supervisors is published."
        />

        {testimonials.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <MessageSquareQuote className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Verified testimonials will appear here as collaborations conclude
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Per the portfolio quality standard, placeholder or unverified quotes are never
                  displayed publicly.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <p className="text-sm leading-relaxed text-slate-200">“{item.quote}”</p>
                <footer className="mt-4 border-t border-slate-800 pt-3">
                  <p className="text-sm font-semibold text-white">{item.authorName}</p>
                  <p className="text-xs text-slate-400">
                    {item.authorRole}, {item.organization} ({item.relationship})
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
