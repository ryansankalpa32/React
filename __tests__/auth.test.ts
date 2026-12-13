import { loginSchema, registrationSchema } from '@/features/auth/authSchemas';

test('trims the username while preserving the password exactly', () => {
  expect(loginSchema.parse({ username: '  reader  ', password: '  valid password ' }))
    .toEqual({ username: 'reader', password: '  valid password ' });
  expect(loginSchema.safeParse({ username: '  ', password: '' }).success).toBe(false);
});

test('registration reports separate errors for an invalid email and short password', () => {
  const result = registrationSchema.safeParse({
    firstName: 'Sample',
    lastName: 'Reader',
    username: 'sample_reader',
    email: 'invalid email',
    password: 'short',
  });
  expect(result.success).toBe(false);
  if (!result.success) expect(result.error.issues.map((issue) => issue.path)).toEqual([['email'], ['password']]);
});
