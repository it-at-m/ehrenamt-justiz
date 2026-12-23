<template>
  <v-form
    ref="form"
    class="form"
    :readonly="true"
    @submit.prevent="speichern"
  >
    <v-row>
      <v-col
        class="text-left"
        cols="4"
      >
        <div
          class="text-headline-small"
          style="margin-bottom: 1em"
        >
          {{ t("components.konflikteLoesenForm.header.konflikteLoesen") }}
        </div>
      </v-col>
      <v-col cols="3">
        <div
          v-if="konfliktloesenformdata.person_auskunftssperre.length > 0"
          class="text-headline-small auskunftssperreDetail"
        >
          {{ t("components.konflikteLoesenForm.header.auskunftssperre") }}
        </div>
      </v-col>
      <v-col
        class="text-right"
        cols="5"
      >
        <v-btn
          class="ml-auto mr-2"
          data-test="konflikteloesenform-abbrechen-button"
          :to="{ name: '/konflikte/konflikteindex' }"
          variant="text"
        >
          {{ t("components.konflikteLoesenForm.buttons.abbrechen") }}
        </v-btn>
        <v-btn
          class="mr-2"
          color="accent"
          data-test="konflikteloesenform-alleuebernehmen-button"
          :disabled="!konflikteVorhanden()"
          @click="alleUebernehmen"
        >
          {{ t("components.konflikteLoesenForm.buttons.alleUebernehmen") }}
        </v-btn>
        <v-btn
          color="action"
          data-test="konflikteloesenform-speichern-button"
          :disabled="konflikteVorhanden()"
          :loading="isSavingAnimation"
          type="submit"
        >
          {{ t("components.konflikteLoesenForm.buttons.speichern") }}
        </v-btn>
      </v-col>
    </v-row>

    <v-tabs v-model="active_tab">
      <v-tab
        data-test="konflikteloesenform-bewerberzusatzangaben-tab"
        value="bewerberZusatzangaben"
        >{{ t("components.konflikteLoesenForm.tab.bewerberZusatzangaben") }}
      </v-tab>
      <v-tab
        data-test="konflikteloesenform-datenausewouebernehmen-tab"
        value="datenAusEWOUebernehmen"
        >{{ t("components.konflikteLoesenForm.tab.datenAusEWOUebernehmen") }}
      </v-tab>
    </v-tabs>
    <v-tabs-window v-model="active_tab">
      <v-tabs-window-item
        eager
        style="padding: 1em"
        value="bewerberZusatzangaben"
      >
        <v-card>
          <v-card-text>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="
                    konfliktloesenformdata.person_derzeitausgeuebterberuf
                  "
                  data-test="konflikteloesenform-derzeitigerberuf-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t('components.konflikteLoesenForm.form.derzeitigerBeruf')
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_arbeitgeber"
                  data-test="konflikteloesenform-arbeitgeber-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="t('components.konflikteLoesenForm.form.arbeitgeber')"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_telefonnummer"
                  data-test="konflikteloesenform-telefonnummerprivat-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t('components.konflikteLoesenForm.form.telefonnummerPrivat')
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_telefongesch"
                  data-test="konflikteloesenform-telefonnummerdienstlich-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t(
                      'components.konflikteLoesenForm.form.telefonnummerDienstlich'
                    )
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_telefonmobil"
                  data-test="konflikteloesenform-telefonnummermobil-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t('components.konflikteLoesenForm.form.telefonnummerMobil')
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_mailadresse"
                  data-test="konflikteloesenform-mailadresse-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="t('components.konflikteLoesenForm.form.mailAdresse')"
                  persistent-placeholder
                  type="email"
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_ausgeuebteehrenaemter"
                  data-test="konflikteloesenform-ausgeuebteehrenaemter-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t(
                      'components.konflikteLoesenForm.form.ausgeuebteEhrenaemter'
                    )
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_onlinebewerbung"
                  data-test="konflikteloesenform-onlinebewerbung-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t('components.konflikteLoesenForm.form.onlineBewerbung')
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_neuervorschlag"
                  data-test="konflikteloesenform-neuervorschlag-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t('components.konflikteLoesenForm.form.neuerVorschlag')
                  "
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-checkbox
                  v-model="konfliktloesenformdata.person_warbereitstaetigals"
                  data-test="konflikteloesenform-warbereitsalsverwaltungsrichtertaetig-checkbox"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t(
                      'components.konflikteLoesenForm.form.warBereitsAlsVerwaltungsrichterTaetig',
                      {
                        artEhrenamtJustiz: formattedEhrenamtjustizart(
                          t,
                          useGlobalSettingsStore().getKonfiguration
                            ?.ehrenamtjustizart,
                          1
                        ),
                      }
                    )
                  "
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-checkbox
                  v-model="
                    konfliktloesenformdata.person_warbereitstaetigalsvorvorperiode
                  "
                  data-test="konflikteloesenform-warbereitsinvorperiodealsverwaltungsrichtertaetig-checkbox"
                  density="compact"
                  :hide-details="true"
                  :label="
                    t(
                      'components.konflikteLoesenForm.form.warBereitsInVorperiodeAlsVerwaltungsrichterTaetig',
                      {
                        artEhrenamtJustiz: formattedEhrenamtjustizart(
                          t,
                          useGlobalSettingsStore().getKonfiguration
                            ?.ehrenamtjustizart,
                          1
                        ),
                      }
                    )
                  "
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-text-field
                  v-model="konfliktloesenformdata.person_bewerbungvom"
                  data-test="konflikteloesenform-bewerbungvom-textfield"
                  density="compact"
                  :hide-details="true"
                  :label="t('components.konflikteLoesenForm.form.bewerbungVom')"
                  persistent-placeholder
                  type="date"
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col
                class="col"
                cols="5"
              >
                <v-select
                  v-model="konfliktloesenformdata.person_status"
                  data-test="konflikteloesenform-status-select"
                  density="compact"
                  :hide-details="true"
                  :items="BewerbungForm.statuswerte"
                  :label="t('components.konflikteLoesenForm.form.status')"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-tabs-window-item>
      <v-tabs-window-item
        eager
        style="padding: 1em"
        value="datenAusEWOUebernehmen"
      >
        <v-card>
          <v-card-text>
            <v-row>
              <v-col
                class="col"
                cols="6"
              >
                <span class="text-title-large"
                  >{{
                    t("components.konflikteLoesenForm.header.aktuelleDaten")
                  }}
                </span>
              </v-col>

              <v-col
                class="col"
                cols="5"
              >
                <span class="text-title-large"
                  >{{
                    t("components.konflikteLoesenForm.header.neueDatenAusEWO")
                  }}
                </span>
              </v-col>
            </v-row>
            <v-expansion-panels
              v-model="activeExpansionPanel"
              data-test="konflikteloesenform-expansionpanels"
              multiple
            >
              <v-expansion-panel
                data-test="konflikteloesenform-name-expansionpanel"
                :title="t('components.konflikteLoesenForm.expansionPanel.name')"
              >
                <v-expansion-panel-text>
                  <!-- As the label of the first field is only partially displayed -->
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_familienname"
                        data-test="konflikteloesenform-familienname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.familienname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.familienname'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(FAMILIENNAME)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-familienname-button"
                              :disabled="!isKonflikt(FAMILIENNAME)"
                              @click="konfliktLoesenFamilienname()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(FAMILIENNAME)"
                        v-model="konfliktloesenformdata.ewo_familienname"
                        data-test="konflikteloesenform-ewofamilienname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.familienname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_geburtsname"
                        data-test="konflikteloesenform-persongeburtsname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.geburtsname'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(GEBURTSNAME)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-persongeburtsname-button"
                              :disabled="!isKonflikt(GEBURTSNAME)"
                              @click="konfliktLoesenGeburtsname()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(GEBURTSNAME)"
                        v-model="konfliktloesenformdata.ewo_geburtsname"
                        data-test="konflikteloesenform-ewopersongeburtsname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_vorname"
                        data-test="konflikteloesenform-personvorname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.vorname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.vorname'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(VORNAME)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-personvorname-button"
                              :disabled="!isKonflikt(VORNAME)"
                              @click="konfliktLoesenVorname()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(VORNAME)"
                        v-model="konfliktloesenformdata.ewo_vorname"
                        data-test="konflikteloesenform-ewopersonvorname-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.vorname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
              <v-expansion-panel
                data-test="konflikteloesenform-personendaten-expansionpanel"
                :title="
                  t(
                    'components.konflikteLoesenForm.expansionPanel.personenDaten'
                  )
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_geburtsdatum"
                        data-test="konflikteloesenform-persongeburtsdatum-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsdatum')
                        "
                        persistent-placeholder
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.geburtsdatum'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(GEBURTSDATUM)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-persongeburtsdatum-button"
                              :disabled="!isKonflikt(GEBURTSDATUM)"
                              @click="konfliktLoesenGeburtsdatum()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(GEBURTSDATUM)"
                        v-model="konfliktloesenformdata.ewo_geburtsdatum"
                        data-test="konflikteloesenform-ewopersongeburtsdatum-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsdatum')
                        "
                        persistent-placeholder
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-select
                        v-model="konfliktloesenformdata.person_geschlecht"
                        data-test="konflikteloesenform-persongeschlecht-select"
                        density="compact"
                        :hide-details="true"
                        :items="BewerbungForm.geschlechtswerte"
                        :label="
                          t('components.konflikteLoesenForm.form.geschlecht')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.geschlecht'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(GESCHLECHT)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-persongeschlecht-button"
                              :disabled="!isKonflikt(GESCHLECHT)"
                              @click="konfliktLoesenGeschlecht()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-select
                        v-if="isKonfliktOriginal(GESCHLECHT)"
                        v-model="konfliktloesenformdata.ewo_geschlecht"
                        data-test="konflikteloesenform-ewopersongeschlecht-select"
                        density="compact"
                        :hide-details="true"
                        :items="BewerbungForm.geschlechtswerte"
                        :label="
                          t('components.konflikteLoesenForm.form.geschlecht')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_ewoid"
                        data-test="konflikteloesenform-ordnungsmerkmal-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.ordnungsmerkmal'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.ordnungsmerkmal'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(ORDNUNGSMERKMAL)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-ordnungsmerkmal-button"
                              :disabled="!isKonflikt(ORDNUNGSMERKMAL)"
                              @click="konfliktLoesenOrdnungsmerkmal()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(ORDNUNGSMERKMAL)"
                        v-model="konfliktloesenformdata.ewo_ewoid"
                        data-test="konflikteloesenform-ewoordnungsmerkmal-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.ordnungsmerkmal'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_akademischergrad"
                        data-test="konflikteloesenform-akademischergrad-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.akademischerGrad'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.akademischerGrad'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(AKADEMISCHERGRAD)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-akademischergrad-button"
                              :disabled="!isKonflikt(AKADEMISCHERGRAD)"
                              @click="konfliktLoesenAkademischergrad()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(AKADEMISCHERGRAD)"
                        v-model="konfliktloesenformdata.ewo_akademischergrad"
                        data-test="konflikteloesenform-ewoakademischergrad-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.akademischerGrad'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_geburtsort"
                        data-test="konflikteloesenform-geburtsort-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsOrt')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.geburtsOrt'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(GEBURTSORT)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-geburtsort-button"
                              :disabled="!isKonflikt(GEBURTSORT)"
                              @click="konfliktLoesenGeburtsort()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(GEBURTSORT)"
                        v-model="konfliktloesenformdata.ewo_geburtsort"
                        data-test="konflikteloesenform-ewogeburtsort-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsOrt')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_geburtsland"
                        data-test="konflikteloesenform-geburtsland-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsLand')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.geburtsLand'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(GEBURTSLAND)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-geburtsland-button"
                              :disabled="!isKonflikt(GEBURTSLAND)"
                              @click="konfliktLoesenGeburtsland()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(GEBURTSLAND)"
                        v-model="konfliktloesenformdata.ewo_geburtsland"
                        data-test="konflikteloesenform-ewogeburtsland-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.geburtsLand')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_familienstand"
                        data-test="konflikteloesenform-familienstand-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.familienStand')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.familienStand'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(FAMILIENSTAND)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-familienstand-button"
                              :disabled="!isKonflikt(FAMILIENSTAND)"
                              @click="konfliktLoesenFamilienstand()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(FAMILIENSTAND)"
                        v-model="konfliktloesenformdata.ewo_familienstand"
                        data-test="konflikteloesenform-ewofamilienstand-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.familienStand')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="
                          konfliktloesenformdata.person_staatsangehoerigkeit
                        "
                        data-test="konflikteloesenform-staatsangehoerigkeit-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.staatsangehoerigkeit'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.staatsangehoerigkeit'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(STAATSANGEHOERIGKEIT)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-staatsangehoerigkeit-button"
                              :disabled="!isKonflikt(STAATSANGEHOERIGKEIT)"
                              @click="konfliktLoesenStaatsangehoerigkeiten()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(STAATSANGEHOERIGKEIT)"
                        v-model="
                          konfliktloesenformdata.ewo_staatsangehoerigkeit
                        "
                        data-test="konflikteloesenform-ewostaatsangehoerigkeit-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.staatsangehoerigkeit'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
              <v-expansion-panel
                data-test="konflikteloesenform-adresse-expansionpanel"
                :title="
                  t('components.konflikteLoesenForm.expansionPanel.adresse')
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_wohnungsgeber"
                        data-test="konflikteloesenform-wohnungsgeber-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.wohnungsgeber')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.wohnungsgeber'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(WOHNUNGSGEBER)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-wohnungsgeber-button"
                              :disabled="!isKonflikt(WOHNUNGSGEBER)"
                              @click="konfliktLoesenWohnungsgeber()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(WOHNUNGSGEBER)"
                        v-model="konfliktloesenformdata.ewo_wohnungsgeber"
                        data-test="konflikteloesenform-ewowohnungsgeber-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.wohnungsgeber')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_strasse"
                        data-test="konflikteloesenform-strasse-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.strasse')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.strasse'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(STRASSE)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-strasse-button"
                              :disabled="!isKonflikt(STRASSE)"
                              @click="konfliktLoesenStrasse()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(STRASSE)"
                        v-model="konfliktloesenformdata.ewo_strasse"
                        data-test="konflikteloesenform-ewostrasse-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.strasse')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_hausnummer"
                        data-test="konflikteloesenform-hausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.hausnummer')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.hausnummer'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(HAUSNUMMER)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-hausnummer-button"
                              :disabled="!isKonflikt(HAUSNUMMER)"
                              @click="konfliktLoesenHausnummer()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(HAUSNUMMER)"
                        v-model="konfliktloesenformdata.ewo_hausnummer"
                        data-test="konflikteloesenform-ewohausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.hausnummer')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_appartmentnummer"
                        data-test="konflikteloesenform-appartmentnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.appartmentNummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.appartmentNummer'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(APPARTMENTNUMMER)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-appartmentnummer-button"
                              :disabled="!isKonflikt(APPARTMENTNUMMER)"
                              @click="konfliktLoesenAppartmentnummer()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(APPARTMENTNUMMER)"
                        v-model="konfliktloesenformdata.ewo_appartmentnummer"
                        data-test="konflikteloesenform-ewoappartmentnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.appartmentNummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="
                          konfliktloesenformdata.person_buchstabehausnummer
                        "
                        data-test="konflikteloesenform-buchstabehausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.buchstabeHausnummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.buchstabeHausnummer'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(BUCHSTABEHAUSNUMMER)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-buchstabehausnummer-button"
                              :disabled="!isKonflikt(BUCHSTABEHAUSNUMMER)"
                              @click="konfliktLoesenBuchstabehausnummer()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(BUCHSTABEHAUSNUMMER)"
                        v-model="konfliktloesenformdata.ewo_buchstabehausnummer"
                        data-test="konflikteloesenform-ewobuchstabehausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.buchstabeHausnummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_stockwerk"
                        data-test="konflikteloesenform-stockwerk-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.stockwerk')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.stockwerk'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(STOCKWERK)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-stockwerk-button"
                              :disabled="!isKonflikt(STOCKWERK)"
                              @click="konfliktLoesenStockwerk()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(STOCKWERK)"
                        v-model="konfliktloesenformdata.ewo_stockwerk"
                        data-test="konflikteloesenform-ewostockwerk-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.stockwerk')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="
                          konfliktloesenformdata.person_teilnummerhausnummer
                        "
                        data-test="konflikteloesenform-teilnummerhausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.teilnummerHausnummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.teilnummerHausnummer'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(TEILNUMMERHAUSNUMMER)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-teilnummerhausnummer-button"
                              :disabled="!isKonflikt(TEILNUMMERHAUSNUMMER)"
                              @click="konfliktLoesenTeilnummerhausnummer()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(TEILNUMMERHAUSNUMMER)"
                        v-model="
                          konfliktloesenformdata.ewo_teilnummerhausnummer
                        "
                        data-test="konflikteloesenform-ewoteilnummerhausnummer-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.teilnummerHausnummer'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_adresszusatz"
                        data-test="konflikteloesenform-adresszusatz-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.adressZusatz')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.adressZusatz'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(ADRESSZUSATZ)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-adresszusatz-button"
                              :disabled="!isKonflikt(ADRESSZUSATZ)"
                              @click="konfliktLoesenAdresszusatz()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(ADRESSZUSATZ)"
                        v-model="konfliktloesenformdata.ewo_adresszusatz"
                        data-test="konflikteloesenform-ewoadresszusatz-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.adressZusatz')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_postleitzahl"
                        data-test="konflikteloesenform-postleitzahl-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.postleitzahl')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.postleitzahl'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(POSTLEITZAHL)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-postleitzahl-button"
                              :disabled="!isKonflikt(POSTLEITZAHL)"
                              @click="konfliktLoesenPostleitzahl()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(POSTLEITZAHL)"
                        v-model="konfliktloesenformdata.ewo_postleitzahl"
                        data-test="konflikteloesenform-ewopostleitzahl-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t('components.konflikteLoesenForm.form.postleitzahl')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_ort"
                        data-test="konflikteloesenform-ort-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="t('components.konflikteLoesenForm.form.ort')"
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.ort'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(ORT)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-ort-button"
                              :disabled="!isKonflikt(ORT)"
                              @click="konfliktLoesenOrt()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(ORT)"
                        v-model="konfliktloesenformdata.ewo_ort"
                        data-test="konflikteloesenform-ewoort-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="t('components.konflikteLoesenForm.form.ort')"
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-select
                        v-model="konfliktloesenformdata.person_wohnungsstatus"
                        data-test="konflikteloesenform-wohnungsstatus-select"
                        density="compact"
                        :hide-details="true"
                        :items="WOHNUNGSSTATUS_ARTEN"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.wohnungsstatus'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.wohnungsstatus'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(WOHNUNGSSTATUS)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-wohnungsstatus-button"
                              :disabled="!isKonflikt(WOHNUNGSSTATUS)"
                              @click="konfliktLoesenWohnungsstatus()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-select
                        v-if="isKonfliktOriginal(WOHNUNGSSTATUS)"
                        v-model="konfliktloesenformdata.ewo_wohnungsstatus"
                        data-test="konflikteloesenform-ewowohnungsstatus-select"
                        density="compact"
                        :hide-details="true"
                        :items="WOHNUNGSSTATUS_ARTEN"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.wohnungsstatus'
                          )
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
              <v-expansion-panel
                data-test="konflikteloesenform-sonstiges-expansionpanel"
                :title="
                  t('components.konflikteLoesenForm.expansionPanel.sonstiges')
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-model="konfliktloesenformdata.person_inmuenchenseit"
                        data-test="konflikteloesenform-inmuenchenwohnhaftseit-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.inMuenchenWohnhaftSeit'
                          )
                        "
                        persistent-placeholder
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.inMuenchenWohnhaftSeit'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(INMUENCHENSEIT)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-inmuenchenwohnhaftseit-button"
                              :disabled="!isKonflikt(INMUENCHENSEIT)"
                              @click="konfliktLoesenInMuenchenseit()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-text-field
                        v-if="isKonfliktOriginal(INMUENCHENSEIT)"
                        v-model="konfliktloesenformdata.ewo_inmuenchenseit"
                        data-test="konflikteloesenform-ewoinmuenchenwohnhaftseit-textfield"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.inMuenchenWohnhaftSeit'
                          )
                        "
                        persistent-placeholder
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-textarea
                        v-model="konfliktloesenformdata.person_auskunftssperre"
                        data-test="konflikteloesenform-auskunftssperre-textarea"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.auskunftsSperre'
                          )
                        "
                        no-resize
                        persistent-placeholder
                        rows="2"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      class="col"
                      cols="1"
                    >
                      <v-tooltip
                        :text="
                          t(
                            'components.konflikteLoesenForm.buttons.datenAusEWOUebernehmen',
                            {
                              feldname: t(
                                'components.konflikteLoesenForm.form.auskunftsSperre'
                              ),
                            }
                          )
                        "
                      >
                        <template #activator="{ props }">
                          <span v-bind="props">
                            <v-btn
                              v-if="isKonfliktOriginal(AUSKUNFTSSPERRE)"
                              class="button-konflikt-loesen"
                              data-test="konflikteloesenform-auskunftssperre-button"
                              :disabled="!isKonflikt(AUSKUNFTSSPERRE)"
                              @click="konfliktLoesenAuskunftssperren()"
                            >
                              <v-icon :icon="mdiTransferLeft" />
                            </v-btn>
                          </span>
                        </template>
                      </v-tooltip>
                    </v-col>
                    <v-col
                      class="col"
                      cols="5"
                    >
                      <v-textarea
                        v-if="isKonfliktOriginal(AUSKUNFTSSPERRE)"
                        v-model="konfliktloesenformdata.ewo_auskunftssperre"
                        data-test="konflikteloesenform-ewoauskunftssperre-textarea"
                        density="compact"
                        :hide-details="true"
                        :label="
                          t(
                            'components.konflikteLoesenForm.form.auskunftsSperre'
                          )
                        "
                        no-resize
                        persistent-placeholder
                        rows="2"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-card-text>
        </v-card>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-form>
  <online-help-dialog-component
    :helptext="t('components.konflikteLoesenForm.onlineHelp')"
  />
