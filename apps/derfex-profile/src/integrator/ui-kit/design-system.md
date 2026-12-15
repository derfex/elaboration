# Design system

## Design tokens

- Primitive
    - Colors
        - Neutral palette
            <details>
                <summary>Examples</summary>
                
                Pattern: `--app-color-primitive--<name>`.
                `--app-color-primitive--white`
                `--app-color-primitive--gray-001`
            </details>
        - Primary palette
            <details>
                <summary>Examples</summary>

                Pattern: `--<'app' or another prefix>-color-primitive--<name><?'--'<modifier name>>`.
                `--dx-color-primitive--crayola-dark-blue`
                `--dx-color-primitive--crayola-dark-blue--transparent-500`
            </details>
- Semantic
    - Colors
        - `background`
        - `on-background`
        - `foreground`
        - `stroke`
        <details>
            <summary>Examples</summary>

            Pattern: `--app-color--<scope of application>--<state>--<semantic level><?'--'<modifier name>>`.
            `--app-color--background--base-state--primary`
            `--app-color--on-background--base-state--primary`
            `--app-color--on-background--base-state--primary--neutral`
            `--app-color--foreground--base-state--primary`
            `--app-color--stroke--base-state--primary`
        </details>
- Component
    - Colors
        <details>
            <summary>Examples</summary>

            Pattern: `--app-<component name>--<state><?'--'<modifier name>>--<abbreviated scope of application>-color`.
            `--app-button-primary--base-state--bg-color`
            `--app-button-primary--base-state--ob-color`
            `--app-button-primary--base-state--neutral--ob-color`
            `--app-button-primary--disabled--fg-color`
            `--app-button-primary--hover--st-color`
        </details>

### Conventional designations

- `bg` — “background”.
- `ob` — “on-background”.
- `fg` — “foreground”.
- `st` — “stroke”.
