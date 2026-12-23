<template>
  <v-form
    ref="form"
    class="form"
    :disabled="bewerbung.action === BEARBEIGUNGS_MODUS.DISPLAY_MODUS"
    @submit.prevent="speichern"
  >
    <v-row>
      <v-col
        class="text-left"
        cols="4"
      >
        <div class="text-headline-small">
          {{
            bewerbung.status === PERSONENSTATUS.STATUS_VORSCHLAG
              ? t("components.bewerbungForm.header.vorschlag")
              : t("components.bewerbungForm.header.bewerbung")
          }}
          {{
            bewerbung.action === BEARBEIGUNGS_MODUS.EDIT_MODUS
              ? t("components.bewerbungForm.header.bearbeiten")
              : t("components.bewerbungForm.header.anzeigen")
          }}
        </div>
      </v-col>
      <v-col cols="2">
        <div
          v-if="bewerbung.ewo_auskunftssperre.length > 0"
          class="text-headline-small auskunftssperreDetail"
        >
          {{ t("components.bewerbungForm.header.auskunftssperre") }}
        </div>
      </v-col>
      <v-col
        class="text-right"
        cols="6"
      >
        <v-btn
          class="ml-auto mr-2"
          data-test="bewerbungform-abbruch-button"
          variant="text"
          @click="abbruch"
        >
          {{ t("components.bewerbungForm.buttons.abbrechen") }}
        </v-btn>
        <v-btn
          v-if="bewerbung.action === BEARBEIGUNGS_MODUS.EDIT_MODUS"
          class="mr-2"
          color="accent"
          data-test="bewerbungform-felderleeren-button"
          @click="felderLeeren"
        >
          {{ t("components.bewerbungForm.buttons.felderLeeren") }}
        </v-btn>
        <v-btn
          v-if="bewerbung.action === BEARBEIGUNGS_MODUS.EDIT_MODUS"
          color="action"
          data-test="bewerbungform-speichern-button"
          :loading="isAnimation"
          type="submit"
        >
          {{ t("components.bewerbungForm.buttons.speichern") }}
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="text-left">
        <v-checkbox
          v-if="
            bewerbung.action === BEARBEIGUNGS_MODUS.EDIT_MODUS &&
            AuthService.checkAuth('READ_EHRENAMTJUSTIZDATEN_AUSKUNFTSSPERRE', t)
          "
          v-model="bewerbung.validierungdeaktivieren"
          data-test="bewerbungform-validieren-checkbox"
          :label="t('components.bewerbungForm.header.validierungDeaktivieren')"
          @update:model-value="validieren"
        />
      </v-col>
    </v-row>
    <v-tabs v-model="active_tab">
      <v-tab
        data-test="bewerbungform-ewo-tab"
        value="ewo"
        >{{ t("components.bewerbungForm.tabs.ausEwo") }}</v-tab
      >
      <v-tab
        data-test="bewerbungform-bewerber-tab"
        value="bewerber"
        >{{ t("components.bewerbungForm.tabs.bewerberZusatzangaben") }}
      </v-tab>
      <v-tab
        data-test="bewerbungform-bestaetigungVerfassungstreue-tab"
        value="bestaetigungVerfassungstreue"
        >{{
          t("components.bewerbungForm.tabs.bestaetigungVerfassungstrue")
        }}</v-tab
      >
    </v-tabs>
    <v-tabs-window v-model="active_tab">
      <v-tabs-window-item
        eager
        style="padding: 1em"
        value="ewo"
      >
        <v-card>
          <v-card-text>
            <v-expansion-panels
              v-model="activeExpansionPanel"
              multiple
            >
              <v-expansion-panel
                data-test="bewerbungform-ewo-expansionpanel"
                :title="
                  t('components.bewerbungForm.tabEwo.expansionPanel.name')
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_vorname"
                        data-test="bewerbungform-vorname-textfield"
                        density="compact"
                        disabled
                        :label="t('components.bewerbungForm.tabEwo.vorname')"
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_familienname"
                        data-test="bewerbungform-familienname-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.familienname')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      v-show="
                        bewerbung.ewo_auskunftssperre.length == 0 ||
                        AuthService.checkAuth(
                          'READ_EHRENAMTJUSTIZDATEN_AUSKUNFTSSPERRE',
                          t
                        )
                      "
                      class="col"
                    >
                      <v-text-field
                        v-model="bewerbung.ewo_geburtsname"
                        data-test="bewerbungform-geburtsname-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.geburtsname')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
              <v-expansion-panel
                v-show="
                  bewerbung.ewo_auskunftssperre.length == 0 ||
                  AuthService.checkAuth(
                    'READ_EHRENAMTJUSTIZDATEN_AUSKUNFTSSPERRE',
                    t
                  )
                "
                data-test="bewerbungform-personenDaten-expansionpanel"
                :title="
                  t(
                    'components.bewerbungForm.tabEwo.expansionPanel.personenDaten'
                  )
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewoid"
                        data-test="bewerbungform-ordnungsmerkmal-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.ordnungsmerkmal')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_akademischergrad"
                        data-test="bewerbungform-akademischerGrad-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.akademischerGrad')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-select
                        v-model="bewerbung.ewo_geschlecht"
                        data-test="bewerbungform-geschlecht-select"
                        density="compact"
                        disabled
                        :items="geschlechtswerte"
                        :label="t('components.bewerbungForm.tabEwo.geschlecht')"
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_familienstand"
                        data-test="bewerbungform-familienStand-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.familienStand')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_geburtsdatum"
                        data-test="bewerbungform-geburtsdatum-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.geburtsdatum')
                        "
                        persistent-placeholder
                        :rules="
                          bewerbung.validierungdeaktivieren
                            ? [rules.required(t('composables.rules.required'))]
                            : [
                                rules.required(t('composables.rules.required')),
                                rules.birthDay!(
                                  konfiguration?.amtsperiodevon,
                                  konfiguration?.altervon,
                                  konfiguration?.alterbis,
                                  t('composables.rules.geburtsdatum', {
                                    alterVon: konfiguration?.altervon,
                                    alterBis: konfiguration?.alterbis,
                                  })
                                ),
                              ]
                        "
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_geburtsort"
                        data-test="bewerbungform-geburtsort-textfield"
                        density="compact"
                        disabled
                        :label="t('components.bewerbungForm.tabEwo.geburtsOrt')"
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_geburtsland"
                        data-test="bewerbungform-geburtsland-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.geburtsLand')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-textarea
                        v-model="bewerbung.ewo_staatsangehoerigkeit"
                        data-test="bewerbungform-staatsangehoerigkeit-textarea"
                        density="compact"
                        disabled
                        :label="
                          t(
                            'components.bewerbungForm.tabEwo.staatsangehoerigkeit'
                          )
                        "
                        persistent-placeholder
                        :rules="
                          bewerbung.validierungdeaktivieren
                            ? []
                            : [
                                rules.nationality!(
                                  konfiguration?.staatsangehoerigkeit,
                                  t('composables.rules.staatsangehoerigkeit', {
                                    staatsangehoerigkeitAusKonfiguration:
                                      konfiguration?.staatsangehoerigkeit,
                                  })
                                ),
                              ]
                        "
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <v-expansion-panel
                v-show="
                  bewerbung.ewo_auskunftssperre.length == 0 ||
                  AuthService.checkAuth(
                    'READ_EHRENAMTJUSTIZDATEN_AUSKUNFTSSPERRE',
                    t
                  )
                "
                data-test="bewerbungform-adresse-expansionpanel"
                :title="
                  t('components.bewerbungForm.tabEwo.expansionPanel.adresse')
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col
                      class="col"
                      cols="4"
                    >
                      <v-text-field
                        v-model="bewerbung.ewo_strasse"
                        data-test="bewerbungform-strasse-textfield"
                        density="compact"
                        disabled
                        :label="t('components.bewerbungForm.tabEwo.strasse')"
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col cols="8">
                      <v-row>
                        <v-col
                          class="col"
                          cols="3"
                        >
                          <v-text-field
                            v-model="bewerbung.ewo_hausnummer"
                            data-test="bewerbungform-hausnummer-textfield"
                            density="compact"
                            disabled
                            :label="
                              t('components.bewerbungForm.tabEwo.hausnummer')
                            "
                            persistent-placeholder
                            :rules="[
                              rules.required(t('composables.rules.required')),
                            ]"
                            variant="outlined"
                          />
                        </v-col>
                        <v-col
                          class="col"
                          cols="2"
                        >
                          <v-text-field
                            v-model="bewerbung.ewo_buchstabehausnummer"
                            data-test="bewerbungform-buchstabehausnummer-textfield"
                            density="compact"
                            disabled
                            :label="
                              t(
                                'components.bewerbungForm.tabEwo.buchstabeHausnummer'
                              )
                            "
                            persistent-placeholder
                            variant="outlined"
                          />
                        </v-col>
                        <v-col
                          class="col"
                          cols="2"
                        >
                          <v-text-field
                            v-model="bewerbung.ewo_appartmentnummer"
                            data-test="bewerbungform-appartmentnummer-textfield"
                            density="compact"
                            disabled
                            :label="
                              t(
                                'components.bewerbungForm.tabEwo.appartmentNummer'
                              )
                            "
                            persistent-placeholder
                            variant="outlined"
                          />
                        </v-col>
                        <v-col
                          class="col"
                          cols="2"
                        >
                          <v-text-field
                            v-model="bewerbung.ewo_stockwerk"
                            data-test="bewerbungform-stockwerk-textfield"
                            density="compact"
                            disabled
                            :label="
                              t('components.bewerbungForm.tabEwo.stockwerk')
                            "
                            persistent-placeholder
                            variant="outlined"
                          />
                        </v-col>
                        <v-col
                          class="col"
                          cols="2"
                        >
                          <v-text-field
                            v-model="bewerbung.ewo_teilnummerhausnummer"
                            data-test="bewerbungform-teilnummerhausnummer-textfield"
                            density="compact"
                            disabled
                            :label="
                              t(
                                'components.bewerbungForm.tabEwo.teilnummerHausnummer'
                              )
                            "
                            persistent-placeholder
                            variant="outlined"
                          />
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_adresszusatz"
                        data-test="bewerbungform-adresszusatz-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.adressZusatz')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_wohnungsgeber"
                        data-test="bewerbungform-wohnungsgeber-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.wohnungsgeber')
                        "
                        persistent-placeholder
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-select
                        v-model="bewerbung.ewo_wohnungsstatus"
                        data-test="bewerbungform-wohnungsstatus-select"
                        density="compact"
                        disabled
                        :items="WOHNUNGSSTATUS_ARTEN"
                        :label="
                          t('components.bewerbungForm.tabEwo.wohnungsstatus')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_postleitzahl"
                        data-test="bewerbungform-postleitzahl-textfield"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.postleitzahl')
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_ort"
                        data-test="bewerbungform-ort-textfield"
                        density="compact"
                        disabled
                        :label="t('components.bewerbungForm.tabEwo.ort')"
                        persistent-placeholder
                        :rules="
                          bewerbung.validierungdeaktivieren
                            ? [rules.required(t('composables.rules.required'))]
                            : [
                                rules.required(t('composables.rules.required')),
                                rules.placeOfResidence!(
                                  konfiguration?.wohnsitz,
                                  t('composables.rules.wohnsitz', {
                                    wohnsitzAusKonfiguration:
                                      konfiguration?.wohnsitz,
                                  })
                                ),
                              ]
                        "
                        variant="outlined"
                      />
                    </v-col>
                    <v-col class="col">
                      <v-text-field
                        v-model="bewerbung.ewo_inmuenchenseit"
                        data-test="bewerbungform-inmuenchenwohnhaftseit-textfield"
                        density="compact"
                        disabled
                        :label="
                          t(
                            'components.bewerbungForm.tabEwo.inMuenchenWohnhaftSeit'
                          )
                        "
                        persistent-placeholder
                        :rules="[
                          rules.required(t('composables.rules.required')),
                        ]"
                        type="date"
                        variant="outlined"
                      />
                    </v-col>
                  </v-row>
                </v-expansion-panel-text>
              </v-expansion-panel>
              <v-expansion-panel
                v-show="
                  bewerbung.ewo_auskunftssperre.length == 0 ||
                  AuthService.checkAuth(
                    'READ_EHRENAMTJUSTIZDATEN_AUSKUNFTSSPERRE',
                    t
                  )
                "
                data-test="bewerbungform-sonstiges-expansionpanel"
                :title="
                  t('components.bewerbungForm.tabEwo.expansionPanel.sonstiges')
                "
              >
                <v-expansion-panel-text>
                  <v-row>
                    <v-col class="col">
                      <v-textarea
                        v-if="
                          bewerbung.status != PERSONENSTATUS.STATUS_INERFASSUNG
                        "
                        v-model="bewerbung.ewo_konfliktfeld"
                        data-test="bewerbungform-konfliktfelder-textarea"
                        density="compact"
                        disabled
                        :label="
                          t('components.bewerbungForm.tabEwo.konfliktfelder')
                        "
                        persistent-placeholder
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
      <v-tabs-window-item
        eager
        style="padding: 1em"
        value="bewerber"
      >
        <v-card>
          <v-card-text>
            <v-row>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.derzeitausgeuebterberuf"
                  autofocus
                  data-test="bewerbungform-derzeitigerberuf-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.derzeitigerBeruf'
                    )
                  "
                  maxlength="255"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.arbeitgeber"
                  data-test="bewerbungform-arbeitgeber-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.arbeitgeber'
                    )
                  "
                  maxlength="255"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col class="col">
                <v-textarea
                  v-model="bewerbung.ausgeuebteehrenaemter"
                  auto-grow
                  clearable
                  data-test="bewerbungform-ausgeuebteehrenaemter-textarea"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.ausgeuebteEhrenaemter'
                    )
                  "
                  maxlength="4000"
                  persistent-placeholder
                  rows="2"
                  variant="outlined"
                  @keydown.ctrl.enter.prevent="handleKeydown"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.telefonnummer"
                  data-test="bewerbungform-telefonnummerprivat-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.telefonnummerPrivat'
                    )
                  "
                  maxlength="255"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.telefongesch"
                  data-test="bewerbungform-telefonnummerdienstlich-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.telefonnummerDienstlich'
                    )
                  "
                  maxlength="255"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.telefonmobil"
                  data-test="bewerbungform-telefonnummermobil-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.telefonnummerMobil'
                    )
                  "
                  maxlength="255"
                  persistent-placeholder
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.mailadresse"
                  data-test="bewerbungform-mailadresse-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.mailAdresse'
                    )
                  "
                  maxlength="150"
                  persistent-placeholder
                  :rules="[rules.email(t('composables.rules.mail'))]"
                  type="email"
                  variant="outlined"
                />
              </v-col>
              <v-col class="col">
                <v-text-field
                  v-model="bewerbung.bewerbungvom"
                  data-test="bewerbungform-bewerbungvom-textfeld"
                  density="compact"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.bewerbungVom'
                    )
                  "
                  persistent-placeholder
                  :rules="[rules.required(t('composables.rules.required'))]"
                  type="date"
                  variant="outlined"
                />
              </v-col>
              <v-col class="col">
                <v-select
                  v-model="bewerbung.status"
                  data-test="bewerbungform-status-select"
                  density="compact"
                  :items="statuswerte"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.status'
                    )
                  "
                  persistent-placeholder
                  :rules="[rules.required(t('composables.rules.required'))]"
                  variant="outlined"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col class="col">
                <v-checkbox
                  v-model="bewerbung.warbereitstaetigals"
                  data-test="bewerbungform-warbereitsalsverwaltungsrichtertaetig-checkbox"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.warBereitsAlsVerwaltungsrichterTaetig',
                      {
                        artEhrenamtJustiz: formattedEhrenamtjustizart(
                          t,
                          konfiguration?.ehrenamtjustizart,
                          1
                        ),
                      }
                    )
                  "
                />
              </v-col>
              <v-col class="col">
                <v-checkbox
                  v-model="bewerbung.warbereitstaetigalsvorvorperiode"
                  data-test="bewerbungform-warbereitsinvorperiodealsverwaltungsrichtertaetig-checkbox"
                  :label="
                    t(
                      'components.bewerbungForm.tabBewerberZusatzangaben.warBereitsInVorperiodeAlsVerwaltungsrichterTaetig',
                      {
                        artEhrenamtJustiz: formattedEhrenamtjustizart(
                          t,
                          konfiguration?.ehrenamtjustizart,
                          1
                        ),
                      }
                    )
                  "
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-tabs-window-item>
      <v-tabs-window-item
        eager
        style="padding: 1em"
        value="bestaetigungVerfassungstreue"
      >
        <v-card>
          <v-card-text>
            <v-row>
              <v-file-upload
                v-model="bewerbung.bestaetigungverfassungstreue_file"
                clearable
                data-test="bewerbungform-bestaetigungverfassungstreue-fileupload"
                :rules="[
                  rules.commitmentToTheConstitution!(
                    techKonfiguration?.bestaetigungVerfassungstreueMaxSize,
                    techKonfiguration?.bestaetigungVerfassungstreueFileExtension,
                    t('composables.rules.anhangZuGross', {
                      maxSize:
                        techKonfiguration?.bestaetigungVerfassungstreueMaxSize,
                    }),
                    t('composables.rules.anhangKeinGueltigeDateiendung', {
                      dateiTypen:
                        techKonfiguration?.bestaetigungVerfassungstreueFileExtension,
                    })
                  ),
                ]"
              >
                <template #default>
                  <v-file-upload-dropzone
                    data-test="bewerbungform-bestaetigungverfassungstreue-fileuploaddropzone"
                    density="comfortable"
                    :subtitle="
                      t(
                        'components.bewerbungForm.tabBestaetigungVerfassungstreue.dateiDurchsuchen'
                      )
                    "
                    :title="
                      t(
                        'components.bewerbungForm.tabBestaetigungVerfassungstreue.dateiAblegen'
                      )
                    "
                  />

                  <v-file-upload-list class="upload-list">
                    <template #default="{ files, onClickRemove }">
                      <v-file-upload-item
                        v-for="(file, index) in files"
                        :key="file.name"
                        clearable
                        :file="file"
                        show-size
                        @click="dateiVerfassungstrueHerunterladen(file)"
                        @click:remove="onClickRemove(index)"
                      />
                    </template>
                  </v-file-upload-list>
                </template>
              </v-file-upload>
            </v-row>
          </v-card-text>
        </v-card>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-form>
  <yes-no-dialog
    v-model="showDialog"
    :dialogtext="
      t('components.bewerbungForm.saveLeaveDialog.unsavedChangesDialogText')
    "
    :dialogtitle="
      t('components.bewerbungForm.saveLeaveDialog.unsavedChangesDialogTitle')
    "
    @no="abbruch"
    @yes="cancel"
  />