</template>

<script lang="ts" setup>
import type KonfliktLoesenFormData from "@/types/KonfliktLoesenFormData";

import { mdiTransferLeft } from "@mdi/js";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import {
  VBtn,
  VCard,
  VCardText,
  VCheckbox,
  VCol,
  VExpansionPanel,
  VExpansionPanels,
  VExpansionPanelText,
  VForm,
  VIcon,
  VRow,
  VSelect,
  VTab,
  VTabs,
  VTabsWindow,
  VTabsWindowItem,
  VTextarea,
  VTextField,
  VTooltip,
} from "vuetify/components";

import BewerbungForm from "@/components/bewerbungen/BewerbungForm.vue";
import OnlineHelpDialogComponent from "@/components/online-help/OnlineHelpDialogComponent.vue";
import { STATUS_INDICATORS, WOHNUNGSSTATUS_ARTEN } from "@/Constants";
import { useGlobalSettingsStore } from "@/stores/globalsettings";
import { useSnackbarStore } from "@/stores/snackbar";
import { formattedEhrenamtjustizart } from "@/tools/Helper";

const props = defineProps<{
  modelValue: KonfliktLoesenFormData;
  isSavingAnimation: boolean;
}>();
const emits = defineEmits<{
  "update:modelValue": [v: KonfliktLoesenFormData];
  save: [];
}>();
const snackbarStore = useSnackbarStore();
const form = ref();

