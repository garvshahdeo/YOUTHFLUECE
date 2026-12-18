# Form Inspection Report — Tata Building India Digital Mini Essay

- **Target URL:** `https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17`
- **Form Endpoint:** `POST api/entry.php?action=submit` (with `X-Entry-Token` header fetched from `/api/token.php` via `token.js?v=1`)
- **Primary Form Element:** `<form id="mainForm" method="post" action="https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17">`
- **Important Finding:** There is **no `name` input field** anywhere on the live form. The only required user-entered fields are **Pledge** (`textarea#pledge`), **Phone number** (`input#phone`), and **Terms & Conditions** (`input#terms`). Keeping `name` in your dataset is still useful for your tracking ledger (`submitted_ledger.jsonl` and `results.xlsx`).

---

## 1. Exact Form Fields & Placeholders

### Visible & Interactive Fields

| Step / Section | Label Text | Exact `placeholder` | Tag / `type` | `name` | `id` | Resilient Playwright Selector | Required? | Limits / Validation |
|---|---|---|---|---|---|---|---|---|
| Hero CTA | *(button)* | *(none)* | `<button type="submit">` | *(none)* | *(none)* | `page.getByRole('button', { name: 'Pledge here' })` | Optional (scrolls to form) | N/A |
| Step 1: Aspiration | `1What do you aspire to become?` (`Select your aspiration...`) | *(none)* | `<select>` (`select-one`) | `occupation` | `occupation` | `page.locator('#occupation')` | Optional | 27 options (see Section 2) |
| Step 2: Gender | `2Select your gender` (`Choose your gender...`) | *(none)* | `<select>` (`select-one`) | `gender` | `gender` | `page.locator('#gender')` | Optional (**disabled** by default until occupation/photo flow) | Options: `""`, `male`, `female` |
| Step 3: Photo | `3Upload your photo` / `Upload photo` | *(none)* | `<input type="file">` | `photo` | `photo` | `page.locator('#photo')` | Optional (**disabled** by default) | `accept="image/*"` |
| Step 3: Camera | *(hidden file input)* | *(none)* | `<input type="file">` | *(none)* | `photoCamera` | `page.locator('#photoCamera')` | Optional | `accept="image/*"` |
| Step 3: Skip | *(button)* `Skip to pledge` | *(none)* | `<button type="button">` | *(none)* | `skipToPledge` | `page.locator('#skipToPledge')` or `page.getByRole('button', { name: 'Skip to pledge' })` | Optional (focuses `#pledge`) | Focuses `.pledge-input` |
| Pledge | `What is your pledge for the country? *` | `For example – when I become a doctor, I will provide free medical care to those who need it the most so that our country can be the healthiest in the world.` | `<textarea>` | `pledge` | `pledge` | `page.locator('#pledge')` | **Required** | `maxlength="500"`, non-empty after `.trim()` |
| Contact Info | `Contact information *` | `Phone number` | `<input type="tel">` | `phone` | `phone` | `page.locator('#phone')` | **Required** (enforced by `validateForm()` in `validate.js`, even though HTML `required` is `false`) | Regex: `/^(\+91\|91)?[6-9]\d{9}$/` after stripping `[\s\-\(\)]` (10-digit Indian mobile starting with `6–9`) |
| Consent | `I agree to the terms and conditions` | *(none)* | `<input type="checkbox">` | `terms` | `terms` | `page.locator('#terms')` | **Required** | Must be checked (`checked === true`) |
| Submit | `SUBMIT YOUR PLEDGE` | *(none)* | `<button type="submit">` | *(none)* | `submitBtn` | `page.locator('#submitBtn')` | **Submit** | Dispatches `submit` on `#mainForm` |

### Hidden Form Fields (`#mainForm`)

| `name` | `id` | Default / Observed Value |
|---|---|---|
| `utm_source` | `utm_source` | `youthinfluence` (from URL query param) |
| `utm_medium` | `utm_medium` | `source17` (from URL query param) |
| `utm_campaign` | `utm_campaign` | `building_india` |
| `utm_term` | `utm_term` | `""` |
| `utm_content` | `utm_content` | `""` |
| `sub_utm` | `sub_utm` | `""` |
| `referrer` | `referrer` | `""` |
| `user_agent` | `user_agent` | Browser `navigator.userAgent` |
| `enable_ai` | `enable_ai` | `1` |

---

## 2. All Pledge Options / Categories (`#occupation` & `#gender`)

### `#occupation` (`Select your aspiration...`) — 27 Options

