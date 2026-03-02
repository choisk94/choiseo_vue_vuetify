import { useI18n } from 'vue-i18n'

export function useT() {
  return useI18n().t
}
