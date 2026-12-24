import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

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
    const result = await notifyOwner(
      {
        subject: "New enquiry from the Kiln & Clay website",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone ? phone : "not given"}\nInterested in: ${interest}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
