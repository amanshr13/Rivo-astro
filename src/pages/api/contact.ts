import type { APIRoute } from 'astro'

export const prerender = false

export const POST: APIRoute = async ({ request }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })

  try {
    const body = await request.json()
    const { name, company, email, message, phone } = body as Record<string, string>

    if (!name?.trim() || !company?.trim() || !email?.trim() || !message?.trim()) {
      return json(
        { success: false, message: 'Name, company, email, and message are required.' },
        400,
      )
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRe.test(email)) {
      return json(
        { success: false, message: 'Please enter a valid email address.' },
        400,
      )
    }

    console.log('[RIVO CONTACT]', {
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone?.trim() ?? '',
      message: message.trim(),
      timestamp: new Date().toISOString(),
    })

    return json({ success: true, message: 'Thank you. We will be in touch within 24 hours.' })
  } catch (err) {
    console.error('[RIVO CONTACT ERROR]', err)
    return json({ success: false, message: 'Something went wrong. Please try again.' }, 500)
  }
}
