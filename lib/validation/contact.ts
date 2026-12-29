import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(150),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .min(1, "Please enter your company or organisation.")
    .max(120),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject.")
    .max(150),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief overview of your requirements (at least 10 characters).")
    .max(4000),
  inquiryType: z.enum(["contact", "demo"]).optional().default("contact"),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
