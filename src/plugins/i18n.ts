import { createI18n } from 'vue-i18n'

import ko from '@/locales/ko.json'
import en from '@/locales/en.json'

export type MessageSchema = typeof ko
export type AvailableLocales = 'ko' | 'en'
const savedLang = localStorage.getItem('lang') || 'en'

export const i18n = createI18n<[MessageSchema], AvailableLocales>({
  legacy: false,
  locale: savedLang,
  globalInjection: true,
  fallbackLocale: 'en',
  messages: {
    ko,
    en,
  },
})
