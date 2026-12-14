import { z } from "zod";

export const SERVICE_TYPES = [
  "General Inquiry",
  "Portfolio / Business Website",
  "Full-Stack Web Application",
  "Internship / Hiring Opportunity",
  "UI Implementation",
] as const;

export const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(150, "Email must be 150 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(140, "Subject must be 140 characters or fewer."),
  serviceType: z.enum(SERVICE_TYPES).default("General Inquiry"),
  message: z
    .string()
    .trim()
    .min(15, "Please include at least 15 characters describing your inquiry.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot field to catch automated spam without CAPTCHA friction
  website: z.string().max(0).optional().default(""),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
