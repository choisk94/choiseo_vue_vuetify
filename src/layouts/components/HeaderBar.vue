<template>
  <v-app-bar class="app-bar-wrapper" :elevation="1">
    <template v-slot:prepend>
      <v-app-bar-nav-icon></v-app-bar-nav-icon>
    </template>

    <v-app-bar-title class="text-title-small">{{
      $t("message.header_title")
    }}</v-app-bar-title>

    <template v-slot:append>
      <!-- 다국어 설정 버튼 -->
      <v-menu location="bottom end">
        <template #activator="{ props }">
          <v-tooltip
            location="bottom"
            :content-props="{ style: 'z-index: 3000' }"
            :text="$t('word.language')"
          >
            <template #activator="{ props: tooltipProps }">
              <v-btn icon variant="text" v-bind="{ ...props, ...tooltipProps }">
                <v-icon>mdi-translate</v-icon>
              </v-btn>
            </template>
          </v-tooltip>
        </template>
        <v-list min-width="220">
          <v-list-item
            v-for="lang in languages"
            :key="lang.code"
            :active="locale === lang.code"
            @click="changeLanguage(lang.code)"
          >
            <template #prepend> </template>

            <v-list-item-title>
              {{ $t(lang.labelKey) }}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
  </v-app-bar>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { languages } from "@/constant/common";
import { useVuetifyLocale } from "@/composables/useVuetifyLocale";
const { locale } = useI18n();
const { setVuetifyLocale } = useVuetifyLocale();

function changeLanguage(lang: string) {
  locale.value = lang;
  localStorage.setItem("lang", lang);
  setVuetifyLocale(lang);
}
</script>

<style scoped></style>
