import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="border-t border-border bg-secondary">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-3 max-w-xl text-3xl md:text-4xl">
            Tell us what you'd like to make, and we'll take it from there.
          </h2>
        </div>
        <Button asChild size="lg" className="h-12 px-7 text-base">
          <Link to="/contact">
            Send an enquiry <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
