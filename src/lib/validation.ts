import { z } from 'zod'

export const leadSchema = z.object({
  name: z.string().min(2, 'Введите имя').max(100),
  phone: z
    .string()
    .min(10, 'Введите корректный номер телефона')
    .regex(/^\+7\s?\(?\d{3}\)?\s?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/, 'Формат: +7 (999) 123-45-67'),
  club: z.string().max(200).optional(),
  tariff: z.enum(['single', 'subscription', 'other']).optional(),
  comment: z.string().max(1000).optional(),
  privacy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие на обработку данных' }),
  }),
  // honeypot — должно быть пустым
  website: z.string().max(0).optional(),
  // время заполнения — минимум 2 секунды
  _startTime: z.number().optional(),
})

export type LeadFormData = z.infer<typeof leadSchema>

export const apiLeadSchema = leadSchema.omit({ privacy: true })
export type ApiLeadData = z.infer<typeof apiLeadSchema>
