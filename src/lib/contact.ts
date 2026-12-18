import { SITE } from '../config/site';

let hasWarnedWhatsappPlaceholder = false;

export function checkDevWhatsappConfig(): void {
  if (
    import.meta.env.DEV &&
    !hasWarnedWhatsappPlaceholder &&
    SITE.whatsappNumber.toUpperCase().includes('X')
  ) {
    hasWarnedWhatsappPlaceholder = true;
    console.warn(
      '[NEXAVORA] SITE.whatsappNumber in src/config/site.ts still contains "X" ("' +
        SITE.whatsappNumber +
        '"). Update it with your actual digits-only WhatsApp number (e.g. "916002232640") before going live.'
    );
  }
}

// Trigger dev-only check once on import
checkDevWhatsappConfig();

/**
 * Builds a WhatsApp click-to-chat URL with a prefilled message.
 */
export function whatsappLink(message: string): string {
  checkDevWhatsappConfig();
  const cleanedNumber = SITE.whatsappNumber.replace(/[\s+\-()]/g, '').trim();
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanedNumber}?text=${encoded}`;
}

/**
 * Builds a Telegram direct link with a prefilled message.
 * Returns an empty string if SITE.telegramUsername is empty.
 */
export function telegramLink(message: string): string {
  const username = SITE.telegramUsername.replace(/^@/, '').trim();
  if (!username) return '';
  return `https://t.me/${encodeURIComponent(username)}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a mailto link with subject and prefilled body.
 */
export function mailtoLink(subject: string, body: string): string {
  const email = SITE.email.trim();
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a tel: href from SITE.phone.
 */
export function phoneHref(): string {
  return `tel:${SITE.phone.replace(/[^\d+]/g, '')}`;
}
