import { useLocale } from 'vuetify'

export function useVuetifyLocale() {
  const { current } = useLocale()

  function setVuetifyLocale(lang: string) {
    current.value = lang
  }

  return { setVuetifyLocale }
}
