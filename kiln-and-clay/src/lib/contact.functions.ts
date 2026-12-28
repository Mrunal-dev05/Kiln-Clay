import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, phone, interest, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, phone: phone ? phone : null, interest, message });

    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false as const };
    }

    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_NOTIFICATION_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      console.warn(
        "Contact notification skipped: configure RESEND_API_KEY, CONTACT_NOTIFICATION_EMAIL, and CONTACT_FROM_EMAIL.",
      );
      return { ok: true as const };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `contact-${id}`,
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: email,
          subject: "New enquiry from the Kiln & Clay website",
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone ? phone : "not given"}\nInterested in: ${interest}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        const details = await response.text();
        console.error("owner notification failed", response.status, details.slice(0, 1000));
      } else {
        const result = (await response.json()) as { id?: string };
        console.log("owner notification sent", result.id ?? "accepted");
      }
    } catch (notificationError) {
      console.error("owner notification request failed", notificationError);
    }

    // The enquiry is already safely stored; notification delivery is handled separately.
    return { ok: true as const };
  });
