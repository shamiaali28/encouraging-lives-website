import type { CallbackInput } from '@/features/landing/schemas';

type ActionResult = { success: true } | { success: false; error: string };

/**
 * Stand-in for email.actions.ts on the GitHub Pages preview, which is a static
 * export and can't run server actions. next.config.ts swaps it in only when
 * GITHUB_PAGES=true. The form shows "this is a preview, please call" instead.
 */
export const sendCallbackRequest = async (
  input: CallbackInput
): Promise<ActionResult> => {
  void input;
  return { success: false, error: 'preview' };
};