const activeExpansionPanel = ref<number[]>([]);

const active_tab = ref("datenAusEWOUebernehmen");

const FAMILIENNAME = "Familienname";
const GEBURTSNAME = "Geburtsname";
const VORNAME = "Vorname";
const GEBURTSDATUM = "Geburtsdatum";
const GESCHLECHT = "Geschlecht";
const ORDNUNGSMERKMAL = "Ordnungsmerkmal";
const AKADEMISCHERGRAD = "Akademischergrad";
const GEBURTSORT = "Geburtsort";
const GEBURTSLAND = "Geburtsland";
const FAMILIENSTAND = "Familienstand";
const STAATSANGEHOERIGKEIT = "Staatsangehoerigkeit";
const WOHNUNGSGEBER = "Wohnungsgeber";
const STRASSE = "Strasse";
const HAUSNUMMER = "Hausnummer";
const APPARTMENTNUMMER = "Appartmentnummer";
const BUCHSTABEHAUSNUMMER = "Buchstabehausnummer";
const STOCKWERK = "Stockwerk";
const TEILNUMMERHAUSNUMMER = "Teilnummerhausnummer";
const ADRESSZUSATZ = "Adresszusatz";
const POSTLEITZAHL = "Postleitzahl";
const ORT = "Ort";
const INMUENCHENSEIT = "Inmuenchenseit";
const WOHNUNGSSTATUS = "Wohnungsstatus";
const AUSKUNFTSSPERRE = "Auskunftssperre";
const KEINEEWODATEN =
  "Keine EWO-Daten gefunden. Evtl. verstorben oder verzogen?"; // Don't modify this text!!!
