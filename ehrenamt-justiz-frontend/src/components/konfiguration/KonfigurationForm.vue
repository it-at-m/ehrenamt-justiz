<template>
  <div>
    <v-form
      ref="form"
      v-model="formValid"
      :disabled="konfiguration.action === BEARBEIGUNGS_MODUS.DISPLAY_MODUS"
      @submit.prevent="speichern"
    >
      <v-row>
        <v-col>
          <p>{{ t("components.konfigurationForm.hint") }}</p>
        </v-col>
        <v-col class="text-right">
          <v-btn
            class="ml-auto mr-2"
            data-test="konfigurationform-abbrechen-button"
            :to="{ name: '/konfiguration/konfigurationindex' }"
            variant="text"
          >
            {{ t("components.konfigurationForm.buttons.abbrechen") }}
          </v-btn>
          <v-btn
            v-if="konfiguration.action === BEARBEIGUNGS_MODUS.EDIT_MODUS"
            class="mr-2"
            color="accent"
            data-test="konfigurationform-felderLeeren-button"
            @click="felderLeeren"
          >
            {{ t("components.konfigurationForm.buttons.felderLeeren") }}
          </v-btn>
          <v-btn
            v-if="konfiguration.action === BEARBEIGUNGS_MODUS.EDIT_MODUS"
            color="action"
            data-test="konfigurationform-speichern-button"
            :loading="isAnimation"
            type="submit"
          >
            {{ t("components.konfigurationForm.buttons.speichern") }}
          </v-btn>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="col">
          <v-select
            v-model="konfiguration.ehrenamtjustizart"
            autofocus
            data-test="konfigurationform-artehrenamtJustiz-select"
            density="compact"
            :items="ehrenamtJustizArt"
            :label="t('components.konfigurationForm.artEhrenamtJustiz')"
            persistent-placeholder
            :rules="[rules.required(t('composables.rules.required'))]"
            variant="outlined"
          />
        </v-col>
        <v-col class="col">
          <v-text-field
            v-model="konfiguration.bezeichnung"
            data-test="konfigurationform-bezeichnung-textfield"
            density="compact"
            :label="t('components.konfigurationForm.bezeichnung')"
            maxlength="255"
            persistent-placeholder
            variant="outlined"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col
          class="col"
          cols="6"
        >
          <v-text-field
            v-model="konfiguration.amtsperiodevon"
            data-test="konfigurationform-amtsperiodevon-textfield"
            density="compact"
            :label="t('components.konfigurationForm.amtsperiodeVon')"
            persistent-placeholder
            :rules="[rules.required(t('composables.rules.required'))]"
            type="date"
            variant="outlined"
          />
        </v-col>
        <v-col
          class="col"
          cols="6"
        >
          <v-text-field
            v-model="konfiguration.amtsperiodebis"
            data-test="konfigurationform-amtsperiodebis-textfield"
            density="compact"
            :label="t('components.konfigurationForm.amtsperiodeBis')"
            persistent-placeholder
            :rules="[rules.required(t('composables.rules.required'))]"
            type="date"
            variant="outlined"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col
          class="col"
          cols="6"
        >
          <v-text-field
            v-model="konfiguration.altervon"
            data-test="konfigurationform-mindestalter-textfield"
            density="compact"
            :label="t('components.konfigurationForm.mindestalter')"
            persistent-placeholder
            :rules="[
              rules.required(t('composables.rules.required')),
              rules.integer(t('composables.rules.numerisch')),
            ]"
            variant="outlined"
          />
        </v-col>
        <v-col
          class="col"
          cols="6"
        >
          <v-text-field
            v-model="konfiguration.alterbis"
            data-test="konfigurationform-hoechstalter-textfield"
            density="compact"
            :label="t('components.konfigurationForm.hoechstalter')"
            persistent-placeholder
            :rules="[
              rules.required(t('composables.rules.required')),
              rules.integer(t('composables.rules.numerisch')),
            ]"
            variant="outlined"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col class="col">
          <v-text-field
            v-model="konfiguration.staatsangehoerigkeit"
            data-test="konfigurationform-staatsangehoerigkeit-textfield"
            density="compact"
            :label="t('components.konfigurationForm.staatsangehoerigkeit')"
            persistent-placeholder
            :rules="[rules.required(t('composables.rules.required'))]"
            variant="outlined"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col class="col">
          <v-text-field
            v-model="konfiguration.wohnsitz"
            data-test="konfigurationform-wohnsitz-textfield"
            density="compact"
            :label="t('components.konfigurationForm.wohnsitz')"
            maxlength="255"
            persistent-placeholder
            :rules="[rules.required(t('composables.rules.required'))]"
            variant="outlined"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col class="col">
          <v-file-upload
            v-model="konfiguration.vorlageBestaetigungverfassungstreue_file"
            clearable
            data-test="konfigurationform-fileupload"
            :rules="[rules.required(t('composables.rules.required'))]"
            :show-size="true"
          >
            <template #default>
              <v-file-upload-dropzone
                data-test="konfigurationform-uploaddropzone"
                density="comfortable"
                :subtitle="t('components.konfigurationForm.dateiDurchsuchen')"
                :title="t('components.konfigurationForm.dateiAblegen')"
              />

              <v-file-upload-list class="upload-list">
                <template #default="{ files, onClickRemove }">
                  <v-file-upload-item
                    v-for="(file, index) in files"
                    :key="file.name"
                    clearable
                    :file="file"
                    show-size
                    @click="musterVerfassungstrueAnzeigen(file)"
                    @click:remove="onClickRemove(index)"
                  />
                </template>
              </v-file-upload-list>
            </template>
          </v-file-upload>
        </v-col>
      </v-row>
    </v-form>
  </div>
