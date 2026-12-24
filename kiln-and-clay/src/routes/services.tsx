import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Kiln & Clay" },
      {
        name: "description",
        content: "Pottery classes, custom tableware and team workshops at Kiln & Clay in Pune.",
      },
      { property: "og:title", content: "Services — Kiln & Clay" },
      {
        property: "og:description",
        content: "Pottery classes, custom tableware and team workshops at Kiln & Clay in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const faqs = [
  { q: "Do I need any experience to join a class?", a: "No. Most of our students have never touched clay before. We start from the very beginning." },
  { q: "What should I wear?", a: "Comfortable clothes you don't mind getting muddy. We provide aprons, and clay washes out easily." },
  { q: "When do I get my finished piece?", a: "Pieces need to dry and be fired twice, so they are usually ready to collect about three weeks after your session." },
  { q: "Can you make tableware for a café or restaurant?", a: "Yes. Tell us the pieces and quantities you need and we will make samples before firing the full order." },
];

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Learn it, order it, or bring your whole team."
        lead="Everything we offer happens in the same studio, with the same clay and the same people."
      />

      <section>
        <div className="container-site space-y-20 py-20 md:space-y-28">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-24 items-center gap-10 md:grid-cols-2 md:gap-16">
              <img
                src={s.image}
                alt={s.imageAlt}
                {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                className={`aspect-[4/3] w-full rounded-lg object-cover shadow-soft ${i % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div>
                <p className="font-display text-sm italic text-primary">0{i + 1}</p>
                <h2 className="mt-2 text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.summary}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                      <Check className="mt-0.5 size-4 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border pt-6">
                  <p className="font-display text-xl">{s.price}</p>
                  <Button asChild>
                    <Link to="/contact">Ask about this</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="container-site grid gap-10 py-20 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-3 text-4xl">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