const { t } = useI18n();

onMounted(() => {
  if (isKonflikt(KEINEEWODATEN)) {
    snackbarStore.push({
      color: STATUS_INDICATORS.WARNING,
      text: t("components.konflikteLoesenForm.form.messages.keineEWODaten"),
    });
  }

  if (isKonflikts([FAMILIENNAME, GEBURTSNAME, VORNAME])) {
    // Namen
    activeExpansionPanel.value.push(0);
  }
  if (
    isKonflikts([
      GEBURTSDATUM,
      GESCHLECHT,
      ORDNUNGSMERKMAL,
      AKADEMISCHERGRAD,
      GEBURTSORT,
      GEBURTSLAND,
      FAMILIENSTAND,
      STAATSANGEHOERIGKEIT,
    ])
  ) {
    // Personendaten
    activeExpansionPanel.value.push(1);
  }
  if (
    isKonflikts([
      WOHNUNGSGEBER,
      STRASSE,
      HAUSNUMMER,
      APPARTMENTNUMMER,
      BUCHSTABEHAUSNUMMER,
      STOCKWERK,
      TEILNUMMERHAUSNUMMER,
      ADRESSZUSATZ,
      POSTLEITZAHL,
      ORT,
      WOHNUNGSSTATUS,
    ])
  ) {
    // Adresse
    activeExpansionPanel.value.push(2);
  }
  if (isKonflikts([INMUENCHENSEIT, AUSKUNFTSSPERRE])) {
    // Sonstiges
    activeExpansionPanel.value.push(3);
  }
});

