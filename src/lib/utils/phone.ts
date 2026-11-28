// Phone links. Every call link dials the call-tracking
// number (site.callTrackingNumber) so calls from the website are attributed;
// the number SHOWN to visitors is always site.phoneNumber (the business line).
// Use phoneHref() for every href="tel:…" and site.phoneNumber for the text.
import type { SiteInfo } from "../../data/site";

export const toTelHref = (num?: string) => (num ? `tel:${num.replace(/[^\d+]/g, "")}` : undefined);

/** tel: link for any "call us" link or button: the tracking number when set. */
export function phoneHref(site: Pick<SiteInfo, "phoneNumber" | "callTrackingNumber">) {
  return toTelHref(site.callTrackingNumber || site.phoneNumber);
}

/** Rewrites tel: links inside rich-text content to the tracking number — except links
 *  whose visible text is ANOTHER business's number (e.g. referral ER clinics), which keep
 *  dialing that number. */
export function withTrackingPhone(html: string, site: Pick<SiteInfo, "phoneNumber" | "callTrackingNumber">) {
  const href = phoneHref(site);
  if (!href) return html;
  const own = (site.phoneNumber ?? "").replace(/\D/g, "").slice(-10);
  return html.replace(/(<a\b[^>]*?)href="tel:[^"]*"([^>]*>)([\s\S]*?)(<\/a>)/g, (m, a, b, inner, end) => {
    const shown = inner.replace(/<[^>]*>/g, "").match(/\(?\d{3}\)?[\s.-]*\d{3}[\s.-]*\d{4}/);
    const digits = shown ? shown[0].replace(/\D/g, "") : "";
    if (digits && own && digits !== own) return `${a}href="tel:+1${digits}"${b}${inner}${end}`;
    return `${a}href="${href}"${b}${inner}${end}`;
  });
}
