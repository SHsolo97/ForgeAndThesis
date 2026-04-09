import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

// ─── Types ───────────────────────────────────────────────────────────────────

interface OrderCreatedPayload {
  meta: {
    event_name: string
    custom_data?: Record<string, string>
    webhook_id: string
  }
  data: {
    id: string
    type: string
    attributes: {
      store_id: number
      identifier: string
      order_number: number
      user_name: string
      user_email: string
      currency: string
      currency_rate: string
      subtotal: number
      discount_total: number
      tax: number
      total: number
      subtotal_usd: number
      discount_total_usd: number
      tax_usd: number
      total_usd: number
      tax_name: string
      tax_rate: string
      status: string
      status_formatted: string
      refunded: boolean
      refunded_at: string | null
      subtotal_formatted: string
      discount_total_formatted: string
      tax_formatted: string
      total_formatted: string
      first_order_item: {
        id: number
        order_id: number
        product_id: number
        variant_id: number
        product_name: string
        variant_name: string
        price: number
        created_at: string
        updated_at: string
        test_mode: boolean
      }
      created_at: string
      updated_at: string
      test_mode: boolean
    }
  }
}

// ─── Signature Verification ───────────────────────────────────────────────────

function verifySignature(rawBody: string, signature: string, secret: string): boolean {
  const hmac = crypto.createHmac('sha256', secret)
  hmac.update(rawBody)
  const digest = hmac.digest('hex')
  return crypto.timingSafeEqual(Buffer.from(digest, 'hex'), Buffer.from(signature, 'hex'))
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
  const webhookSecret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET

  if (!webhookSecret) {
    console.error('[Webhook] LEMONSQUEEZY_WEBHOOK_SECRET is not set')
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  // Read raw body for signature verification
  const rawBody = await req.text()

  // Get signature from header
  const signature = req.headers.get('X-Signature') ?? req.headers.get('x-signature')

  if (!signature) {
    console.warn('[Webhook] Missing X-Signature header')
    return NextResponse.json({ error: 'Missing signature' }, { status: 401 })
  }

  // Verify HMAC signature
  let isValid = false
  try {
    isValid = verifySignature(rawBody, signature, webhookSecret)
  } catch (err) {
    console.error('[Webhook] Signature verification threw:', err)
    return NextResponse.json({ error: 'Invalid signature format' }, { status: 401 })
  }

  if (!isValid) {
    console.warn('[Webhook] Invalid signature')
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  // Parse the payload
  let payload: OrderCreatedPayload
  try {
    payload = JSON.parse(rawBody) as OrderCreatedPayload
  } catch {
    console.error('[Webhook] Failed to parse JSON body')
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const eventName = payload.meta?.event_name

  console.log(`[Webhook] Received event: ${eventName}`)

  // ── Handle Events ──────────────────────────────────────────────────────────

  switch (eventName) {
    case 'order_created': {
      const order = payload.data?.attributes

      if (!order) {
        console.error('[Webhook] order_created: missing data.attributes')
        return NextResponse.json({ error: 'Malformed payload' }, { status: 400 })
      }

      console.log(`[Webhook] New order #${order.order_number}`, {
        email: order.user_email,
        name: order.user_name,
        total: order.total_formatted,
        product: order.first_order_item?.product_name,
        variant: order.first_order_item?.variant_name,
        testMode: order.test_mode,
      })

      // TODO: Fulfillment logic goes here, e.g.:
      // - Send a confirmation email via Resend/Postmark
      // - Grant access to download
      // - Update a database record
      // - Trigger a delivery webhook

      break
    }

    case 'order_refunded': {
      const order = payload.data?.attributes
      console.log(`[Webhook] Order refunded #${order?.order_number}`, {
        email: order?.user_email,
        total: order?.total_formatted,
      })
      // TODO: Handle refund — revoke access, etc.
      break
    }

    case 'subscription_created':
    case 'subscription_updated':
    case 'subscription_cancelled': {
      console.log(`[Webhook] Subscription event: ${eventName}`)
      // TODO: Handle subscription events
      break
    }

    default: {
      console.log(`[Webhook] Unhandled event type: ${eventName}`)
    }
  }

  return NextResponse.json({ received: true }, { status: 200 })
}

// Reject non-POST methods
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