const konfliktloesenformdata = computed({
  get: () => props.modelValue,
  set: (v) => emits("update:modelValue", v),
});

const konfliktfeld: string[] =
  konfliktloesenformdata.value.person_konfliktfeld.slice();

function speichern(): void {
  if (konflikteVorhanden()) {
    return;
  }

  form.value?.validate().then((validation: { valid: boolean }) => {
    if (!validation.valid) {
      snackbarStore.push({
        color: STATUS_INDICATORS.WARNING,
        text: t(
          "components.konflikteLoesenForm.form.messages.fehlerhafteEingabe"
        ),
      });
    } else {
      emits("save");
    }
  });
}

function isKonflikts(konfliktFelder: string[]): boolean {
  return konfliktFelder.some((konfliktFeld) => isKonflikt(konfliktFeld));
}

function isKonflikt(feldname: string): boolean {
  return (
    konfliktloesenformdata.value.person_konfliktfeld.indexOf(feldname) > -1
  );
}

function isKonfliktOriginal(feldname: string): boolean {
  return konfliktfeld.indexOf(feldname) > -1;
}

function removeKonflikt(feldname: string): void {
  const index = konfliktloesenformdata.value.person_konfliktfeld.indexOf(
    feldname,
    0
  );
  if (index > -1) {
    konfliktloesenformdata.value.person_konfliktfeld.splice(index, 1);
  }
}

