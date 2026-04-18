import { NextRequest, NextResponse } from 'next/server'
import { apiLeadSchema } from '@/lib/validation'
import { sendTelegramNotification } from '@/lib/telegram'
import { sendEmailNotification } from '@/lib/email'

// In-memory rate limiter: { ip -> [timestamps] }
const rateLimitMap = new Map<string, number[]>()
const RATE_LIMIT = 5    // max requests
const WINDOW_MS = 10 * 60 * 1000 // 10 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (timestamps.length >= RATE_LIMIT) return true
  rateLimitMap.set(ip, [...timestamps, now])
  return false
}

function getIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    '0.0.0.0'
  )
}

export async function POST(req: NextRequest) {
  const ip = getIp(req)

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Слишком много заявок. Попробуйте позже.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  const result = apiLeadSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { ok: false, error: result.error.issues[0]?.message ?? 'Validation error' },
      { status: 422 },
    )
  }

  const data = result.data

  // Fire notifications in parallel — one failure doesn't block the other
  const [telegramResult, emailResult] = await Promise.allSettled([
    sendTelegramNotification(data),
    sendEmailNotification(data),
  ])

  if (telegramResult.status === 'rejected') {
    console.error('[lead] Telegram failed:', telegramResult.reason)
  }
  if (emailResult.status === 'rejected') {
    console.error('[lead] Email failed:', emailResult.reason)
  }

  // Return ok if at least one channel succeeded (or no channels configured)
  const bothFailed =
    telegramResult.status === 'rejected' && emailResult.status === 'rejected'

  // If both configured channels failed — return error
  const hasTelegram = !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID)
  const hasEmail = !!process.env.RESEND_API_KEY

  if ((hasTelegram || hasEmail) && bothFailed) {
    return NextResponse.json(
      { ok: false, error: 'Не удалось отправить заявку. Позвоните нам напрямую.' },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true })
}