</template>
<script setup lang="ts">
import type BewerbungFormData from "@/types/BewerbungFormData";

import { computed, nextTick, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRules } from "vuetify";
import {
  VBtn,
  VCard,
  VCardText,
  VCheckbox,
  VCol,
  VExpansionPanel,
  VExpansionPanels,
  VExpansionPanelText,
  VFileUpload,
  VFileUploadDropzone,
  VFileUploadItem,
  VFileUploadList,
  VForm,
  VRow,
  VSelect,
  VTab,
  VTabs,
  VTabsWindow,
  VTabsWindowItem,
  VTextarea,
  VTextField,
} from "vuetify/components";

import AuthService from "@/apis/AuthService";
import YesNoDialog from "@/components/common/YesNoDialog.vue";
import { useSaveLeave } from "@/composables/useSaveLeave";
import {
  BEARBEIGUNGS_MODUS,
  PERSONENSTATUS,
  STATUS_INDICATORS,
  WOHNUNGSSTATUS_ARTEN,
} from "@/Constants";
import { useGlobalSettingsStore } from "@/stores/globalsettings";
import { useSnackbarStore } from "@/stores/snackbar";
import { formattedEhrenamtjustizart } from "@/tools/Helper";

const props = defineProps<{
  modelValue: BewerbungFormData;
  isAnimation: boolean;
}>();
const emits = defineEmits<{
  "update:modelValue": [v: BewerbungFormData];
  save: [];
  cancel: [];
}>();
const rules = useRules();
const globalSettingsStore = useGlobalSettingsStore();
const konfiguration = computed(() => globalSettingsStore.getKonfiguration);
const techKonfiguration = computed(
  () => globalSettingsStore.getTechnischeKonfiguration
);
const snackbarStore = useSnackbarStore();

