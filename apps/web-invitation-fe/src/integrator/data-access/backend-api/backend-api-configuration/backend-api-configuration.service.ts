import { HttpClient } from '@angular/common/http'
import { inject, Service } from '@angular/core'
import { map, type Observable, shareReplay } from 'rxjs'
import { prepareWebInvitationDataBEAPIURL } from '~be/backend-api-configuration/backend-api-configuration'
import type {
  BackendAPIConfigurationForBE,
  BackendAPIRelativeURLCodenameForBE,
  BackendAPIURLCodename,
} from '~be/backend-api-configuration/backend-api-configuration.type'
import { assertDefined } from '~integrator/dev/util-dev.adapter'

@Service()
export class BackendAPIConfigurationService {
  readonly #relativeURLCodenamesMap: ReadonlyMap<BackendAPIRelativeURLCodenameForBE, BackendAPIURLCodename> = new Map<
    BackendAPIRelativeURLCodenameForBE,
    BackendAPIURLCodename
  >([
    ['appSectionsRelativeURL', 'sections/app'],
    ['dressCodeSectionRelativeURL', 'sections/dressCode'],
    ['eventDaySectionRelativeURL', 'sections/eventDay'],
    ['eventDetailsSectionRelativeURL', 'sections/eventDetails'],
    ['eventLocationSectionRelativeURL', 'sections/eventLocation'],
    ['eventOrganizationSectionRelativeURL', 'sections/eventOrganization'],
    ['eventProgramSectionRelativeURL', 'sections/eventProgram'],
    ['guestQuestionnaireSectionRelativeURL', 'sections/guestQuestionnaire'],
  ])

  readonly #urlMap$: Observable<ReadonlyMap<BackendAPIURLCodename, string>> = this.#readConfiguration(
    inject(HttpClient),
  ).pipe(
    map((configuration: BackendAPIConfigurationForBE): ReadonlyMap<BackendAPIURLCodename, string> => {
      const urlMapEntries = this.#generateURLMapEntries(configuration)
      return new Map<BackendAPIURLCodename, string>(urlMapEntries)
    }),
    shareReplay(1),
  )

  public readURL(urlCodename: BackendAPIURLCodename): Observable<string> {
    return this.#urlMap$.pipe(
      map((urlMap): string => {
        const url = urlMap.get(urlCodename)
        assertDefined<string>(url, makeErrorMessage(urlCodename))
        return url
      }),
    )
    function makeErrorMessage(urlCodename: BackendAPIURLCodename): string {
      return `[${BackendAPIConfigurationService.name}] Wrong data. The URL codename ('${urlCodename}') does not exist.`
    }
  }

  #generateURLMapEntries(codenamesAndPostfixesRecord: BackendAPIConfigurationForBE): URLEntries {
    const relativeURLEntries: RelativeURLEntries = Object.entries(codenamesAndPostfixesRecord) as RelativeURLEntries
    return relativeURLEntries.map(([relativeURLCodename, postfix]: RelativeURLEntry): URLEntry => {
      const urlCodename = this.#relativeURLCodenamesMap.get(relativeURLCodename)
      assertDefined<BackendAPIURLCodename>(urlCodename, makeErrorMessage(relativeURLCodename))
      return [urlCodename, prepareWebInvitationDataBEAPIURL(postfix)]
    })
    function makeErrorMessage(relativeURLCodename: keyof BackendAPIConfigurationForBE): string {
      return `[${BackendAPIConfigurationService.name}] Wrong data. The relative URL codename ('${relativeURLCodename}') does not exist.`
    }
  }

  #readConfiguration(httpClient: HttpClient): Observable<BackendAPIConfigurationForBE> {
    const backendAPIConfigurationURL = prepareWebInvitationDataBEAPIURL('data/settings/backend-api-configuration.json')
    return httpClient.get<BackendAPIConfigurationForBE>(backendAPIConfigurationURL)
  }
}

type RelativeURLEntry = readonly [BackendAPIRelativeURLCodenameForBE, string]
type RelativeURLEntries = readonly RelativeURLEntry[]
type URLEntry = readonly [BackendAPIURLCodename, string]
type URLEntries = readonly URLEntry[]
