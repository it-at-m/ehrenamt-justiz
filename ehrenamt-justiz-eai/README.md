# Residents registration EAI (Enterprise application integration)

The Residents registration EAI has the task of determining personal data from the residents' registration system (e.g. first name, surname, address). The EAI is used in the core application, the online application and the residents registration change service. This EAI is used to decouple the interface to the residents' registration system from the application Ehrenamt-Jusitz. In its current state, the interface provides a connection to the EWO system of the AKDB (Anstalt für Kommunale Datenverarbeitung in Bayern). If a different connection is required for a different system, this EAI must be adapted. Two requests are supported:

| Requestname | Params | Response |
| ------------- | ------------- | ------------- |
| ewosuche  | vorname (first name), nachname (surname), geburtsdatum (date of birth) | personal data e.g. first name, surname and adress |
| ewosuchemitom | OM (id of personal data) | personal data e.g. first name, surname and adress |

Response Data in detail:

| name | datatype | example |
| ------------- | ------------- | ------------- |
| familienname | string | König |
| familiennameZusatz | string | |
| geburtsname | string | |
| geburtsnameZusatz | string | |
| vorname | string | Christopher |
| geburtsdatum | java.time.LocalDate | 1940-03-10 |
| geschlecht | enum Geschlecht {MAENNLICH("maennlich"), WEIBLICH("weiblich"), DIVERS("divers"), UNBEKANNT("unbekannt")} | |
| ordnungsmerkmal | string | 4711 |
| akademischerGrad | string | |
| geburtsort | string | München |
| geburtsland | string | Deutschland |
| familienstand | string | VH |
| staatsangehoerigkeit | java.util.List<String> | ["deutsch"] |
| wohnungsgeber | string | |
| strasse | string | Ludwigstr. |
| hausnummer | string  | 13 |
| appartmentnummer | string | |
| buchstabeHausnummer | string | |
| stockwerk | string | |
| teilnummerHausnummer | string | |
| zusatz | string | |
| konfliktFelder  | java.util.List<String>  | ["strasse", "hausnummer"] |
| postleitzahl | string | 80634 |
| ort | string | München |
| inMuenchenSeit | java.time.LocalDate | 1940-03-10 |
| wohnungsstatus | enum Wohnungsstatus {HAUPTWOHNUNG("hauptwohnung"), NEBENWOHNUNG("nebenwohnuung")} | Hauptwohnung |

The API ist definied here:

[API](https://github.com/it-at-m/ehrenamt-justiz/tree/main/ehrenamt-justiz-api/src/main/java/de/muenchen/ehrenamtjustiz/api)

## Configuration

Some important Configuration of this EAI in application-[profile].yml:

| Configuration | Description                                                                                                                                                                                          | Default setting |
| ------------- |------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------| ------------- |
| spring.port | Port used to run the spring boot application                                                                                                                                                         | 8085 |
| api.producer.user | User for authentication on residents' registration system. In a podman environment, this user must be defined in docker-compose.yml in the environment variable “API_PRODUCER_USER”.            |  |
| api.producer.password | Password for authentication on residents' registration system. In a podman environment, this password must be defined in docker-compose.yml in the environment variable “API_PRODUCER_PASSWORD”. |  |
| api.producer.host | Host for calling  residents' registration system. In a podman environment, this password must be defined in docker-compose.yml in the environment variable “API_PRODUCER_HOST”.| http://localhost:8094 |
| api.producer.timeout | Set response timeout in milliseconds for calling residents' registration system                                                                                            | 10000 |
| api.auth.users.username | User for authentication on this EAI                                                                                                                                                                  |  |
| api.auth.users.password | Password for authentication on this EAI                                                                                                                                                              |  |

## SoapUI

The EAI can be tested with SoapUI. The xml project to be imported into SoapUI can be found here:

[ehrenamt-justiz-soapui-project.xml](https://github.com/it-at-m/ehrenamt-justiz/blob/main/ehrenamt-justiz-eai/src/test/resources/ehrenamt-justiz-soapui-project.xml)

Example of an EAI call in SoapUI with the parameters first name, last name and date of birth:

![SoapUI ewosuche Docker example](../docs/images/SoapUI_ewosuche_docker.PNG)

Example of an EAI call in SoapUI with the parameter om:

![SoapUI ewosuchemitom Docker example](../docs/images/SoapUI_ewosuchemitom_docker.PNG)

Mock EWO endpoint: When running the EAI locally, you can use the mock EWO endpoint on port 8094:

![SoapUI mock endpoint example](../docs/images/SoapUI_Mock.PNG)

## Bruno

Bruno is an Open-Source API Client for testing Rest (https://www.usebruno.com/). In the ../src/test/resources/bruno folder, you will find the files 
that you can open in Bruno. You can then access the EWO interface directly (not the Ehrju-EAI). 
Before accessing the interfaces, you must first configure the authentication settings for the EWO interface.

![Bruno example](../docs/images/Bruno.PNG)

## Start EAI
Change to the folder "ehrenamt-justiz-eai" and call the following scripts depending on your operating system

| Betriebssystem | Profile            |  Script                 |
|:---------------|:-------------------|:------------------------|
| Windows        | Local              | runLocal.bat            |
| Linux          | Local              | runLocal.sh             |

# Logging

Logging is controlled via configuration file application-*.yml. logback-spring.xml is no longer used.

Example:

```yaml
logging:
  include-application-group: false # disabled because application group is only relevant when deployed
  structured:
    format:
      console: # set to empty to disable structured logging locally
  level:
    root: INFO
    de.muenchen.ehrenamtjustiz.eai.personeninfo.processor.CountingProcessor: TRACE
    de.muenchen.ehrenamtjustiz.eai.personeninfo.filter.RequestResponseLoggingFilter: DEBUG
    org.apache.camel.Tracing: TRACE
    org.springframework.boot.context.embedded.tomcat.TomcatEmbeddedServletContainer: INFO
    de.muenchen.ehrenamtjustiz.eai.personeninfo: DEBUG
    route.interceptedFrom: WARN
```