const form = ref();

const activeExpansionPanel = ref([0, 1, 2, 3]);

const active_tab = ref("bewerber");

const { t } = useI18n();

const tab1: string[] = [
  t("components.bewerbungForm.tabEwo.familienname"),
  t("components.bewerbungForm.tabEwo.vorname"),
  t("components.bewerbungForm.tabEwo.geburtsname"),
  t("components.bewerbungForm.tabEwo.geburtsdatum"),
  t("components.bewerbungForm.tabEwo.geschlecht"),
  t("components.bewerbungForm.tabEwo.ordnungsmerkmal"),
  t("components.bewerbungForm.tabEwo.akademischerGrad"),
  t("components.bewerbungForm.tabEwo.geburtsOrt"),
  t("components.bewerbungForm.tabEwo.geburtsLand"),
  t("components.bewerbungForm.tabEwo.familienStand"),
  t("components.bewerbungForm.tabEwo.staatsangehoerigkeit"),
  t("components.bewerbungForm.tabEwo.konfliktfelder"),
  t("components.bewerbungForm.tabEwo.wohnungsgeber"),
  t("components.bewerbungForm.tabEwo.strasse"),
  t("components.bewerbungForm.tabEwo.hausnummer"),
  t("components.bewerbungForm.tabEwo.appartmentNummer"),
  t("components.bewerbungForm.tabEwo.buchstabeHausnummer"),
  t("components.bewerbungForm.tabEwo.stockwerk"),
  t("components.bewerbungForm.tabEwo.teilnummerHausnummer"),
  t("components.bewerbungForm.tabEwo.adressZusatz"),
  t("components.bewerbungForm.tabEwo.postleitzahl"),
  t("components.bewerbungForm.tabEwo.ort"),
  t("components.bewerbungForm.tabEwo.inMuenchenWohnhaftSeit"),
  t("components.bewerbungForm.tabEwo.wohnungsstatus"),
];

