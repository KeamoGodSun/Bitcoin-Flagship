import { NextResponse } from 'next/server';
import { siteConfig } from '@/lib/config';
import { lnurlpDescriptor } from '@/lib/lnurlp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * LNURL-pay descriptor for hello@bitcoinflagship.com.
 *
 * The middleware rewrites /.well-known/lnurlp/hello to this route, because
 * Next.js ignores dot-prefixed folders inside app/. The endpoint is
 * well-formed, but only live once the domain, DNS, and provider are confirmed
 * on the deployment.
 */
export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return NextResponse.json(lnurlpDescriptor(baseUrl), {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
