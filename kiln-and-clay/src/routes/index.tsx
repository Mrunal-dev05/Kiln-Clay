import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/images";
import { services } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiln & Clay — Handmade pottery studio in Pune" },
      {
        name: "description",
        content:
          "Pottery classes, custom tableware and team workshops from a small, sunlit studio in Pune.",
      },
      { property: "og:title", content: "Kiln & Clay — Handmade pottery studio in Pune" },
      {
        property: "og:description",
        content: "Pottery classes, custom tableware and team workshops from a small studio in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { n: "01", title: "Wedge", text: "We start every piece by hand-working local stoneware clay until it is smooth and even." },
  { n: "02", title: "Throw", text: "Each form is shaped on the wheel or built by hand, so no two pieces are quite the same." },
  { n: "03", title: "Fire", text: "Pieces are glazed in our own recipes and fired twice in the studio kiln." },
];

function Index() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="container-site grid items-center gap-12 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <p className="eyebrow">Handmade in Pune</p>
            <h1 className="mt-5 text-5xl leading-[1.02] md:text-7xl">
              Slow pots for <span className="italic text-primary">everyday</span> tables.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Kiln &amp; Clay is a small pottery studio. We make stoneware for homes and cafés,
              and teach classes for anyone curious about clay.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <Link to="/contact">
                  Send an enquiry <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
                <Link to="/services">See what we offer</Link>
              </Button>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              {[
                ["6", "students per class"],
                ["2", "firings per piece"],
                ["100%", "made by hand"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl text-foreground">{value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="absolute -right-6 -top-6 hidden h-full w-full rounded-t-[14rem] bg-accent md:block" aria-hidden />
            <img
              src={images.hero}
              alt="A potter's hands shaping a tall clay vase on a spinning wheel"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-t-[14rem] object-cover shadow-soft"
            />
          </div>
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="container-site py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">How a pot is made</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="border-t border-forest-foreground/20 pt-6">
                <p className="font-display text-sm italic text-clay">{s.n}</p>
                <h2 className="mt-2 text-3xl">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-forest-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-site py-20 md:py-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Three ways to work with us</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              All services <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} to="/services" hash={s.slug} className="group block">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <p className="mt-3 text-sm font-medium text-primary">{s.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-site grid items-center gap-12 py-20 md:grid-cols-2">
          <img
            src={images.studio}
            alt="The Kiln & Clay studio with shelves of stoneware, two wheels and a kiln"
            loading="lazy"
            className="aspect-[3/2] w-full rounded-lg object-cover"
          />
          <div>
            <p className="eyebrow">The studio</p>
            <h2 className="mt-3 text-4xl">A quiet room, two wheels and a lot of shelves.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We keep things small on purpose. Small classes mean real attention, and small
              batches mean every plate is checked by the person who made it.
            </p>
            <Button asChild variant="outline" className="mt-7">
              <Link to="/about">Read our story</Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
