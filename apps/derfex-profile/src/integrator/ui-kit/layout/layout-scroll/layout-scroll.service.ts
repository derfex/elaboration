import { DOCUMENT, inject, Service } from '@angular/core'

@Service()
export class LayoutScrollService {
  readonly #htmlElement = inject<Document>(DOCUMENT).documentElement as HTMLHtmlElement

  // TODO: An implicitly duplicated value.
  // Note: `44px` is the height of the header required to rotate the logotype without displaying a vertical scroll bar.
  // `Math.sqrt(Math.pow(30, 2) * 2) = 42.426` → round up to the nearest even number → `44`.
  // TODO: Obtain the value of the constant centrally. How to set up a configurable constant for SASS and TS?
  // TODO: The header height is 0 when the browser tab is narrow: the header is placed at the bottom.
  readonly #headerHeight = 44

  public scrollIntoView(element: HTMLElement): void {
    const { height, top } = element.getBoundingClientRect()
    if (top >= this.#headerHeight && top + height <= this.#htmlElement.scrollHeight) {
      return
    }
    element.scrollIntoView()
  }
}