const tab2: string[] = [
  t("components.bewerbungForm.tabBestaetigungVerfassungstreue.dateiAblegen"),
];

const statuswerte: string[] = [
  PERSONENSTATUS.STATUS_BEWERBUNG,
  PERSONENSTATUS.STATUS_VORSCHLAG,
  PERSONENSTATUS.STATUS_KONFLIKT,
];

const geschlechtswerte: string[] = [
  "männlich",
  "weiblich",
  "divers",
  "unbekannt",
];

const abbruchOderSpeichern = ref(false);
const isDirty = computed(
  () =>
    props.modelValue.status == PERSONENSTATUS.STATUS_INERFASSUNG &&
    !abbruchOderSpeichern.value
);

const { cancel, showDialog } = useSaveLeave(isDirty);

function validieren(): void {
  form.value?.validate();
}

function abbruch(): void {
  abbruchOderSpeichern.value = true;
  emits("cancel");
}

function speichern(): void {
  form.value?.validate().then((validation: { valid: boolean }) => {
    if (!validation.valid) {
      snackbarStore.push({
        color: STATUS_INDICATORS.ERROR,
        text: t("components.bewerbungForm.speichern.errorMessage"),
      });
      setFocusAufFehler();
    } else {
      abbruchOderSpeichern.value = true;
      emits("save");
    }
  });
}
function dateiVerfassungstrueHerunterladen(file: File) {
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

function felderLeeren(): void {
  bewerbung.value.derzeitausgeuebterberuf = "";
  bewerbung.value.arbeitgeber = "";
  bewerbung.value.telefonnummer = "";
  bewerbung.value.telefongesch = "";
  bewerbung.value.telefonmobil = "";
  bewerbung.value.mailadresse = "";
  bewerbung.value.ausgeuebteehrenaemter = "";
  bewerbung.value.warbereitstaetigals = "false";
  bewerbung.value.warbereitstaetigalsvorvorperiode = "false";
}

function setFocusAufFehler() {
  const v_inputs = document.getElementsByClassName("v-input");

  for (const v_input of v_inputs) {
    const v_messages = v_input.getElementsByClassName("v-messages__message");

    // Element with: error
    if (v_messages.length > 0) {
      let istAufTab = 0;
      for (const value of tab1) {
        if (v_input.innerHTML.indexOf(value) > 0) {
          istAufTab = 1;
          break;
        }
      }

      for (const value of tab2) {
        if (v_input.innerHTML.indexOf(value) > 0) {
          istAufTab = 2;
          break;
        }
      }

      if (istAufTab == 1) {
        // Switch to tab "ewo":
        active_tab.value = "ewo";
      } else if (istAufTab == 2) {
        // Switch to tab "bestaetigungVerfassungstreue":
        active_tab.value = "bestaetigungVerfassungstreue";
      } else {
        // Switch to tab "bewerber" (default for unmatched fields):
        active_tab.value = "bewerber";
      }
      // Timeout 300, otherwise you will have to click on “Save” twice:
      setTimeout(() => {
        v_input.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "start",
        });
      }, 400);
      break;
    }
  }
}

function handleKeydown(e: KeyboardEvent): void {
  const textarea = e.target as HTMLTextAreaElement;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const value = bewerbung.value.ausgeuebteehrenaemter || "";

  bewerbung.value.ausgeuebteehrenaemter =
    value.substring(0, start) + "\n" + value.substring(end);

  // Use nextTick to ensure DOM update before setting cursor position
  nextTick(() => {
    textarea.selectionStart = textarea.selectionEnd = start + 1;
  });
}

const bewerbung = computed({
  get: () => props.modelValue,
  set: (v) => emits("update:modelValue", v),
});
</script>
<style>
/*Damit die Fehlermeldung bei den disabled-Felder auch rot angezeigt wird:*/
.v-input__details * {
  color: rgb(var(--v-theme-error)) !important;
  font-weight: bold !important;
}
</style>

<style scoped>
.scroll {
  overflow-y: scroll;
}
</style>