// Resolve all conflicts
function alleUebernehmen(): void {
  konfliktLoesenFamilienname();
  konfliktLoesenGeburtsname();
  konfliktLoesenVorname();
  konfliktLoesenGeburtsdatum();
  konfliktLoesenGeschlecht();
  konfliktLoesenOrdnungsmerkmal();
  konfliktLoesenAkademischergrad();
  konfliktLoesenGeburtsort();
  konfliktLoesenGeburtsland();
  konfliktLoesenFamilienstand();
  konfliktLoesenStaatsangehoerigkeiten();
  konfliktLoesenWohnungsgeber();
  konfliktLoesenStrasse();
  konfliktLoesenHausnummer();
  konfliktLoesenAppartmentnummer();
  konfliktLoesenBuchstabehausnummer();
  konfliktLoesenStockwerk();
  konfliktLoesenTeilnummerhausnummer();
  konfliktLoesenAdresszusatz();
  konfliktLoesenPostleitzahl();
  konfliktLoesenOrt();
  konfliktLoesenInMuenchenseit();
  konfliktLoesenWohnungsstatus();
  konfliktLoesenAuskunftssperren();
  konfliktLoesenKeineEwoDaten();
}

// Resolve single conflict
function konfliktLoesenFamilienname() {
  if (!isKonflikt(FAMILIENNAME)) return;
  konfliktloesenformdata.value["person_familienname"] =
    konfliktloesenformdata.value["ewo_familienname"];
  removeKonflikt(FAMILIENNAME);
}

