import { z } from 'zod';

export const WHO_VALUES = ['me', 'loved-one', 'referral'] as const;
export type Who = (typeof WHO_VALUES)[number];

export const WHEN_VALUES = ['morning', 'afternoon', 'evening'] as const;
export type When = (typeof WHEN_VALUES)[number];

/** UK numbers: 0 or +44 then 9–10 more digits. Spaces, dashes and brackets are ignored. */
const UK_PHONE = /^(?:\+44|0044|0)\d{9,10}$/;

export const callbackSchema = z.object({
  who: z.enum(WHO_VALUES),
  name: z
    .string()
    .trim()
    .min(1, 'Please tell us your name')
    .max(100, 'Please keep your name under 100 characters'),
  phone: z
    .string()
    .trim()
    .min(1, 'Please add a phone number so we can call you')
    .refine(
      (value) => UK_PHONE.test(value.replace(/[\s()-]/g, '')),
      'Please check the number, e.g. 07123 456789'
    ),
  when: z.enum(WHEN_VALUES),
  // Hidden from people. Bots fill it in, so anything here means spam.
  website: z.string().max(0).optional(),
});

export type CallbackInput = z.input<typeof callbackSchema>;
export type CallbackValues = z.output<typeof callbackSchema>;
