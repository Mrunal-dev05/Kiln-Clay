import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, interests } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kiln & Clay" },
      {
        name: "description",
        content: "Send Kiln & Clay an enquiry about classes, custom tableware or a team workshop.",
      },
      { property: "og:title", content: "Contact — Kiln & Clay" },
      {
        property: "og:description",
        content: "Send Kiln & Clay an enquiry about classes, custom tableware or a team workshop.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

type Errors = Partial<Record<"name" | "email" | "phone" | "interest" | "message", string>>;

function Contact() {
  const submit = useServerFn(submitContact);
  const [interest, setInterest] = useState<string>(interests[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) setSent(true);
      else toast.error("Your message could not be sent. Please try again.");
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const text = (key: string) => {
      const v = fd.get(key);
      return typeof v === "string" ? v : "";
    };
    const phone = text("phone").trim();
    const trap = text("company");
    const parsed = contactSchema.safeParse({
      name: text("name"),
      email: text("email"),
      interest,
      message: text("message"),
      ...(phone ? { phone } : {}),
      ...(trap ? { trap } : {}),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "phone" || key === "interest" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const details = [
    { icon: MapPin, label: "Studio", value: site.address },
    { icon: Phone, label: "Phone", value: site.phone },
    { icon: Mail, label: "Email", value: site.email },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell us what you have in mind."
        lead="Ask about a class, a set of plates or a workshop for your team. Fill in the form and your message comes straight to the studio."
      />

      <section>
        <div className="container-site grid gap-14 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div>
            {sent ? (
              <div role="status" className="rounded-lg border border-border bg-card p-10 text-center">
                <CheckCircle2 className="mx-auto size-10 text-primary" />
                <h2 className="mt-4 text-3xl">Thank you, your message is with us.</h2>
                <p className="mt-3 text-muted-foreground">
                  We've received your enquiry and will reply to the email address you gave.
                </p>
                <Button variant="outline" className="mt-7" onClick={() => setSent(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} onChange={() => setErrors({})} noValidate className="relative space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Your name" error={errors.name}>
                    <Input id="name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="h-11 bg-card" />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <Input id="email" name="email" type="email" autoComplete="email" maxLength={200} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="h-11 bg-card" />
                  </Field>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="phone" label="Phone (optional)" error={errors.phone}>
                    <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className="h-11 bg-card" />
                  </Field>
                  <Field id="interest" label="I'm interested in" error={errors.interest}>
                    <Select value={interest} onValueChange={setInterest}>
                      <SelectTrigger id="interest" className="h-11 bg-card">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {interests.map((i) => (
                          <SelectItem key={i} value={i}>
                            {i}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <Field id="message" label="Your message" error={errors.message}>
                  <Textarea id="message" name="message" rows={6} maxLength={2000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className="bg-card" />
                </Field>
                <div className="absolute -left-[9999px]" aria-hidden>
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" tabIndex={-1} autoComplete="off" />
                </div>
                <Button type="submit" size="lg" className="h-12 px-8 text-base" disabled={mutation.isPending}>
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="animate-spin" /> Sending…
                    </>
                  ) : (
                    "Send enquiry"
                  )}
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-8 rounded-lg bg-forest p-8 text-forest-foreground md:self-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Find us</p>
              <ul className="mt-5 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <d.icon className="mt-0.5 size-5 text-clay" />
                    <div>
                      <p className="text-xs text-forest-muted">{d.label}</p>
                      <p className="break-words">{d.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-forest-foreground/20 pt-7">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-clay">
                <Clock className="size-4" /> Studio hours
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span className="text-forest-muted">{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
