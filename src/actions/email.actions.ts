'use server';

import { Resend } from 'resend';
import { EmailTemplate } from '@/components/emails/EmailTemplate';
import { whenOptions, whoOptions } from '@/features/landing/content';
import { callbackSchema, type CallbackInput } from '@/features/landing/schemas';
import { BUSINESS } from '@/lib/constants/business.constants';
import { env } from '@/lib/env';

type ActionResult = { success: true } | { success: false; error: string };

// Only works for the Resend account owner's own address. Set CONTACT_EMAIL_FROM
// to an address on the verified encouraginglives.co.uk domain for the live site.
const FALLBACK_FROM = 'Encouraging Lives website <onboarding@resend.dev>';

/**
 * Emails a call-back request to the Encouraging Lives inbox.
 * Not used on the GitHub Pages preview (static, no server): there,
 * next.config.ts swaps in email.actions.preview.ts. See README.
 */
export const sendCallbackRequest = async (
  input: CallbackInput
): Promise<ActionResult> => {
  const parsed = callbackSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: 'invalid' };

  const { who, name, phone, when, website } = parsed.data;
  // Honeypot filled in: pretend it worked so bots don't retry.
  if (website) return { success: true };

  if (!env.RESEND_API_KEY) {
    console.error(
      'Call-back form: RESEND_API_KEY is not set, request not sent.'
    );
    return { success: false, error: 'not-configured' };
  }

  const whoLabel =
    whoOptions.find((option) => option.value === who)?.label ?? who;
  const whenLabel =
    whenOptions.find((option) => option.value === when)?.label ?? when;

  try {
    const resend = new Resend(env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: env.CONTACT_EMAIL_FROM ?? FALLBACK_FROM,
      to: [env.CONTACT_EMAIL_TO ?? BUSINESS.email],
      subject: `Call-back request: ${name} (${whoLabel})`,
      react: EmailTemplate({
        heading: 'Call-back request from the website',
        rows: [
          { label: 'Who it is for', value: whoLabel },
          { label: 'Name', value: name },
          { label: 'Phone', value: phone },
          { label: 'Best time', value: whenLabel },
        ],
        footer: 'Please ring them back at the time they chose.',
      }),
    });

    if (error) {
      console.error('Call-back form: Resend error', error);
      return { success: false, error: 'send-failed' };
    }
    return { success: true };
  } catch (error) {
    console.error('Call-back form: unexpected error', error);
    return { success: false, error: 'send-failed' };
  }
};
