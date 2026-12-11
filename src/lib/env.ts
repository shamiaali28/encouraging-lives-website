import { z } from 'zod';
import 'dotenv/config';

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === '' ? undefined : value),
    schema.optional()
  );

const envSchema = z.object({
  // Defaults to the GitHub Pages preview (see site.constants.ts).
  NEXT_PUBLIC_URL: optional(z.url('NEXT_PUBLIC_URL must be a valid URL')),
  // Call-back form email (Resend). Optional so the site still builds without them.
  RESEND_API_KEY: optional(z.string()),
  // Where call-back requests go. Defaults to info@encouraginglives.co.uk.
  CONTACT_EMAIL_TO: optional(
    z.email('CONTACT_EMAIL_TO must be a valid email address')
  ),
  // Sender, e.g. "Encouraging Lives website <website@encouraginglives.co.uk>".
  // The domain must be verified in Resend.
  CONTACT_EMAIL_FROM: optional(z.string()),
});

type Env = z.infer<typeof envSchema>;

export const validateEnv = (): Env => {
  const result = envSchema.safeParse(process.env);
  if (result.success) return result.data;

  console.error('\n❌ Environment variable validation failed:\n');
  result.error.issues.forEach((issue) => {
    console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
  });
  console.error('\n💡 Check .env.local against .env.example.\n');
  process.exit(1);
};

export const env = validateEnv();
