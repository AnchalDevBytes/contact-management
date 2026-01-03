import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  message: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
