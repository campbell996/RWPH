# Ranked War Payout Helper (RWPH)

<p align="center"><strong>Version 1 (Recommended). This version uses a multi panel layout system built directly inline with torns ui. </strong></p>
<p align="center">
  <a href="https://www.tampermonkey.net/script_installation.php#url=https://github.com/campbell996/RWPH/raw/refs/heads/main/rwph-inline.user.js">
    <img src="https://img.shields.io/badge/Download%20Here-Install%20%2F%20Update%20RWPH-00ff66?style=for-the-badge&labelColor=06111f&color=00ff66" alt="Download / Update RWPH">
  </a>
</p>
<p align="center"><strong>Version 2. This version uses a multi panel layout system built with multiple moveable/resizable panels. </strong></p>
<p align="center">
  <a href="https://www.tampermonkey.net/script_installation.php#url=https://raw.githubusercontent.com/campbell996/RWPH/refs/heads/main/rwph.user.js">
    <img src="https://img.shields.io/badge/Download%20Here-Install%20%2F%20Update%20RWPH-00ff66?style=for-the-badge&labelColor=06111f&color=00ff66" alt="Download / Update RWPH-sidebar">
  </a>
</p>

<p align="center"><strong>Version 1 Pda Install. This version uses a multi panel layout system built directly inline with torns ui. </strong></p>
<p align="center"><strong>Copy and paste below into your Pda user scripts. click the + symbol then configure the remote load/update remote URL. ...COPY URL BELOW... </strong></p>
<p align="center"><strong>https://github.com/campbell996/RWPH/raw/refs/heads/main/rwph-inline.user.js </strong></p>

<p align="center"><strong>Version 2 Pda Install. This version uses a multi panel layout system built with multiple moveable/resizable panels. </strong></p>
<p align="center"><strong>Copy and paste below into your Pda user scripts. click the + symbol then configure the remote load/update remote URL. ...COPY URL BELOW... </strong></p>
<p align="center"><strong>https://raw.githubusercontent.com/campbell996/RWPH/refs/heads/main/rwph.user.js </strong></p>