</template>

<script setup lang="ts">
import type KonfigurationFormData from "@/types/KonfigurationFormData";

import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRules } from "vuetify";
import {
  VBtn,
  VCol,
  VFileUpload,
  VFileUploadDropzone,
  VFileUploadItem,
  VFileUploadList,
  VForm,
  VRow,
  VSelect,
  VTextField,
} from "vuetify/components";

import { BEARBEIGUNGS_MODUS, STATUS_INDICATORS } from "@/Constants";
import { useSnackbarStore } from "@/stores/snackbar";

const props = defineProps<{
  modelValue: KonfigurationFormData;
  isAnimation: boolean;
}>();
const emits = defineEmits<{
  "update:modelValue": [v: KonfigurationFormData];
  save: [];
}>();
const rules = useRules();
const snackbarStore = useSnackbarStore();
const form = ref<VForm | null>(null);

const formValid = ref(false);

const ehrenamtJustizArt: string[] = ["VERWALTUNGSRICHTER", "SCHOEFFEN"];
const { t } = useI18n();

function felderLeeren(): void {
  konfiguration.value.ehrenamtjustizart = "";
  konfiguration.value.bezeichnung = "";
  konfiguration.value.amtsperiodevon = "";
  konfiguration.value.amtsperiodebis = "";
  konfiguration.value.altervon = 0;
  konfiguration.value.alterbis = 0;
  konfiguration.value.staatsangehoerigkeit = "";
  konfiguration.value.wohnsitz = "";
}

async function speichern(): Promise<void> {
  const result = await form.value?.validate();
  const valid = typeof result === "boolean" ? result : (result?.valid ?? false);
  if (!valid) {
    snackbarStore.push({
      color: STATUS_INDICATORS.ERROR,
      text: t("components.konfigurationForm.messages.fehler"),
    });
    return;
  }
  emits("save");
}

function musterVerfassungstrueAnzeigen(file: File) {
  const url = URL.createObjectURL(file);
  window.open(url, "_blank", "noopener,noreferrer");
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

const konfiguration = computed({
  get: () => props.modelValue,
  set: (v) => emits("update:modelValue", v),
});
</script>
