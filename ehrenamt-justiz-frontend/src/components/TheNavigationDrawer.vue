<template>
  <v-navigation-drawer v-model="showDrawer">
    <v-list>
      <v-list-item
        :title="t('app.navigation.getStarted')"
        :to="{ name: '/getstarted' }"
      />
      <v-list-item
        :disabled="
          !user ||
          !user.authorities.includes('READ_EWOBUERGER') ||
          !globalSettingsStore.getKonfiguration
        "
        :title="t('app.navigation.bewerbungErstellen')"
        :to="{ name: '/ewobuerger/ewobuergercreate' }"
      />
      <v-list-item
        :disabled="
          !user ||
          !user.authorities.includes('READ_EHRENAMTJUSTIZDATEN') ||
          !globalSettingsStore.getKonfiguration
        "
        :title="t('app.navigation.bewerbungen')"
        :to="{ name: '/bewerbungen/bewerbungenindex' }"
      />
      <v-list-item
        :disabled="
          !user ||
          !user.authorities.includes('READ_EHRENAMTJUSTIZDATEN') ||
          !globalSettingsStore.getKonfiguration
        "
        :title="t('app.navigation.konflikte')"
        :to="{ name: '/konflikte/konflikteindex' }"
      />
      <v-list-item
        :disabled="
          !user || !user.authorities.includes('READ_EHRENAMTJUSTIZDATEN')
        "
        :title="t('app.navigation.vorschlaege')"
        :to="{ name: '/vorschlaege/vorschlaegeindex' }"
      />
      <v-list-item
        :disabled="!user || !user.authorities.includes('READ_KONFIGURATION')"
        :title="t('app.navigation.konfigurationen')"
        :to="{ name: '/konfiguration/konfigurationindex' }"
      />
    </v-list>
  </v-navigation-drawer>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { VList, VListItem, VNavigationDrawer } from "vuetify/components";

import { useGlobalSettingsStore } from "@/stores/globalsettings";
import { useUserInfoStore } from "@/stores/userinfo";

const showDrawer = defineModel<boolean>({ required: true });
const userInfoStore = useUserInfoStore();
const { t } = useI18n();
const globalSettingsStore = useGlobalSettingsStore();
const user = computed(() => userInfoStore.userInfo);
</script>