**Current version:** 1.1.676  
**Author:** Evil_Panda_420  
**Game:** [Torn](https://www.torn.com/)


# Ranked War Payout Helper (RWPH)

**Ranked War Payout Helper (RWPH)** is an advanced Torn userscript designed to help faction leaders and authorised faction members calculate payouts for **completed ranked wars**, review member contributions, manage payout adjustments, save reports, prepare faction payments and create professional faction newsletters.

RWPH simplifies the entire ranked-war payout process while allowing you to retain control over calculation settings, member payouts and payment confirmations.

**Compatible with PC, mobile browsers and Torn PDA.**

---

## Available editions

RWPH is available in two editions. Both support PC and Torn PDA, without requiring separate mobile userscripts.

| Edition | Description |
|---|---|
| **Normal — `rwph.user.js`** | Uses movable and resizable floating panels over the Torn interface. |
| **Inline — `rwph-inline.user.js`** | Integrates RWPH panels directly into the Torn page for a more seamless experience. |

Choose the edition that best suits your preferred layout. Only one edition should be enabled at a time.

---

## Getting started

1. Click **Download Here** above and install or update your preferred RWPH edition using a compatible userscript manager or Torn PDA.
2. Open your faction page in Torn.
3. Click the **RWPH launcher** located beside the Faction Warfare controls in the faction header.
4. Enter your Torn **Limited Access API key**, or an appropriately configured custom API key.
5. Click **Save Key** to remember your API key on your device.
6. Unlock your existing licence, activate the available faction trial or select **Buy / Extend Licence**.
7. Choose **Basic Calculations** or **Advanced Calculations**.
8. Select a completed ranked war using **Auto-fill Last Finished War**, or manually enter the correct war period.
9. Enter the payout amount and configure any required calculation settings or Member Management adjustments.
10. Click **Calculate** and review your results.

Once your report is complete, you can prepare member payments, download the report or generate a faction newsletter.

RWPH is designed for **finished ranked wars**. Always verify your selected war, calculation settings and payout amounts before distributing money.

---

## Calculating ranked-war payouts

RWPH offers two calculation systems, allowing factions to choose between a straightforward War Hits-only payout or a more advanced contribution-based payout.

### Basic Calculations — War Hits Only

Basic Calculations provides a simple payout system based entirely on successful War Hits recorded in Torn's completed ranked-war report.

- Every payable War Hit has equal value.
- The payout pool is distributed proportionally between eligible faction members.
- Automatically uses the faster ranked-war-report calculation method.
- Member Management exclusions and hit adjustments are supported.
- Respect is included for reporting purposes but does not affect the payout split.
- Assists, Outside Hits, Retals and advanced modifiers are not included in the calculation.

Basic Calculations is ideal for factions that want a straightforward and consistent payment-per-hit system.

### Advanced Calculations — Customisable Points

Advanced Calculations allows factions to create a more detailed payout system based on individual member contributions.

Choose a calculation preset to automatically populate the relevant scoring settings, then customise those settings to suit your faction's requirements.

Presets are starting points, not locked formulas.

### Available Advanced calculation presets

| Calculation preset | Description |
|---|---|
| **Weighted Points — Default** | Distributes payouts using configurable contribution points and weighted activities. |
| **Hybrid — Hits + Performance (Recommended)** | Combines war activity, participation, performance and support contributions. |
| **Exact Fair Fight** | Incorporates actual Fair Fight values into contribution scoring. |
| **Simple Weighted Hits (Pool Share)** | Provides a straightforward weighted-hit system that distributes the available payout pool. |
| **Adjusted Respect Share** | Distributes payouts based on eligible Respect contributions. |
| **Tiered Fair Fight** | Applies Fair Fight bonuses according to defined scoring tiers. |
| **Base Pay + Bonus Points** | Combines base contribution points with additional performance bonuses. |
| **Energy / Efficiency** | Uses configurable contribution and performance scoring with an emphasis on efficient participation. |
| **Equal / Participation Pay** | Provides a participation-focused payout system for eligible contributors. |

Click **Reload Selected Preset Defaults** to restore the original settings for your selected calculation preset.

### Advanced scoring options

Depending on the selected calculation system, RWPH supports:

- War Hits.
- Assists.
- Outside Hits.
- Outside Hits during chains only.
- War Retals.
- Overseas modifiers.
- Fair Fight modifiers.
- Exact, Tiered, Linear and Average Fair Fight scoring.
- Respect-based points.
- Respect step values.
- Respect from War Hits only.
- Ignoring chain bonus Respect.
- Own Faction Hospitalize bonuses.
- Enemy Faction Hospitalize bonuses.
- Minimum War Hit requirements.
- Participation-based allocations.
- Performance-based allocations.
- War and support contribution allocations.

Advanced calculations use detailed attack data when required by the selected scoring rules.

The **Own Faction Hospitalize** setting is intended to account for faction members hospitalising their own factionmates for defensive purposes. Enemy faction hospitalisation is handled separately.

Fair Fight calculations use actual available Fair Fight data rather than assuming every attack has the same value.

Click the small **?** beside supported settings to view an explanation of their purpose and how they affect the calculation.

### Payout amount formatting

RWPH automatically formats payout amounts and supports common numerical shorthand.

| Enter | Equivalent amount |
|---|---:|
| `1k` | $1,000 |
| `100k` | $100,000 |
| `1m` | $1,000,000 |
| `100m` | $100,000,000 |
| `1.5b` | $1,500,000,000 |
| `346.21b` | $346,210,000,000 |
| `1t` | $1,000,000,000,000 |

---

## Member Management

Member Management allows you to make individual member adjustments before calculating your ranked-war payouts.

Available adjustments include:

- **Remove / Exclude:** Completely exclude a selected member from the payout calculation.
- **Remove Hits:** Subtract a specified number of payable hits without excluding the member entirely.
- **Remove Respect:** Subtract a specified amount of Respect from the member's report figures.
- **Refresh:** Reload the selected war's report members.
- **Clear:** Reset the current member exclusions and adjustments.
- **Save:** Save the current Member Management settings for use in your calculation.

Saved adjustments remain available for approximately **20 minutes**.

Removing Respect affects the payout only when the selected calculation system uses Respect-based scoring.

---

## Cached Reports — Five Reports per Faction

RWPH allows each faction to store up to **five completed ranked-war payout reports**.

Reports are saved by faction ID and can be accessed by authorised RWPH users belonging to that faction.

Open **Cached Reports** from the main RWPH panel to manage your saved reports.

### Cached Report features

- **Load Report:** Reopen an existing report without recalculating the war.
- **Delete Report:** Permanently remove a saved report and free a cache slot.
- **Auto Delete:** Enable automatic report deletion after a selected expiry period.
- **Matching Settings Detection:** Detects when an identical calculation already exists.
- **Shared Faction Reports:** Allows authorised members of the same faction to access saved reports.
- **Recently Verified Report List:** Displays recently verified report information while refreshing the available reports.

If you attempt to calculate using the same effective settings as an existing cached report, RWPH opens Cached Reports and identifies the matching report instead of unnecessarily recalculating the war.

If all five slots are occupied, you must delete an existing report before saving a different calculation.

When Auto Delete is disabled, reports remain available until manually deleted.

---

## RWPH licences

RWPH offers two licence types:

- **Faction Licence**
- **Alliance Licence**

Licences cover eligible faction members rather than individually selected users.

To use RWPH under an active licence, a member of a covered faction must have both of the following faction permissions:

- **Faction API Access**
- **Money Giving**

These permissions are assigned through Torn's faction position system.

### 10-Day Free Faction Trial

Eligible factions can activate a **10-day free trial** to experience RWPH before purchasing a licence.

Each faction can claim the free trial only once, regardless of which member activates it.

The trial covers eligible members of the faction.

### Faction Licence

**1 Xanax = 10 days of access for your entire eligible faction.**

A Faction Licence does not charge separately for each faction member. All members with the required faction permissions can access RWPH while their faction licence remains active.

Faction licences are purchased in 10-day increments, with no additional volume discounts.

| Licence duration | Total cost |
|---|---:|
| 10 days | 1 Xanax |
| 20 days | 2 Xanax |
| 30 days | 3 Xanax |
| 60 days | 6 Xanax |
| 90 days | 9 Xanax |
| 180 days | 18 Xanax |
| 360 days | 36 Xanax |
| 720 days | 72 Xanax |
| 3,600 days | 360 Xanax |

### Alliance Licence

An Alliance Licence allows multiple factions to share RWPH access under one licence.

Your own faction is automatically included. You must add at least one additional faction to purchase an Alliance Licence.

The standard Alliance Licence rate is:

**1 Xanax per faction for every 10 days.**

Alliance licences have a minimum duration of **30 days** and are purchased in 30-day increments.

### Alliance licence discounts

Every additional faction provides a discount of **1 Xanax per 30-day licence block**.

For purchases of **360 days or longer**, this discount increases to **1.5 Xanax per additional faction per 30-day block**.

There is no maximum cap on the number of additional-faction discounts. Fractional total discounts are rounded down to whole Xanax.

#### Example Alliance Licence prices

| Total factions | 30 days | 90 days | 180 days | 360 days |
|---:|---:|---:|---:|---:|
| 2 | 5 Xanax | 15 Xanax | 30 Xanax | 54 Xanax |
| 3 | 7 Xanax | 21 Xanax | 42 Xanax | 72 Xanax |
| 4 | 9 Xanax | 27 Xanax | 54 Xanax | 90 Xanax |
| 5 | 11 Xanax | 33 Xanax | 66 Xanax | 108 Xanax |
| 10 | 21 Xanax | 63 Xanax | 126 Xanax | 198 Xanax |
| 20 | 41 Xanax | 123 Xanax | 246 Xanax | 378 Xanax |

All eligible members of every covered faction can use RWPH.

Eligible members of any covered faction can extend an existing Alliance Licence. Only the original owner faction can manage the addition of new factions.

Existing covered factions cannot be removed during an Alliance Licence renewal.

The RWPH backend validates the selected factions, duration, discounts and final price before creating a payment code.

---

## Xanax Licence Payment Wizard

The Licence Payment Wizard guides you through purchasing or extending a licence directly from Torn's normal Items page.

Click **Buy Licence** or **Extend Licence** to begin.

### Step 1 — Choose Licence Type

Select either:

- **Faction Licence**
- **Alliance Licence**

If you select Alliance Licence, use **Manage Alliance Factions** to search for and add additional factions by name or faction ID.

### Step 2 — Choose Licence Duration

Enter the number of days you want to purchase.

RWPH displays:

- Selected licence type.
- Number of covered factions.
- Licence duration.
- Base Xanax price.
- Applicable discounts.
- Final Xanax amount.

Click **Confirm Price & Create Payment Code** to generate your unique payment code.

### Step 3 — Open Xanax

Click **Open Xanax — Send this item**.

RWPH attempts to open the correct Drugs category, locate your Xanax and open Torn's native Send this item controls.

If you do not have sufficient Xanax, RWPH prevents the wizard from proceeding and displays a failure message.

### Step 4 — Prefill Name / ID

Click **Prefill Name / ID** to populate the correct RWPH payment recipient in Torn's sending form.

### Step 5 — Prefill Xanax Amount

Click **Prefill Xanax Amount** to populate the exact quantity required for your selected licence.

### Step 6 — Open Add Message

Click **Open Xanax — Add Message** to open Torn's native message field.

### Step 7 — Prefill Message Code

Click **Prefill Message Code** to populate your unique licence payment code.

The exact code is required so RWPH can identify and verify your payment.

### Step 8 — Review and Send

The final review page displays:

- Payment item.
- Payment recipient.
- Unique message code.
- Required Xanax amount.
- Licence type.
- Licence duration.

Review the information against Torn's visible sending form.

Click **Open Torn Send**, review Torn's confirmation prompt, then separately click **Confirm Send — Yes**.

RWPH requires a separate user click for each payment action. It does not automatically complete the entire transaction.

After requesting confirmation, the wizard locks the submitted payment to help prevent accidental duplicate submissions.

RWPH checks the payment through its backend verification system. Do not send the same payment again while verification is pending.

You can select **Start Another Buy / Extension** to prepare a separate licence purchase with its own payment code.

### Pending payment codes

Pending payment codes have a 30-minute validity window.

Always send the exact quoted Xanax amount with the correct payment code. If an unused code expires, reopen Buy / Extend Licence to obtain a valid payment request.

### Licence wizard failure alerts

The wizard displays prominent, persistent red failure messages when an action cannot be completed.

Examples include:

- **Not enough Xanax for the selected licence.**
- No Xanax found in your items.
- Unable to locate the required Torn control.
- Recipient verification failed.
- Incorrect Xanax amount.
- Missing or incorrect payment message code.
- Payment code creation or verification failure.

Correct the displayed problem before attempting the action again.

### Inline inventory integration

The latest Inline edition supports both Torn inventory layouts:

- Standard item list view.
- Compact item grid view.

When the Drugs category or Xanax item is closed, the licence wizard remains in its original position near the top of the Items page.

After the Xanax controls are opened, the wizard automatically moves directly above the Xanax item or its compact inventory row.

Closing the Xanax item or Drugs category returns the wizard to its original position.

The wizard retains its current step, selected licence, amount and payment code when relocating.

---

## Loading Results and Results

After starting a calculation, the **Loading Results** panel displays the calculation's progress.

Once completed, the **Results** panel displays the available ranked-war contribution statistics and calculated member payouts.

Depending on the calculation system, the report can include:

- Member names and Torn IDs.
- Faction member ranks.
- War Hits.
- Assists.
- Outside Hits.
- Retals.
- Respect.
- Fair Fight statistics.
- Contribution points.
- Applicable scoring bonuses.
- Individual member payouts.
- Overall report totals.

The displayed statistics reflect the selected calculation settings.

### Results actions

From the Results panel, you can select:

- **Download HTML:** Download a formatted copy of the completed payout report.
- **Download CSV:** Download report data for use in spreadsheets.
- **Newsletter:** Generate a custom faction payout newsletter.
- **Start Payments:** Open the Ranked War Payouts Payment Copy Wizard.

Always review the complete report before proceeding with member payments.

---

## Ranked War Payouts — Payment Copy Wizard

The Payment Copy Wizard simplifies distributing ranked-war payouts to faction members through Torn's faction payment controls.

### Accept the payment warning

Before starting, read the payment warning carefully.

RWPH uses Torn's **Add To Balance** payment method, not **Give Money**.

Click **Accept Warning**. RWPH attempts to select the correct Add To Balance mode and verifies it before unlocking Start Payments.

Click **Start Payments** to begin processing the members in your payout report.

### Individual member payments

Each payment page displays:

- Current payment number.
- Total number of payable members.
- Member name.
- Torn ID.
- Calculated payout amount.

For each member:

1. Click **Prefill Name / ID** to populate the correct member.
2. Click **Prefill Amount** to populate their calculated payout amount and verify Add To Balance mode.
3. Review the member, amount and payment method in Torn.
4. Click **Add Money** to open Torn's native balance confirmation.
5. Review the confirmation carefully.
6. Click **Confirm Add Money** to request the balance increase.

RWPH automatically advances to the next member after the verified native confirmation control is activated.

This advancement does not independently prove that Torn successfully processed the payment. Always check Torn's response.

### Additional payment controls

| Control | Function |
|---|---|
| **Back** | Return to the previous member where permitted. |
| **Skip Payment** | Move to the next member without completing the current payment, when no unresolved confirmation is blocking navigation. |
| **Reset** | Clear the current member's preparation ticks and restart their payment preparation where permitted. |
| **Cancel Payment** | Cancel the verified native Torn confirmation and return to the current member's preparation. |
| **Confirm Add Money** | Activate the verified native balance confirmation following a separate user click. |

RWPH locks confirmation-requested payments to help prevent duplicate submissions.

Never attempt to repeat a payment without checking whether Torn has already processed it.

### Third-party script compatibility

Other Torn userscripts may modify the faction payment controls.

If TornW3B Companion's Vault Buttons interfere with RWPH, disable the **Show buttons** setting in its Vault Buttons configuration and reload Torn before continuing.

RWPH will not deliberately bypass another script's payment handler when it detects a conflicting control.

### Payment Checklist Complete

After reaching the end of the payment checklist, the following options remain available:

- Newsletter.
- Download HTML.
- Download CSV.

The completed checklist does not verify that every payment was successfully processed. Review the faction's actual payment records before closing the wizard.

---

## Payout Newsletter Generator

RWPH includes a customisable newsletter generator for sharing ranked-war results with your faction.

Generate a newsletter directly from the Results panel or after completing the Payment Copy Wizard.

### Newsletter layouts

Choose from three responsive newsletter layouts:

| Layout | Description |
|---|---|
| **Panel Cards — 2 Column** | Individual member cards displayed in two columns. |
| **Leaderboard — 1 Column** | A full-width leaderboard displaying member results. |
| **Compact Cards — 3 Column** | A compact layout suitable for larger factions. |

### Newsletter customisation

The newsletter generator includes:

- Multiple colour presets.
- Custom colour settings.
- Independent layout selection.
- Faction artwork.
- Live newsletter preview.
- Responsive HTML formatting.
- Raw HTML output.
- Live character counter.
- Configurable Member Card Stats.

### Member Card Stats

Use the **+** button to select additional contribution statistics for the member cards.

Available optional statistics depend on the calculation settings used in the completed report.

Member names, ranks, payout amounts and the primary calculation statistic remain visible.

The primary statistic is:

- **War Hits** for Basic Calculations.
- **Points** for Advanced Calculations.

### Torn newsletter character limit

RWPH checks the generated newsletter against Torn's **65,535-character HTML limit**.

Copying is blocked if the generated HTML exceeds the limit.

Choose a more compact layout or remove optional statistics to reduce the HTML size.

### Sending your newsletter

Review the generated newsletter, copy the Raw HTML and paste it into Torn's newsletter editor.

You are responsible for reviewing and manually sending the finished newsletter.

---

## Theme / Colours

RWPH provides a customisable theme system for personalising its panels, buttons, inputs, text and outlines.

### Torn Colour Match — Default Theme

RWPH uses **Torn Colour Match** as its default colour preset.

This theme is designed to blend with Torn's dark grey interface.

| Theme component | Default colour |
|---|---|
| Main background | Dark grey |
| Panels, cards and inputs | Grey |
| Text | Light grey |
| Outlines and borders | Medium grey |

Additional colour presets and custom colour options remain available.

You can customise your RWPH appearance using **Theme / Colours**, or use Reset Theme to restore Torn Colour Match.

The preset is a Torn-inspired dark theme and does not automatically follow Torn's light or dark mode selection.

---

## Logo Selector

RWPH includes **50 selectable logo designs**.

Choose your preferred logo using **Logo Selector** on the main RWPH panel.

Selected logos are used throughout supported RWPH panels and the faction launcher.

The artwork maintains its proportions and transparent background without unnecessary stretching.

The selected logo is saved on your device and remains selected when reopening RWPH.

---

## Panel Layouts and Customisation

RWPH provides two different interface styles to suit your preferred way of using Torn.

### Normal Edition

The Normal edition uses floating panels that can be opened over the Torn interface.

Supported panel features include:

- Movable panels.
- Resizable panels using available corner handles.
- Saved panel positions and dimensions.
- Separate desktop and phone/PDA layouts.
- Scrollable panel content.
- Customisable themes and colours.
- Fullscreen support for Loading Results and Results panels.
- Automatic panel management when navigating between features.

### Inline Edition

The Inline edition integrates RWPH directly into Torn's existing page layout.

Supported features include:

- Integrated panels rather than floating windows.
- Navigation between RWPH features.
- Automatic scrolling where required.
- Home and Close controls.
- Responsive desktop and phone layouts.
- Licence Payment Wizard integration with Torn's Items page.
- Standard list and compact inventory support.
- Automatic licence wizard relocation when opening or closing Xanax.

Both editions provide the same core ranked-war calculation, licence, report and payment features.

---

## PC, Mobile and Torn PDA Compatibility

RWPH supports desktop browsers, compatible mobile browsers and Torn PDA.

Separate PC and PDA userscripts are not required.

### PC

The RWPH launcher appears alongside the Faction Warfare controls in the faction header.

The desktop launcher uses a larger logo display, allowing the selected RWPH artwork to remain clearly visible.

### Mobile and Torn PDA

The RWPH launcher uses a compact, logo-only appearance within the faction header alongside Torn's existing Warfare, Forums and Leave Faction controls.

Mobile interface improvements include:

- Responsive panels.
- Touch-friendly buttons.
- Scrollable wizard content.
- Mobile-friendly calculation settings.
- Responsive member result cards.
- Automatic launcher positioning.
- Keyboard-prevention handling for supported prefill controls.
- Licence payment and faction payout wizard support.

The latest Inline edition also supports Torn's standard item list and compact item grid layouts.

Actual appearance and behaviour may vary depending on your device, browser, Torn PDA version and other installed userscripts.

---

## Built-in Help

RWPH includes a built-in Help section accessible from the main panel.

The Help section provides information about:

- Getting started.
- Torn API key requirements.
- API key privacy and data storage.
- Licence purchases and extensions.
- Basic Calculations.
- Advanced Calculations.
- Calculation presets and scoring modifiers.
- Member Management.
- Cached Reports.
- Ranked-war results.
- Payment Copy Wizard.
- Newsletter generation.
- Themes and colours.
- Common problems and troubleshooting.

Small **?** help buttons are also available beside supported calculation settings.

These provide additional explanations without requiring you to leave the calculation panel.

---

## API Key Requirements and Privacy

RWPH requires a Torn **Limited Access API key**, or a custom API key containing the permissions required by the features you use.

RWPH does not require your Torn password.

Your faction position must also provide the appropriate faction permissions required to access RWPH under an active licence.

### Torn API Disclosure

| Category | Details |
|---|---|
| **Data Storage** | Licence records, payment records and faction Cached Reports are stored to provide RWPH services. |
| **Data Sharing** | Authorised RWPH users belonging to the same faction can access that faction's cached reports. The service operator can access backend records for operation and support. Data is not intentionally sold or publicly published. |
| **Purpose of Use** | Licence verification, Torn player and faction identification, ranked-war calculations, Member Management, Cached Reports, results, exports and newsletter generation. |
| **Key Storage & Sharing** | Saved API keys are stored locally on your browser or PDA device. API keys are transmitted over HTTPS to the RWPH backend when required for Torn API requests. User API keys are not persistently stored in the RWPH database. |
| **Key Access Level** | Limited Access, or an appropriately configured custom API key containing the required Torn API selections. |

### Saving your API key

Click **Save Key** to store your API key locally on your device.

This allows you to reopen RWPH without manually entering your API key every time.

You can replace your saved API key at any time or revoke it directly through Torn's API key management settings.

### Stored ranked-war reports

Cached Reports may contain:

- Faction information.
- Ranked-war information.
- Calculation settings.
- Member contribution statistics.
- Member payout amounts.
- Report totals.
- Other information required to reopen the completed report.

Reports remain available according to the faction's cache settings until they are deleted or automatically expire.

Because Cached Reports are faction-based, other authorised RWPH users belonging to the same faction can access those reports.

### Licence and payment records

RWPH retains service records required to manage licence access and verify Xanax payments.

These may include:

- Torn player identification.
- Faction identification.
- Alliance licence coverage.
- Licence status.
- Licence expiry dates.
- Pending payment codes.
- Completed licence payment records.

These service records are separate from the API key saved locally on your device.

### Your privacy controls

You can:

- Replace your saved API key.
- Revoke your API key through Torn.
- Delete your faction's cached reports where authorised.
- Enable or disable automatic report deletion.
- Choose the automatic deletion period.
- Choose whether to use payment, export and newsletter features.
- Close or lock RWPH when you have finished using it.

For additional information, open **Help → API Key & Privacy** inside RWPH.

---

## User-Controlled Torn Actions

RWPH is designed to assist with ranked-war calculations, payment preparation and report management.

RWPH provides controls that help populate and activate Torn's existing visible forms.

The script requires individual user interactions for supported payment actions, including:

- Opening Torn's sending controls.
- Prefilling payment recipients.
- Prefilling payment amounts.
- Prefilling licence payment message codes.
- Opening Torn's payment confirmation.
- Activating verified native confirmation controls.

RWPH does not automatically process an entire faction payment list without user interaction.

You must review each recipient, amount and confirmation before proceeding.

Automatic advancement to the next payment page does not guarantee that Torn successfully processed the previous payment.

Always verify completed transactions through Torn's own payment records.

---

## Common Problems and Troubleshooting

| Problem | Recommended solution |
|---|---|
| **RWPH launcher is missing** | Confirm RWPH is enabled in your userscript manager or Torn PDA, open your faction page and refresh Torn. |
| **Multiple RWPH panels or launchers appear** | Ensure only one RWPH edition is installed and enabled. |
| **API key is invalid** | Check that your Torn API key is valid and contains the required access permissions. |
| **Licence cannot be unlocked** | Confirm that your faction has an active licence and that your faction position has the required permissions. |
| **Free trial is unavailable** | Your faction may have already claimed its one-time free trial. |
| **Licence payment is still pending** | Check that you sent the exact Xanax amount with the correct payment code. Do not immediately send another payment. |
| **Payment code has expired** | Reopen Buy / Extend Licence and create a valid payment request. |
| **No Xanax found in your items** | Obtain the required Xanax, confirm it is available in your Items page and retry the wizard action. |
| **Not enough Xanax for the selected licence** | Obtain additional Xanax or select a shorter licence duration. |
| **Open Xanax does not work** | Confirm that the correct inventory category is available, clear any active item search and retry. |
| **Inline licence wizard appears at the top of Items** | Open the Xanax item using the wizard. The latest Inline edition relocates when the appropriate native item controls are open. |
| **Licence prefill does not work** | Check that Torn's correct native sending form is open and retry the current wizard step. |
| **Cannot calculate a ranked war** | Verify your API key, licence, completed war period, payout amount and calculation settings. |
| **Torn API rate limit reached** | Allow the API rate limit to recover before attempting another calculation. |
| **Fair Fight data is unavailable** | Verify that the required detailed attack data is accessible using your API key. |
| **Calculated payouts are unexpected** | Review your calculation preset, scoring values, Member Management adjustments and selected war period. |
| **Cached Reports is full** | Delete an existing report to free one of the five available slots. |
| **A saved report is missing** | Confirm the correct faction is selected and check whether the report was deleted or automatically expired. |
| **A calculation opens Cached Reports instead** | RWPH may have detected an existing report with matching calculation settings, or all five slots may be occupied. |
| **Prefill Name / ID fails** | Confirm that Torn's faction payment controls are open and retry the prefill action. |
| **Prefill Amount fails** | Confirm the correct member is selected and Torn is using Add To Balance mode. |
| **Confirm Add Money does not work** | Verify that Torn is displaying the correct balance confirmation for the selected member and amount. |
| **TornW3B Companion interferes with payments** | Disable Show buttons in TornW3B Companion's Vault Buttons settings and reload Torn. |
| **Payment wizard will not advance** | Resolve any outstanding confirmation or failure message before continuing. |
| **Need to restart a member's payment preparation** | Use the Reset control where available. Check Torn's payment status before retrying. |
| **Newsletter exceeds the character limit** | Remove optional Member Card Stats or choose a more compact newsletter layout. |
| **Theme colours are incorrect** | Open Theme / Colours and select Torn Colour Match or use Reset Theme. |
| **A panel is not displaying correctly** | Refresh Torn, reopen RWPH and verify that the latest compatible userscript is installed. |

---

## Accuracy and Service Availability

RWPH relies on Torn API data, selected war dates, calculation settings, member adjustments, browser compatibility and backend availability.

Calculation results may be affected by:

- Missing or unavailable Torn API data.
- Incorrectly selected war periods.
- Incorrect calculation settings.
- Member exclusions or contribution adjustments.
- Temporary Torn API interruptions.
- API rate limits.
- Changes to Torn's interface.
- Other installed userscripts.
- Browser or Torn PDA updates.
- Temporary RWPH service interruptions.

Always review completed reports before distributing faction payouts.

RWPH assists with the calculation and payment process but cannot guarantee that incorrectly configured calculations or user-confirmed transactions will produce the intended outcome.

---

## Important Information

- RWPH is intended for completed ranked wars.
- Only install and enable one RWPH edition at a time.
- The same userscript supports PC and Torn PDA.
- Always use an appropriate Torn API key.
- Never provide your Torn password.
- Always verify your calculation settings before calculating.
- Review member payouts before starting payments.
- Always confirm the correct recipient and amount.
- Use Add To Balance when distributing ranked-war payouts through the Payment Copy Wizard.
- Never repeat an unverified payment.
- Always send the exact Xanax amount with the correct licence payment code.
- Review generated newsletters before sending them.

By using RWPH and providing a Torn API key, you acknowledge the API key and data-handling disclosure required to provide the RWPH features you choose to use.

---

## Why Use Ranked War Payout Helper?

RWPH brings ranked-war payout management into one integrated system:

- Two interface editions.
- PC, mobile and Torn PDA support.
- Basic and Advanced calculation systems.
- Nine customisable Advanced calculation presets.
- Detailed contribution scoring.
- Actual Fair Fight scoring when the required data is available.
- Configurable Respect-based calculations.
- Member payout adjustments.
- Five cached reports per faction.
- Matching calculation detection.
- Shared faction reports.
- Faction and Alliance licences.
- A 10-day free faction trial for eligible factions.
- Eight-step Xanax Licence Payment Wizard.
- Prominent licence failure alerts.
- Ranked War Payouts Payment Copy Wizard.
- Member payment preparation and reset controls.
- Payment cancellation controls.
- Duplicate submission prevention.
- Automatic payment-page advancement.
- HTML and CSV report exports.
- Customisable payout newsletters.
- Three newsletter layouts.
- Configurable newsletter statistics.
- Newsletter character-limit validation.
- Customisable themes and colours.
- Torn Colour Match default theme.
- 50 selectable RWPH logos.
- Built-in help and troubleshooting.

---

**Ranked War Payout Helper — Spend less time calculating payouts and more time managing your faction.**

Developed by **Evil_Panda_420**.