function konfliktLoesenGeburtsname() {
  if (!isKonflikt(GEBURTSNAME)) return;
  konfliktloesenformdata.value["person_geburtsname"] =
    konfliktloesenformdata.value["ewo_geburtsname"];
  removeKonflikt(GEBURTSNAME);
}

function konfliktLoesenVorname() {
  if (!isKonflikt(VORNAME)) return;
  konfliktloesenformdata.value["person_vorname"] =
    konfliktloesenformdata.value["ewo_vorname"];
  removeKonflikt(VORNAME);
}

function konfliktLoesenGeburtsdatum() {
  if (!isKonflikt(GEBURTSDATUM)) return;
  konfliktloesenformdata.value["person_geburtsdatum"] =
    konfliktloesenformdata.value["ewo_geburtsdatum"];
  removeKonflikt(GEBURTSDATUM);
}

function konfliktLoesenGeschlecht() {
  if (!isKonflikt(GESCHLECHT)) return;
  konfliktloesenformdata.value["person_geschlecht"] =
    konfliktloesenformdata.value["ewo_geschlecht"];
  removeKonflikt(GESCHLECHT);
}

function konfliktLoesenOrdnungsmerkmal() {
  if (!isKonflikt(ORDNUNGSMERKMAL)) return;
  konfliktloesenformdata.value["person_ewoid"] =
    konfliktloesenformdata.value["ewo_ewoid"];
  removeKonflikt(ORDNUNGSMERKMAL);
}

function konfliktLoesenAkademischergrad() {
  if (!isKonflikt(AKADEMISCHERGRAD)) return;
  konfliktloesenformdata.value["person_akademischergrad"] =
    konfliktloesenformdata.value["ewo_akademischergrad"];
  removeKonflikt(AKADEMISCHERGRAD);
}

function konfliktLoesenGeburtsort() {
  if (!isKonflikt(GEBURTSORT)) return;
  konfliktloesenformdata.value["person_geburtsort"] =
    konfliktloesenformdata.value["ewo_geburtsort"];
  removeKonflikt(GEBURTSORT);
}

function konfliktLoesenGeburtsland() {
  if (!isKonflikt(GEBURTSLAND)) return;
  konfliktloesenformdata.value["person_geburtsland"] =
    konfliktloesenformdata.value["ewo_geburtsland"];
  removeKonflikt(GEBURTSLAND);
}

function konfliktLoesenFamilienstand() {
  if (!isKonflikt(FAMILIENSTAND)) return;
  konfliktloesenformdata.value["person_familienstand"] =
    konfliktloesenformdata.value["ewo_familienstand"];
  removeKonflikt(FAMILIENSTAND);
}