| Display Text | `<option value="...">` |
|---|---|
| `Doctor` | `Doctor` |
| `Lawyer` | `Lawyer` |
| `Astronaut` | `Astronaut` |
| `Air Force Pilot` | `AirForcePilot` |
| `Teacher` | `Teacher` |
| `Farmer` | `Farmer` |
| `IPS Officer` | `IPSOfficer` |
| `Cricketer - Batsman` | `CricketerBatsman` |
| `Cricketer - Bowler` | `CricketerBowler` |
| `Visual Artist` | `VisualArtist` |
| `Social Worker` | `SocialWorker` |
| `AI Engineer` | `AiEngineer` |
| `E-Sport Athlete` | `E-sportAthelete` |
| `Environmentalist` | `Environmentalist` |
| `Ethical Hacker` | `EthicalHacker` |
| `Paratrooper` | `Paratrooper` |
| `Digital Content Creator` | `DigitalContentCreator` |
| `Wildlife Conservationist` | `WildlifeConservationist` |
| `Marine Biologist` | `MarineBiologist` |
| `Social Entrepreneur` | `SocialEntrepreneur` |
| `Civil Engineer` | `CivilEngineer` |
| `Renewable Energy Scientist` | `RenewableEnergyScientist` |
| `Industrial Designer` | `IndustrialDesigner` |
| `Policy Advisor` | `PolicyAdvisor` |
| `Chef` | `Chef` |
| `Veterinarian` | `Vet` |
| `Inventor` | `Inventor` |

### `#gender` (`Choose your gender...`)

- `Male` (`value="male"`)
- `Female` (`value="female"`)

*(Note: `#gender` is `disabled` unless unlocked by the aspiration/photo flow, and both `#occupation` and `#gender` are optional when using **Skip to pledge**.)*

---

## 3. UTM & Attribution Behavior

- **URL:** `?utm_source=youthinfluence&utm_medium=source17` remains in the browser URL (`location.href`) and in `#mainForm`'s `action` attribute.
- **Hidden Inputs:** Server/JS populates hidden inputs inside `#mainForm`:
  - `utm_source="youthinfluence"`
  - `utm_medium="source17"`
  - `utm_campaign="building_india"`
- **Submission Payload:** `handleFormSubmit()` reads `getUTMParameters()` and appends `utm_source`, `utm_medium`, `utm_campaign`, etc. into the `FormData` sent to `POST api/entry.php?action=submit`.
- **Storage:** `sessionStorage` is empty (`{}`); `localStorage` only stores Meta Pixel's `lastExternalReferrer` / `lastExternalReferrerTime`; cookies are GA4/Meta Pixel (`_ga`, `_fbp`, etc.).
- **Takeaway:** Always open/reload the **full URL with query parameters** (`https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17`) for each submission so hidden fields and `getUTMParameters()` retain attribution.

---

## 4. Post-Submit & Blocker Check

- **Submit Button:** `button#submitBtn.submit-btn` (`SUBMIT YOUR PLEDGE`).
- **Token Protection:** `token.js?v=1` fetches a token from `/api/token.php` on page load and attaches `X-Entry-Token` header to `POST api/entry.php?action=submit`.
- **Confirmation State:** On success, `showSuccessState()` / `showInlineSuccess()` reveals `#pledgeSuccess` / `#success-content` displaying `🎉 Pledge submitted successfully` (and `Submit another pledge` / `Download` / `Share` buttons).
- **Single-Submission Lock in JS:** `validate.js` sets `hasSubmitted = true` in memory after a successful submission, ignoring subsequent clicks unless the page is reloaded. Reloading the full target URL before each row cleanly resets `hasSubmitted` and fetches a fresh `/api/token.php` token.
- **Blocker Check:**
  - **CAPTCHA / Turnstile / reCAPTCHA / hCaptcha:** **None** detected.
  - **OTP Verification:** **None** detected.
  - **Login Wall:** **None** detected.
  - **Validation Alerts:** Native `window.alert(...)` is triggered if `pledge` is empty, `phone` fails `/^(\+91|91)?[6-9]\d{9}$/`, or `terms` is unchecked.

---

## 5. Recommended Dataset Schema

For `entries.xlsx` (first worksheet, e.g. `Sheet1`):

| Column Header | Required for Script? | Submitted to Form? | Rules / Notes |
|---|---|---|---|
| `name` | Yes (for ledger/display) | No (not on live form) | Non-empty string used in terminal dashboard, `submitted_ledger.jsonl`, and `results.xlsx` |
| `mobile` | Yes | Yes (`#phone`) | 10-digit Indian mobile number starting with `6–9` (script strips `+91`, `91`, leading `0`, spaces, hyphens; deduplicated against ledger) |
| `pledge` | Yes | Yes (`#pledge`) | Non-empty text, `<= 500` characters (`maxlength="500"` on `#pledge`) |
| `occupation` | Optional | Optional (`#occupation`) | If present and matches one of the 27 values/labels above, can be selected; otherwise skipped |
