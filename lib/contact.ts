import { z } from 'zod';

export const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'firstNameZodValidation')
    .max(100, 'tooLong'),
  lastName: z.string().trim().max(100, 'tooLong').optional(),
  email: z
    .string()
    .trim()
    .min(1, 'emailLengthZodValidation')
    .email('emailValidZodValidation')
    .max(254, 'tooLong'),
  phone: z.string().trim().max(40, 'tooLong').optional(),
  message: z
    .string()
    .trim()
    .min(1, 'messageZodValidation')
    .max(5000, 'tooLong'),
});

export type ContactData = z.infer<typeof contactSchema>;
