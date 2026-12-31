import { NextRequest, NextResponse } from 'next/server';
import { createInvoice } from '@/lib/lightning/provider';
import { siteConfig } from '@/lib/config';
import { MAX_SENDABLE_MSATS, MIN_SENDABLE_MSATS } from '@/lib/lnurlp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'no-store',
};

function lnurlError(reason: string) {
  return NextResponse.json({ status: 'ERROR', reason }, { status: 200, headers: CORS });
}

export async function GET(request: NextRequest) {
  const amountMsats = Number(request.nextUrl.searchParams.get('amount'));

  if (!Number.isInteger(amountMsats) || amountMsats < MIN_SENDABLE_MSATS || amountMsats > MAX_SENDABLE_MSATS) {
    return lnurlError(`Amount must be an integer between ${MIN_SENDABLE_MSATS} and ${MAX_SENDABLE_MSATS} msats.`);
  }

  const amountSats = Math.floor(amountMsats / 1000);
  if (amountSats < 1) {
    return lnurlError('Amount must be at least 1 sat.');
  }

  const comment = (request.nextUrl.searchParams.get('comment') || '').trim().slice(0, 160);
  const memo = comment || `Tip to ${siteConfig.lightningAddress}`;

  try {
    const invoice = await createInvoice({ amountSats, memo, walletId: 'flagship' });
    return NextResponse.json(
      {
        pr: invoice.paymentRequest,
        routes: [],
      },
      { headers: CORS }
    );
  } catch (error) {
    console.error('[lnurlp] callback failed:', error);
    return lnurlError('Could not create an invoice. Try again shortly.');
  }
}
