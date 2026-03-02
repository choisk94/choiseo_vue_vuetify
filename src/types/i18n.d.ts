import 'vue-i18n'
import type { MessageSchema } from '@/plugins/i18n'

// vue-i18n 전역 타입 확장
declare module 'vue-i18n' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefineLocaleMessage extends MessageSchema {}
}
