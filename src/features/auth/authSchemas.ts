import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter your username.').max(100, 'Use at most 100 characters.'),
  password: z.string().min(1, 'Enter your password.').max(128, 'Use at most 128 characters.'),
});

export const registrationSchema = z.object({
  firstName: z.string().trim().min(1, 'Enter a first name.').max(60, 'Use at most 60 characters.'),
  lastName: z.string().trim().min(1, 'Enter a last name.').max(60, 'Use at most 60 characters.'),
  username: z.string().trim()
    .min(3, 'Use at least 3 characters.')
    .max(30, 'Use at most 30 characters.')
    .regex(/^[a-zA-Z0-9._-]+$/, 'Use letters, numbers, periods, underscores, or hyphens.'),
  email: z.string().trim().max(254, 'Use at most 254 characters.')
    .pipe(z.email('Enter a valid email address.')),
  password: z.string().min(8, 'Use at least 8 characters.').max(128, 'Use at most 128 characters.'),
});

export const authUserSchema = z.object({
  id: z.number().int().positive(),
  username: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
});

export const sessionTokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegistrationValues = z.infer<typeof registrationSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
export type SessionTokens = z.infer<typeof sessionTokensSchema>;
