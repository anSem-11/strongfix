import type { ApiLeadData } from './validation'

const TARIFF_LABELS: Record<string, string> = {
  single: 'Разовая диагностика — 3 000 ₽',
  subscription: 'Абонентское обслуживание',
  other: 'Другое / не уточнил',
}

export async function sendTelegramNotification(data: ApiLeadData): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.warn('[Telegram] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set — skipping')
    return
  }

  const lines = [
    '🔧 *Новая заявка StrongFix*',
    '',
    `👤 *Имя:* ${data.name}`,
    `📞 *Телефон:* ${data.phone}`,
    data.club ? `🏋️ *Клуб:* ${data.club}` : null,
    data.tariff ? `📋 *Тариф:* ${TARIFF_LABELS[data.tariff] ?? data.tariff}` : null,
    data.comment ? `💬 *Комментарий:* ${data.comment}` : null,
    '',
    `🕒 ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })} МСК`,
  ]
    .filter(Boolean)
    .join('\n')

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: lines,
      parse_mode: 'Markdown',
    }),
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Telegram API error ${res.status}: ${body}`)
  }
}
