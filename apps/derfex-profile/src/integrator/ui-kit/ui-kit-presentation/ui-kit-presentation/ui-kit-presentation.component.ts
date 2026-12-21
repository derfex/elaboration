import { Component } from '@angular/core'
import { PentagonIconComponent } from '~ui-kit/interactive/switch-button/pentagon-icon/pentagon-icon.component'
import { ColorsPresentationComponent } from '~ui-kit/ui-kit-presentation/colors-presentation/colors-presentation.component'

@Component({
  imports: [
    // Provided by the app.
    ColorsPresentationComponent,
    PentagonIconComponent,
  ],
  selector: 'app-ui-kit-presentation',
  styleUrl: './ui-kit-presentation.component.sass',
  templateUrl: './ui-kit-presentation.component.html',
})
export class UIKitPresentationComponent {
  protected readonly descriptionText = 'Examples of the UI kit elements.'
  protected readonly titleText = 'UI kit presentation'

  protected readonly buttonsSubsection = this.#generateButtonsSubsection()
  protected readonly headingsSubsection = this.#generateHeadingsSubsection()
  protected readonly switchButtonsSubsection = this.#generateSwitchButtonsSubsection()

  #generateButtonsSubsection(): ButtonsSubsection {
    return {
      secondaryButtonBaseStateText: 'Secondary button',
      secondaryButtonDisabledText: 'Secondary disabled button',
      secondaryButtonsTitleText: 'Secondary buttons',
      title: 'Buttons',
    }
  }

  #generateHeadingsSubsection(): HeadingsSubsection {
    return {
      heading2: 'Title text level 2',
      heading3: 'Title text level 3',
      heading4: 'Title text level 4',
      paragraph: 'Paragraph long text. '.repeat(20),
      title: 'Headings',
    }
  }

  #generateSwitchButtonsSubsection(): SwitchButtonsSubsection {
    return {
      baseStateCheckedText: 'Checked switch button',
      baseStateText: 'Switch button',
      disabledCheckedText: 'Disabled checked switch button',
      disabledText: 'Disabled switch button',
      title: 'Switch buttons',
    }
  }
}

interface ButtonsSubsection {
  readonly secondaryButtonBaseStateText: string
  readonly secondaryButtonDisabledText: string
  readonly secondaryButtonsTitleText: string
  readonly title: string
}

interface HeadingsSubsection {
  readonly heading2: string
  readonly heading3: string
  readonly heading4: string
  readonly paragraph: string
  readonly title: string
}

interface SwitchButtonsSubsection {
  readonly baseStateCheckedText: string
  readonly baseStateText: string
  readonly disabledCheckedText: string
  readonly disabledText: string
  readonly title: string
}
