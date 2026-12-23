<template>
  <v-container fluid>
    <v-form
      ref="form"
      class="m-form m-form--default"
      @submit.prevent="nextStep"
    >
      <muc-callout type="info">
        <template #content>
          {{ t("mainView.info") }}
          <muc-link
            data-test="allgemeineinfo-abteilung-muclink"
            href="https://stadt.muenchen.de/service/info/hauptabteilung-ii-buergerangelegenheiten/1080614/"
            label="hier"
          />
        </template>
      </muc-callout>
      <muc-callout type="info">
        <template #header>{{
          t("mainView.datenschutzErklaerung.header")
        }}</template>
        <template #content>
          {{ t("mainView.datenschutzErklaerung.content1") }}
          <br /><br />
          {{ t("mainView.datenschutzErklaerung.content2") }}
          <br /><br />
          {{ t("mainView.datenschutzErklaerung.content3") }}
          <br />
          {{ t("mainView.datenschutzErklaerung.content4") }}
          <br />
          {{ t("mainView.datenschutzErklaerung.content5") }}
          <br /><br />
          {{ t("mainView.datenschutzErklaerung.content6") }}
          <muc-link
            data-test="allgemeineinfo-datenschutz-muclink"
            href="https://stadt.muenchen.de/infos/impressum-datenschutz.html#datenschutz"
            :label="t('mainView.datenschutzErklaerung.links.datenschutz')"
          />
          {{ t("mainView.datenschutzErklaerung.content7") }}
          <br /><br />
          <muc-link
            data-test="allgemeineinfo-elektronischekommunikation-muclink"
            href="https://stadt.muenchen.de/infos/elektronische-kommunikation.html"
            :label="
              t(
                'mainView.datenschutzErklaerung.links.elektronischeKommunikation'
              )
            "
          />
          <br /><br />
          {{ t("mainView.datenschutzErklaerung.content8") }}
        </template>
      </muc-callout>
      <muc-divider />
      <v-row class="button-row">
        <v-col
          class="button-wrapper"
          cols="2"
          lg="2"
          md="2"
          sm="2"
          xl="2"
        >
          <muc-button
            data-test="allgemeineinfo-weiter-button"
            type="submit"
            variant="primary"
          >
            {{ t("allgemeineInfo.buttons.weiter") }}
            <svg class="m-button__icon">
              <use href="#icon-arrow-right" />
            </svg>
          </muc-button>
        </v-col>
        <v-col
          class="button-wrapper"
          cols="10"
          lg="10"
          md="10"
          sm="10"
          xl="10"
        />
      </v-row>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import {
  MucButton,
  MucCallout,
  MucDivider,
  MucLink,
} from "@muenchen/muc-patternlab-vue";
import { useI18n } from "vue-i18n";
import { VCol, VContainer, VForm, VRow } from "vuetify/components";

const { t } = useI18n();
const emits = defineEmits<{
  next: [];
}>();
const nextStep = () => emits("next");
</script>
