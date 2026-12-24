import { z } from "zod";

export const interests = [
  "Pottery classes",
  "Custom tableware",
  "Team workshops",
  "Studio membership",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone: z.string().trim().max(30).optional(),
  interest: z.enum(interests),
  message: z.string().trim().min(10, "Write at least a sentence or two").max(2000),
  // Hidden field a person leaves empty; bots fill it in.
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
