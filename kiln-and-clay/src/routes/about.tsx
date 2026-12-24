import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { images } from "@/lib/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kiln & Clay" },
      {
        name: "description",
        content: "The story, people and values behind Kiln & Clay, a small pottery studio in Pune.",
      },
      { property: "og:title", content: "About — Kiln & Clay" },
      {
        property: "og:description",
        content: "The story, people and values behind Kiln & Clay, a small pottery studio in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { title: "Made slowly", text: "A mug takes about three weeks from wet clay to your shelf. We don't rush drying or firing." },
  { title: "Made to be used", text: "Everything is food-safe stoneware meant for daily meals, not for a display cabinet." },
  { title: "Made together", text: "Classes are small and relaxed. Nobody is graded, and wobbly first bowls are welcome." },
  { title: "Made with care for waste", text: "Trimmings and failed pieces are reclaimed into fresh clay rather than thrown away." },
];

const team = [
  { name: "Meera Kulkarni", role: "Founder and potter", text: "Trained as a ceramicist and has been throwing pots for over a decade." },
  { name: "Arjun Desai", role: "Studio teacher", text: "Runs the weekend classes and has endless patience for first-timers." },
  { name: "Tara Joshi", role: "Glazes and kiln", text: "Mixes every glaze in the studio and looks after both firings." },
];

function About() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title="We started with one second-hand wheel in a spare room."
        lead="Today Kiln & Clay is a working studio where pots are made for homes and cafés, and where people come to learn a craft with their hands."
      />

      <section>
        <div className="container-site grid items-start gap-12 py-20 md:grid-cols-[0.9fr_1.1fr]">
          <img
            src={images.studio}
            alt="Shelves of drying stoneware inside the Kiln & Clay studio"
            width={1536}
            height={1024}
            fetchPriority="high"
            className="aspect-[3/2] w-full rounded-lg object-cover shadow-soft md:sticky md:top-24"
          />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="text-4xl text-foreground">Our story</h2>
            <p>
              Kiln &amp; Clay began as a weekend habit. Friends asked for bowls, then a café asked
              for sixty cups, and the spare room stopped being big enough.
            </p>
            <p>
              We moved into a sunlit studio, bought a proper kiln and opened the doors to anyone
              who wanted to try the wheel. Teaching quickly became as important to us as making.
            </p>
            <p>
              We are still small, and we plan to stay that way. It lets us know our students by
              name and stand behind every single piece that leaves the shelf.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="container-site py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">What we believe</p>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t border-forest-foreground/20 pt-6">
                <span className="font-display text-sm italic text-clay">0{i + 1}</span>
                <div>
                  <h2 className="text-2xl">{v.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-forest-muted">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-site py-20">
          <p className="eyebrow">The people</p>
          <h2 className="mt-3 text-4xl">Who you'll meet at the studio</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {team.map((p) => (
              <article key={p.name} className="rounded-lg border border-border bg-card p-7">
                <div className="flex size-14 items-center justify-center rounded-full bg-accent font-display text-xl text-primary" aria-hidden>
                  {p.name.split(" ").map((w) => w.charAt(0)).join("")}
                </div>
                <h3 className="mt-5 text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