function konfliktLoesenStaatsangehoerigkeiten() {
  if (!isKonflikt(STAATSANGEHOERIGKEIT)) return;
  konfliktloesenformdata.value["person_staatsangehoerigkeit"] =
    konfliktloesenformdata.value["ewo_staatsangehoerigkeit"];
  removeKonflikt(STAATSANGEHOERIGKEIT);
}

function konfliktLoesenWohnungsgeber() {
  if (!isKonflikt(WOHNUNGSGEBER)) return;
  konfliktloesenformdata.value["person_wohnungsgeber"] =
    konfliktloesenformdata.value["ewo_wohnungsgeber"];
  removeKonflikt(WOHNUNGSGEBER);
}

function konfliktLoesenStrasse() {
  if (!isKonflikt(STRASSE)) return;
  konfliktloesenformdata.value["person_strasse"] =
    konfliktloesenformdata.value["ewo_strasse"];
  removeKonflikt(STRASSE);
}

function konfliktLoesenHausnummer() {
  if (!isKonflikt(HAUSNUMMER)) return;
  konfliktloesenformdata.value["person_hausnummer"] =
    konfliktloesenformdata.value["ewo_hausnummer"];
  removeKonflikt(HAUSNUMMER);
}

function konfliktLoesenAppartmentnummer() {
  if (!isKonflikt(APPARTMENTNUMMER)) return;
  konfliktloesenformdata.value["person_appartmentnummer"] =
    konfliktloesenformdata.value["ewo_appartmentnummer"];
  removeKonflikt(APPARTMENTNUMMER);
}

function konfliktLoesenBuchstabehausnummer() {
  if (!isKonflikt(BUCHSTABEHAUSNUMMER)) return;
  konfliktloesenformdata.value["person_buchstabehausnummer"] =
    konfliktloesenformdata.value["ewo_buchstabehausnummer"];
  removeKonflikt(BUCHSTABEHAUSNUMMER);
}

function konfliktLoesenStockwerk() {
  if (!isKonflikt(STOCKWERK)) return;
  konfliktloesenformdata.value["person_stockwerk"] =
    konfliktloesenformdata.value["ewo_stockwerk"];
  removeKonflikt(STOCKWERK);
}

function konfliktLoesenTeilnummerhausnummer() {
  if (!isKonflikt(TEILNUMMERHAUSNUMMER)) return;
  konfliktloesenformdata.value["person_teilnummerhausnummer"] =
    konfliktloesenformdata.value["ewo_teilnummerhausnummer"];
  removeKonflikt(TEILNUMMERHAUSNUMMER);
}

function konfliktLoesenAdresszusatz() {
  if (!isKonflikt(ADRESSZUSATZ)) return;
  konfliktloesenformdata.value["person_adresszusatz"] =
    konfliktloesenformdata.value["ewo_adresszusatz"];
  removeKonflikt(ADRESSZUSATZ);
}

function konfliktLoesenPostleitzahl() {
  if (!isKonflikt(POSTLEITZAHL)) return;
  konfliktloesenformdata.value["person_postleitzahl"] =
    konfliktloesenformdata.value["ewo_postleitzahl"];
  removeKonflikt(POSTLEITZAHL);
}

function konfliktLoesenOrt() {
  if (!isKonflikt(ORT)) return;
  konfliktloesenformdata.value["person_ort"] =
    konfliktloesenformdata.value["ewo_ort"];
  removeKonflikt(ORT);
}

function konfliktLoesenInMuenchenseit() {
  if (!isKonflikt(INMUENCHENSEIT)) return;
  konfliktloesenformdata.value["person_inmuenchenseit"] =
    konfliktloesenformdata.value["ewo_inmuenchenseit"];
  removeKonflikt(INMUENCHENSEIT);
}

function konfliktLoesenWohnungsstatus() {
  if (!isKonflikt(WOHNUNGSSTATUS)) return;
  konfliktloesenformdata.value["person_wohnungsstatus"] =
    konfliktloesenformdata.value["ewo_wohnungsstatus"];
  removeKonflikt(WOHNUNGSSTATUS);
}

function konfliktLoesenAuskunftssperren() {
  if (!isKonflikt(AUSKUNFTSSPERRE)) return;
  konfliktloesenformdata.value["person_auskunftssperre"] =
    konfliktloesenformdata.value["ewo_auskunftssperre"];
  removeKonflikt(AUSKUNFTSSPERRE);
}

function konfliktLoesenKeineEwoDaten() {
  if (!isKonflikt(KEINEEWODATEN)) return;
  removeKonflikt(KEINEEWODATEN);
}

function konflikteVorhanden(): boolean {
  return konfliktloesenformdata.value.person_konfliktfeld.length > 0;
}
</script>

<style scoped>
.button-konflikt-loesen {
  color: white;
  background-color: red;
}
</style>
