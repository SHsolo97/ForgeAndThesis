'use server'

import { redirect } from 'next/navigation'

export async function purchaseProduct(variantId: number, productName: string): Promise<void> {
  const apiKey = process.env.LEMONSQUEEZY_API_KEY
  const storeId = process.env.LEMONSQUEEZY_STORE_ID

  if (!apiKey || !storeId) {
    throw new Error(
      'LemonSqueezy is not configured. Set LEMONSQUEEZY_API_KEY and LEMONSQUEEZY_STORE_ID in your .env file.'
    )
  }

  const { lemonSqueezySetup, createCheckout } = await import('@lemonsqueezy/lemonsqueezy.js')

  lemonSqueezySetup({ apiKey })

  const checkout = await createCheckout(storeId, variantId, {
    checkoutOptions: {
      embed: false,
      media: true,
      logo: true,
    },
    checkoutData: {
      custom: {
        product_name: productName,
      },
    },
    productOptions: {
      redirectUrl: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/thank-you`,
    },
    expiresAt: null,
    preview: false,
  })

  const checkoutUrl = checkout.data?.data.attributes.url

  if (!checkoutUrl) {
    throw new Error('Failed to create checkout session. Please try again.')
  }

  redirect(checkoutUrl)
}
