import type { ApiLeadData } from './validation'

const TARIFF_LABELS: Record<string, string> = {
  single: 'Разовая диагностика — 3 000 ₽',
  subscription: 'Абонентское обслуживание',
  other: 'Другое / не уточнил',
}

export async function sendEmailNotification(data: ApiLeadData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEAD_EMAIL_TO ?? 'hello@strongfix.ru'
  const from = process.env.LEAD_EMAIL_FROM ?? 'site@strongfix.ru'

  if (!apiKey) {
    console.warn('[Email] RESEND_API_KEY not set — skipping')
    return
  }

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0B0B0F; color: #F5F5F5; padding: 32px; border-radius: 12px;">
      <div style="background: #C6FF3D; color: #0B0B0F; padding: 4px 12px; border-radius: 6px; display: inline-block; font-weight: 900; font-size: 14px; margin-bottom: 24px; letter-spacing: 2px;">
        STRONGFIX
      </div>
      <h1 style="font-size: 22px; font-weight: 900; margin: 0 0 24px; color: #F5F5F5;">Новая заявка с сайта</h1>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px; width: 140px;">Имя</td>
          <td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${data.name}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px;">Телефон</td>
          <td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${data.phone}</td>
        </tr>
        ${data.club ? `<tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px;">Клуб</td>
          <td style="padding: 8px 0; font-size: 14px;">${data.club}</td>
        </tr>` : ''}
        ${data.tariff ? `<tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px;">Тариф</td>
          <td style="padding: 8px 0; font-size: 14px;">${TARIFF_LABELS[data.tariff] ?? data.tariff}</td>
        </tr>` : ''}
        ${data.comment ? `<tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px; vertical-align: top;">Комментарий</td>
          <td style="padding: 8px 0; font-size: 14px;">${data.comment}</td>
        </tr>` : ''}
        <tr>
          <td style="padding: 8px 0; color: #A8A8B3; font-size: 14px;">Время</td>
          <td style="padding: 8px 0; font-size: 14px;">${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })} МСК</td>
        </tr>
      </table>
      <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #26262C; color: #A8A8B3; font-size: 12px;">
        Это автоматическое письмо от сайта strongfix.ru
      </div>
    </div>
  `

  const { Resend } = await import('resend')
  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from: `StrongFix <${from}>`,
    to: [to],
    subject: `Новая заявка: ${data.name} — ${data.phone}`,
    html,
  })

  if (error) {
    throw new Error(`Resend error: ${JSON.stringify(error)}`)
  }
}
