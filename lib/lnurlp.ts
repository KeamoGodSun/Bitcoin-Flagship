import { siteConfig } from '@/lib/config';

export const MIN_SENDABLE_MSATS = 1_000;
export const MAX_SENDABLE_MSATS = 100_000_000;

/**
 * LNURL-pay descriptor for the published Lightning address.
 *
 * The callback lives on our own domain and mints an invoice through the
 * configured provider. The endpoint is only truly live once the domain, DNS,
 * and provider are confirmed on the deployment.
 */
export function lnurlpDescriptor(baseUrl: string) {
  return {
    tag: 'payRequest',
    callback: `${baseUrl}/api/lnurlp/hello/callback`,
    minSendable: MIN_SENDABLE_MSATS,
    maxSendable: MAX_SENDABLE_MSATS,
    metadata: JSON.stringify([['text/plain', siteConfig.lightningAddress]]),
    commentAllowed: 160,
  };
}
