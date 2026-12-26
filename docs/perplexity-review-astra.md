# EM Evidence | DVLA fitness to drive: clinical and software review

| ID | Finding | Type | Severity | Confidence |
|---|---|---|---|---|
| B01 | Previous patient’s identifiers enter a new letter | bug | high | high |
| B02 | Search and filters show cards they say are hidden | bug | high | high |
| B03 | Six Group 2 documents contain no usable rule | bug | high | high |
| B04 | Export drops restrictions that override the displayed rule | bug | high | high |
| B05 | Outcome filters miss explicit stop and notification instructions | bug | high | high |
| B06 | A green tick incorrectly says notification is unnecessary | bug | high | high |
| B07 | Closed mobile menu still takes keyboard focus | bug | medium | high |
| B08 | Keyboard focus escapes the discharge dialogue | bug | medium | high |
| B09 | Copy confirms success even when nothing was copied | bug | medium | high |
| B10 | Section navigation can point to an invisible target | bug | medium | high |
| B11 | Offline installation succeeds without the clinical dataset | bug | high | medium |
| B12 | A server error bypasses a usable offline copy | bug | medium | high |
| B13 | Activation deletes unrelated same-origin caches | bug | low | high |
| C01 | The letter does not explain surrender or reapplication | clinical | high | high |
| C02 | Section 88 is described without key eligibility limits | clinical | high | high |
| C03 | The public-safety banner conflates two disclosure routes | clinical | high | high |
| C04 | No interim stop instruction while awaiting blackout assessment | clinical | high | medium |
| C05 | Unsuccessful ablation can be mistaken for a two-day restriction | clinical | high | high |
| C06 | ICD advice misses likely incapacity and primary-prevention safeguards | clinical | high | high |
| C07 | The ACS options leave out failed PCI and weaken the four-week rule | clinical | high | high |
| C08 | Group 2 aneurysm testing appears only after repair | clinical | high | high |
| C09 | Group 2 temporary insulin advice omits the immediate stop | clinical | high | high |
| C10 | Severe hypoglycaemia advice misses a single recent awake event | clinical | high | medium |
| C11 | Diabetes checklists omit licensing and monitoring conditions | clinical | medium | high |
| C12 | ECT notification sounds optional | clinical | medium | high |
| C13 | Seizure concessions and Group 2 prerequisites are incomplete | clinical | medium | high |
| C14 | Repetitive magnetic stimulation exception starts too late | clinical | medium | high |
| C15 | Visual eligibility omits the older plate and field-test limits | clinical | medium | high |
| C16 | Stopping narcolepsy treatment has a separate driving rule | clinical | medium | high |
| C17 | Group 2 psychiatric relicensing criteria are incomplete | clinical | medium | high |
| C18 | Minimal hepatic encephalopathy lacks the unsafe-driving exceptions | clinical | medium | high |
| C19 | Several Group 2 cardiac pathways omit decision-changing criteria | clinical | medium | high |
| C20 | Brain tumour summary misses a notification override and observation exception | clinical | medium | medium |
| C21 | Opioid maintenance eligibility does not distinguish extra prescribed use | clinical | medium | high |
| C22 | Group 2 cancer advice stops at metastatic and seizure risk | clinical | medium | high |

**26 December 2026 · Revision `8a2ffa6` · 35 findings:** 0 critical, 17 high, 17 medium and 1 low. Prioritise preventing wrong-patient letters, restoring reliable search, and making each discharge document clinically self-contained. A high rating means a plausible route to incorrect driving advice, loss of confidentiality or loss of the core tool, not evidence that harm occurred.

## What was checked

- **Clinical scope:** All 96 conditions, 141 scenarios and 282 group-specific rule sets, including card notes, tool qualifications, common advice and the principles panel. This is a licensing reference, not a dosing tool. There are no drug doses, arithmetic calculators or implemented risk-score algorithms. The review covered the stated thresholds, classifications, intervals, monitoring, notification and return criteria, not calculations by external tools.
- **Source selection:** The [RCUK 2025 post-resuscitation guidance](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/post-resuscitation-care-guidelines) does not supply a competing licence table. [NICE CG109](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations) directs clinicians to DVLA. The [DVLA professional guide](https://www.gov.uk/guidance/assessing-fitness-to-drive-a-guide-for-medical-professionals) retrieved for this review showed 7 November 2025 as its last update. All 96 configured section IDs existed in the fetched GOV.UK HTML. I compared the rule text with the relevant chapters and checked the reported discrepancies in the source passages. An existing anchor does not prove a summary is correct.
- **Coverage:** [General duties](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive), [neurology](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive), [cardiovascular](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive), [diabetes](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive), [psychiatry](https://www.gov.uk/guidance/psychiatric-disorders-assessing-fitness-to-drive), [substances](https://www.gov.uk/guidance/drug-or-alcohol-misuse-or-dependence-assessing-fitness-to-drive), [vision](https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive), [renal and respiratory](https://www.gov.uk/guidance/renal-and-respiratory-disorders-assessing-fitness-to-drive), [miscellaneous](https://www.gov.uk/guidance/miscellaneous-conditions-assessing-fitness-to-drive) and [appendices](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive); also [GMC disclosure](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva), [DVA notification](https://www.nidirect.gov.uk/articles/how-tell-dva-about-medical-condition) and [DfT drug-driving advice](https://www.gov.uk/government/publications/drug-driving-and-medicine-advice-for-healthcare-professionals/drug-driving-guidance-for-healthcare-professionals). Findings distinguish a wrong rule from a missing qualifier capable of changing advice. They do not treat every omitted detail as an error.
- **Local verification:** `npm test` passed 6/6, none skipped. Network-blocked Chromium checks used synthetic data and the repository’s test helper. All 564 scenario × group × output combinations included the stored group text, which does not establish clinical completeness. I checked portrait layouts at 320 × 568 and 360 × 640, landscape dialogue dimensions at 568 × 320 and 640 × 360, and desktop at 1280 × 740. Service-worker checks ran the repository script with in-memory cache and network doubles, not a production site.
- **Confidence:** High means a reproduced behaviour, deterministic code path or direct source comparison. Medium means the source rule is clear but the effect of its omission depends on additional clinical circumstances, or the practical consequence was inferred from simulation. Severity is a judgement about potential consequences. Simulator observations describe the tested failure conditions, not their rate on real devices.

## Software findings

### B01 · Previous patient’s identifiers enter a new letter

**bug · high severity · high confidence**  
`app.js:186–213, 242–249, 373–384`; `index.html:162–181`

Enter a dummy name and number for first seizure, close the dialogue, then open Stroke. Both identifiers appear in the new preview without re-entry. Copy and Print use that preview. Closing hides the dialogue but leaves its fields, rendered text and last output mode in the page. This is same-tab carry-over, not evidence of network transmission or permanent storage.

**Suggested fix:** Clear patient fields, preview and case state on every close path and initialise a fresh letter on open. If continuing the same patient is useful, make it an explicit choice. Test Close, Escape and backdrop dismissal.

### B02 · Search and filters show cards they say are hidden

**bug · high severity · high confidence**  
`styles.css:168–171`; `app.js:132–145`; `tests/conditions.test.mjs:59–67`

With All selected, search for `NSTEMI`. The count says 1 of 96, but Chromium displays 23 cards, starting with angina. Only ACS matches. The author rule `.card { display: flex }` overrides the browser’s default hiding of individual cards. Entire non-matching sections still disappear. Reproduced at 320, 360 and 1280 CSS pixels. The test checks the flag and count, not the rendered non-matches.

**Suggested fix:** Add `.card[hidden] { display: none; }` or scope flex to visible cards. Assert the exact visible card IDs and tab stops for search and both filters.

### B03 · Six Group 2 documents contain no usable rule

**bug · high severity · high confidence**  
`conditions.js:1119, 1202, 1388, 1399, 1410, 1421`; `app.js:205–225, 249–253`; `styles.css:196`

The entire rule in both outputs is “As for Group 1.” for neurodevelopmental conditions, ECT, respiratory disorders, surgery, temporary conditions and fractures. Group 2 alone also hides the referenced text on screen. For ECT this loses the acute-course stop, notification and 48-hour anaesthetic restriction in the [DVLA: ECT guidance](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#electroconvulsive-therapy). Unstable mania also refers to “other conditions above” that are absent from its selected output (`conditions.js:1093`).

**Suggested fix:** Resolve shared rules into complete text before rendering, filtering or exporting. Keep Group 2 additions separate. Test each row on its own for missing antecedents, not just the presence of a string.

### B04 · Export drops restrictions that override the displayed rule

**bug · high severity · high confidence**  
`app.js:205–225, 249–253`; `conditions.js:90–94, 606–610, 833–835, 920–924`

Only the selected group’s text is copied. Neither notes nor tool warnings are included, and the situation is omitted for all 66 single-row cards. The generated Group 2 arrhythmia letter offers possible relicensing after three months without the permanent bar for ventricular arrhythmia warranting an ICD, even if not implanted ([DVLA: arrhythmias](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#arrhythmias)). Group 1 long-QT output loses the qualifying history or QTc >500 ms. The insulin output loses the stop-and-notify rule for reliance on CGM alarms ([DVLA: long QT](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#long-qt-syndrome); [DVLA: CGM](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#continuous-glucose-monitoring-systems-cgm)).

**Suggested fix:** Make applicability and overriding exceptions part of the selected rule in both outputs. Ask about the ICD indication before offering the general timetable. Carry through the relevant provoked-seizure exceptions and monitoring requirements, rather than pasting all editorial notes into every letter.

### B05 · Outcome filters miss explicit stop and notification instructions

**bug · high severity · high confidence**  
`app.js:11, 124–129`; `conditions.js:103–104, 921–922, 1118–1119, 1201–1202`

In Group 2, “starting insulin” plus Must not drive gives zero matches. The rule says to stop, but its symbol is `!`. “electroconvulsive therapy” plus Must notify DVLA also gives zero because the Group 2 wording points to another group. “Inform DVLA” at line 104 is not recognised by the regular expression either. These are incorrect counts independently of B02.

**Suggested fix:** Represent stop and notification as separate, scenario-specific fields, including conditional triggers. Derive filters, badges and accessible labels from the same resolved data. Add these zero-result cases as regression tests.

### B06 · A green tick incorrectly says notification is unnecessary

**bug · high severity · high confidence**  
`app.js:4–8, 52–54`; `index.html:77–80`; `conditions.js:128, 133, 146`

The legend, tooltip and accessible label define every tick as “May drive and need not notify DVLA”. For Group 2 reflex syncope with reliable warning, avoidable provocation and no episode at the wheel, the tick contradicts the notification instruction immediately above it. The same conflict occurs for Group 1 after a single episode without reliable warning ([DVLA: with prodrome](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#reflex-syncope-often-referred-to-as-vasovagal-syncope-with-a-reliable-prodrome); [DVLA: without prodrome](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#reflex-syncope-without-a-reliable-prodrome)).

**Suggested fix:** Use a separate driving status and notification status. In these branches explicitly say that driving can resume after recovery but notification is still required, in the text as well as the accessible name.

### B07 · Closed mobile menu still takes keyboard focus

**bug · medium severity · high confidence**  
`styles.css:248–253`; `app.js:173–182`; `index.html:21–51`

At 320 and 360 px, Tab from Menu went to the off-screen logo and then licence buttons while the drawer was closed. At 320 px the right edge of Group 1 was about 167 px left of the viewport. An invisible focused button can change the group.

**Suggested fix:** Make the closed mobile drawer inert, restore it at desktop widths, move focus inside on open and return focus to Menu on dismiss. Keep the covered page out of the tab order while open.

### B08 · Keyboard focus escapes the discharge dialogue

**bug · medium severity · high confidence**  
`index.html:144–187`; `app.js:186–203, 388–392`

With the modal visible, Shift+Tab from Close focuses a background link. Reproduced at all three portrait/desktop widths. `aria-modal` does not prevent background interaction.

**Suggested fix:** Use a native modal dialogue or make the background inert and contain Tab in both directions. Keep Escape and the existing return to the opener. Test both ends of the tab order.

### B09 · Copy confirms success even when nothing was copied

**bug · medium severity · high confidence**  
`app.js:267–286`

With the Clipboard API unavailable and the fallback forced to return false, the button still said “Copied”. The fallback checks exceptions but ignores a false result. A subsequent paste could use unrelated previous clipboard contents.

**Suggested fix:** Confirm success only for a resolved Clipboard API call or a true fallback result. On failure offer selectable text and announce that copying failed.

### B10 · Section navigation can point to an invisible target

**bug · medium severity · high confidence**  
`app.js:40–49, 132–145, 314–328`

Search for NSTEMI, then follow Vision from the menu. The hash becomes `#cat-vision` but the section has no rendered box. Only condition links can currently clear conflicting filters.

**Suggested fix:** Disable empty destinations with a clear explanation, or show a “clear filters and go” action that reveals the target before scrolling and moving focus.

### B11 · Offline installation succeeds without the clinical dataset

**bug · high severity · medium confidence**  
`sw.js:7–26, 41–65`; `app.js:340–346`

In a local service-worker simulation, rejecting the required `conditions.js` precache request while optional external resources were unavailable still reached `skipWaiting()`. Offline navigation then returned the HTML and app script but no data script. Initialisation depends on constants from that file, so no condition list can be built. The existing file-based tests block service workers.

**Suggested fix:** Install a versioned, complete core cache and reject installation if any required asset fails. Keep optional fonts separate and retain the last complete version. Test a failed update followed by a cold offline launch.

### B12 · A server error bypasses a usable offline copy

**bug · medium severity · high confidence**  
`sw.js:41–65`

With a good cached copy and a simulated immediate HTTP 503, the worker returned 503 for both navigation and `conditions.js`. The same cache worked on network rejection. A fulfilled error response wins the race and clears the timeout.

**Suggested fix:** For transient server errors on required assets, fall back to the last complete release if available. Show the cached clinical edition and an offline/stale warning. Test a 503 separately from a disconnected network.

### B13 · Activation deletes unrelated same-origin caches

**bug · low severity · high confidence**  
`sw.js:29–34`

In the isolated activation test the worker deleted a dummy `other-app-cache` as well as targeting old versions. The predicate selects every cache except the current one. Impact requires another cache on the same origin; no production co-hosting is assumed.

**Suggested fix:** Delete only old caches with this app’s own prefix. Test activation with an unrelated cache present.

## Clinical and professional guidance findings

### C01 · The letter does not explain surrender or reapplication

**clinical · high severity · high confidence**  
`app.js:234–258`; `index.html:99–110`; `conditions.js:54–56`

For a [Group 1 first unprovoked seizure](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#epilepsy-and-seizures) the patient gets a six-month minimum and a notification instruction, but no surrender or reapplication step. [DVLA: medical conditions, disabilities and driving](https://www.gov.uk/driving-medical-conditions) separately requires surrender when a doctor says to stop for three months or more, when unsafe impairment lasts that long, or when the medical standards are not met. Waiting out the interval does not restore a surrendered or revoked licence.

**Suggested fix:** Distinguish stopping, notifying, surrendering and regaining entitlement. Include the applicable surrender instruction, route back and a warning not to resume without valid entitlement. Do not infer a fixed return date from the minimum period.

### C02 · Section 88 is described without key eligibility limits

**clinical · high severity · high confidence**  
`index.html:110`

The text mentions medical enquiries and previous medical refusal or revocation but omits the application and other limits. [DVLA: INF188/6, eligibility checklist](https://assets.publishing.service.gov.uk/media/64edcf3a13ae1500116e2f5d/inf1886-can-i-drive-while-my-application-is-with-dvla.pdf) requires, among other things, a correct and complete application received within the last 12 months, appropriate prior entitlement and no current disqualification. The [DVLA: medical enquiries section](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive#driving-during-medical-enquiries) also excludes the specified high-risk drink-drive reapplications from 1 June 2013.

**Suggested fix:** Link the checklist and state that a pending enquiry or medical reassurance alone does not confer entitlement. Confirm the application, vehicle category, fitness and exclusions before discussing continued driving.

### C03 · The public-safety banner conflates two disclosure routes

**clinical · high severity · high confidence**  
`index.html:73, 119–128`; `conditions.js:1151`

The banner says clinicians should notify only if the driver cannot or will not and public safety is at risk. That adds a condition to the incapacity route and could also deter disclosure when someone has notified but keeps driving. [GMC paragraphs 7–10](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva) distinguish inability to understand (inform DVLA/DVA as soon as practicable) from continued unsafe driving (try to persuade, assess risk of death or serious harm, disclose promptly if indicated). The expanded text partly corrects the banner.

**Suggested fix:** Replace the single “only if” rule with the two routes. Include considering objections, advance warning where practicable, written confirmation and recording the disclosure.

### C04 · No interim stop instruction while awaiting blackout assessment

**clinical · high severity · medium confidence**  
`conditions.js:126–136, 145–152, 212–216`; `app.js:234–253`

Some reflex-syncope branches allow driving after recovery. They do not distinguish an established uncomplicated diagnosis from a person still awaiting specialist assessment. [NICE CG109, 1.5.2.1–2](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations#driving) says people with TLoC must not drive while awaiting that assessment. [DVLA: Appendix D](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#appendix-d-transient-loss-of-consciousness-blackouts-and-lost-or-altered-awareness) applies unexplained-loss-of-consciousness standards until a diagnosis is established.

**Suggested fix:** Ask whether specialist assessment for TLoC is pending and whether a diagnosis has been made. Show interim stop advice when applicable in the card and letter. Do not impose referral or a blanket ban on every confirmed uncomplicated faint.

### C05 · Unsuccessful ablation can be mistaken for a two-day restriction

**clinical · high severity · high confidence**  
`conditions.js:614–627`

The heading and “Other ablations” row do not require procedural success. The [DVLA: successful catheter ablation table](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#successful-catheter-ablation) limits the short intervals to successful procedures without another disqualifying condition. Persistent incapacitating arrhythmia can instead require the longer [DVLA: arrhythmia restrictions](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#arrhythmias).

**Suggested fix:** Restrict the card and generated advice to confirmed successful ablation. Route unsuccessful or uncertain cases to the underlying rhythm standard and specialist advice; do not offer automatic return after two days or two weeks.

### C06 · ICD advice misses likely incapacity and primary-prevention safeguards

**clinical · high severity · high confidence**  
`conditions.js:654–660, 674–676`

“Incapacitating” anti-tachycardia pacing misses therapy likely to cause incapacity even if incapacity did not occur. The inappropriate-treatment row mentions only shocks. The Group 1 prophylactic row omits remaining asymptomatic and needing no therapy for one-month return; the Group 2 prophylactic text omits the express stop and notification duty. See [DVLA: ICD requirements](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#implantable-cardioverter-defibrillator-icd) and [DVLA: primary prevention](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#prophylactic-icd-primary-prevention).

**Suggested fix:** Cover actual or likely incapacity due to device or rhythm, distinguish appropriate from inappropriate therapy and exclude normal clinical testing where specified. Require the one-month safeguards and state permanent cessation and notification explicitly for Group 2 implants.

### C07 · The ACS options leave out failed PCI and weaken the four-week rule

**clinical · high severity · high confidence**  
`conditions.js:555–565`

The choices are successful PCI or no PCI. An unsuccessful attempt fits neither. “If any of these is not met: 4 weeks” also applies grammatically to another disqualifying condition. [DVLA: ACS](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#ACS) requires no other disqualification even at four weeks, and places cases without successful intervention on that pathway. Group 2 non-PCI text also drops this condition and the Takotsubo exception is note-only.

**Suggested fix:** Use “no successful PCI”, repeat the no-other-disqualification requirement on both pathways and carry the relevant functional-test exception into the selected output.

### C08 · Group 2 aneurysm testing appears only after repair

**clinical · high severity · high confidence**  
`conditions.js:687–697`

The unrepaired row permits driving at ≤5.5 cm with notification. The [DVLA: aortic aneurysm introduction and footnote](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-aneurysm--ascending-or-descending-thoracic-aorta-which-includes-the-aortic-arch-or-abdominal) requires exercise or other functional criteria in all Group 2 abdominal, descending thoracic and arch cases, not just after repair. The diameter boundary itself is correct.

**Suggested fix:** Apply the site-specific testing condition before the repair split and in both outputs. Retain regular review, check unrepaired segments and route Marfan syndrome or bicuspid aortopathy to their separate standards.

### C09 · Group 2 temporary insulin advice omits the immediate stop

**clinical · high severity · high confidence**  
`conditions.js:920–922, 992–994`; `app.js:209–225, 252–253`

The Group 2 temporary-insulin row has a stop symbol but says only to notify and meet insulin standards. The output strips the symbol. [DVLA: temporary insulin](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#temporary-insulin-treatment--including-gestational-diabetes-or-post-myocardial-infarction) applies the insulin rules; [DVLA: Group 2 checks](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#how-dvla-checks-diabetes-management-requirements-for-insulin-treated-group-2-bus-and-lorry-licensing) requires stopping when insulin starts until a DVLA decision, and stability for at least one month before applying. The latter is also missing from the regular insulin row.

**Suggested fix:** State both requirements directly in both Group 2 insulin pathways, including gestational and post-MI use. Do not imply that notifying or collecting four weeks of readings alone permits driving.

### C10 · Severe hypoglycaemia advice misses a single recent awake event

**clinical · high severity · medium confidence**  
`conditions.js:921, 938–944, 964`

The Group 1 non-driving row and tool note focus on two or more events, directing a single-event check to awareness and monitoring. A single severe awake hypo last week still fails the “most recent episode more than 3 months ago” criterion for [DVLA: insulin](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#insulin-treated-diabetes) and [DVLA: sulphonylureas or glinides](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#managed-by-tablets-carrying-hypoglycaemia-risk). The treatment cards contain this, but the isolated hypo advice does not. It is distinct from the [DVLA: recurrent-event notification rule](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#recurrent-severe-hypoglycaemia-guidance).

**Suggested fix:** Ask about treatment and time since the last severe awake episode. Explain when the driving criteria are not met without inventing a duty to notify for every single off-road event. Preserve the separate while-driving and sleep rules.

### C11 · Diabetes checklists omit licensing and monitoring conditions

**clinical · medium severity · high confidence**  
`conditions.js:921–924, 964–965, 975–982, 1003–1005`

Group 2 “other medication” gives unqualified permission with notification, missing Appendix E, regular review and absence of disqualifying complications. Diet-only omits Appendix E; Group 2 insulin and secretagogue rows also omit exclusions. The Group 2 output for severe hypoglycaemia unrelated to diabetes treatment gives just awareness and history, losing monitoring, risk understanding, public safety and review. The maximum two-hour gap runs from the pre-drive test, not two hours after departure ([DVLA: other medication](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#managed-by-other-medication---such-medication-includes-metformin-dpp-4-inhibitors-gliptins-sglt2-inhibitors-glp-1-agonists-and-non-insulin-injectables); [DVLA: monitoring](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#insulin-treated-diabetes); [DVLA: tablets](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#managed-by-tablets-carrying-hypoglycaemia-risk); [DVLA: other causes of severe hypoglycaemia](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#severe-hypoglycaemia-due-to-causes-other-than-diabetes-management)).

**Suggested fix:** Use shared eligibility checks with treatment-specific additions. Include the pre-drive to first-check interval, Group 2 non-driving-day requirements where applicable, and a direct Appendix E reference. Keep the distinction between adequate and full awareness.

### C12 · ECT notification sounds optional

**clinical · medium severity · high confidence**  
`conditions.js:1200–1204`

“Should be advised to notify” softens the instruction. [DVLA: Appendix F, ECT](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#electroconvulsive-therapy) says to advise the driver that they must notify. The acute course and 48-hour post-anaesthetic rules are separate from the seizure exception.

**Suggested fix:** Use “You must notify DVLA” for both groups. Keep the underlying-condition and anaesthetic restrictions and the qualified maintenance exception.

### C13 · Seizure concessions and Group 2 prerequisites are incomplete

**clinical · medium severity · high confidence**  
`conditions.js:54–57, 67–79, 102–104`

“Only ever while asleep” excludes people with a preceding awake seizure history from the label, although the three-year route can apply regardless of earlier history. The medication-change concession omits a documented physician-advised change. For an isolated Group 2 event, “epilepsy medication” misses medication prescribed to treat a seizure; full ordinary entitlement and no continuing increased risk also matter ([DVLA: epilepsy and concessions](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#epilepsy-and-seizures); [DVLA: isolated Group 2 seizure](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#isolated-seizure); [DVLA: regulation 73](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#regulation-73)).

**Suggested fix:** Separate the lifetime sleep-only and three-year patterns, require documented supervised change and spell out the Group 2 eligibility checks. Make stop and notification explicit in both Group 2 pattern rows.

### C14 · Repetitive magnetic stimulation exception starts too late

**clinical · medium severity · high confidence**  
`conditions.js:90–94`

The note exempts seizures within five minutes of stopping repetitive TMS but not those during treatment. The more specific [DVLA: TMS section](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#seizures-associated-with-transcranial-magnetic-stimulation-tms) covers both and distinguishes single-pulse TMS, which follows unprovoked-seizure rules. The [DVLA: Appendix B list](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#provoked-seizures) alone does not spell out the during-treatment case.

**Suggested fix:** Include “during or within five minutes of cessation of repetitive TMS” and distinguish single-pulse stimulation. Check the underlying condition separately.

### C15 · Visual eligibility omits the older plate and field-test limits

**clinical · medium severity · high confidence**  
`conditions.js:1310–1312, 1321–1323, 1333`

The universal 20 m test misses 20.5 m for the older plate format on cars registered before 1 September 2001. Group 2 needs the general requirements as well as its additional acuities, but “also” has no antecedent in that view. The 160° field must be uninterrupted, with a maximum of three missed points in the specified peripheral letterbox outside the central 30°, subject to contiguity rules. Exceptional uncorrected diplopia needs evidence of satisfactory functional adaptation, not just a report ([DVLA: eyesight](https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive#minimum-eyesight-standards--all-drivers); [DVLA: Group 2 field](https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive#higher-standards-of-field-of-vision--bus-and-lorry-drivers); [DVLA: diplopia](https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive#diplopia)).

**Suggested fix:** Show both number-plate formats, the common test in both groups and the +8 dioptre limit per meridian when glasses are used to meet the standard. Add the missed-point rule or defer field interpretation to formal assessment. Specify what the diplopia report must confirm.

### C16 · Stopping narcolepsy treatment has a separate driving rule

**clinical · medium severity · high confidence**  
`conditions.js:1375–1377`

Only initial licensing criteria are shown. On stopping treatment, [DVLA: primary and central hypersomnias](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#primarycentral-hypersomnias--including-narcolepsy-type-1-narcolepsy-with-cataplexy-and-type-2) advises cessation until at least one month of stable satisfactory symptom control for Group 1, or specialist confirmation of stability and low risk for Group 2.

**Suggested fix:** Add a treatment-discontinuation scenario distinct from the three-month licensing assessment. Preserve the Group 2 review, OSA and on-road requirements.

### C17 · Group 2 psychiatric relicensing criteria are incomplete

**clinical · medium severity · high confidence**  
`conditions.js:1087–1097, 1105–1109`

Unstable mania and schizophrenia can read as if time and a favourable report suffice. [DVLA: mania](https://www.gov.uk/guidance/psychiatric-disorders-assessing-fitness-to-drive#hypomania-or-mania) and [DVLA: schizophrenia](https://www.gov.uk/guidance/psychiatric-disorders-assessing-fitness-to-drive#schizophrenia--and-other-chronic-relapsingremitting-disorders) also require treatment adherence, no driving-impairing medication effects and no lack of insight that compromises safety. Group 1 continuing schizophrenia symptoms must be unlikely to cause significant problems with concentration, memory or distraction.

**Suggested fix:** State the shared criteria in each selected output, including relapse-risk assessment where relevant. Retain the separate stability periods and do not rely on a note or different row to supply conditions.

### C18 · Minimal hepatic encephalopathy lacks the unsafe-driving exceptions

**clinical · medium severity · high confidence**  
`conditions.js:1015–1022`

Group 1 says “May drive” with notification but omits the warning about reversed sleep pattern, poor short-term memory, disorientation and lack of insight or judgement, and the need to consider impaired attention. The [DVLA: hepatic encephalopathy table](https://www.gov.uk/guidance/miscellaneous-conditions-assessing-fitness-to-drive#hepatic-encephalopathy) also requires compliance with advice and follow-up and satisfaction of other relevant standards. Group 2 overt disease refers to an unseen Group 1 interval.

**Suggested fix:** Add the cognitive red flags, specialist assessment and possible formal assessment. For overt disease state six months from recovery in both outputs, with formal assessment necessary for Group 2.

### C19 · Several Group 2 cardiac pathways omit decision-changing criteria

**clinical · medium severity · high confidence**  
`conditions.js:747–752, 769–771, 787–789, 896–898`

After NYHA III/IV, [DVLA: heart failure](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#heart-failure-including-ischaemic-cardiomyopathy-and-dilated-cardiomyopathy) requires controlled symptoms as well as class I/II and LVEF ≥40%. The [DVLA: HCM](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#hypertrophic-cardiomyopathy-hcm) calculator does not apply to non-sarcomeric disease; alternatives include equivalent cycle exercise or, for non-cardiac inability to exercise, MRI enhancement ≤15%. [DVLA: severe aortic stenosis](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-stenosis-to-include-sub-aortic-and-supra-aortic-stenosis) requires satisfactory follow-up and has explicit unsafe/failed exercise criteria. Low-risk [DVLA: pulmonary arterial hypertension](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#pulmonary-arterial-hypertension-including-chronic-thromboembolic-pulmonary-hypertension--an-established-diagnosis-under-the-care-of-a-specialist-centre) still requires the syncope standards.

**Suggested fix:** Add the omitted conditions at the decision point. For severe stenosis flag unsafe testing, symptoms, falling BP or sustained arrhythmia, and distinguish non-cardiac inability to exercise, where a specialist risk report is needed.

### C20 · Brain tumour summary misses a notification override and observation exception

**clinical · medium severity · medium confidence**  
`conditions.js:478–482`

The unqualified very-low-risk observation statement misses the requirement to notify any brain tumour in childhood (age 16 or younger). Conversely, selected asymptomatic metastases discovered incidentally on interval staging scans may allow continued Group 1 driving with notification, unchanged treatment and regular monitoring, unlike untreated advanced disease. The card warns it is a summary but the warning does not reach the letter ([DVLA: brain tumours, introduction and section 2](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#brain-tumours)).

**Suggested fix:** Check childhood history and the precise management category. Do not generate an individual return date from the summary; require the relevant matrix row, seizure history and residual impairment checks.

### C21 · Opioid maintenance eligibility does not distinguish extra prescribed use

**clinical · medium severity · high confidence**  
`conditions.js:1285–1287`

“No non-prescribed drug use” is broader than non-prescribed psychoactive drugs but does not explicitly exclude extra use of prescribed drugs, including benzodiazepines. [DVLA: methadone and buprenorphine programmes](https://www.gov.uk/guidance/drug-or-alcohol-misuse-or-dependence-assessing-fitness-to-drive#note-on-methadonebuprenorphine-treatment-programmes) requires both checks, compliant programme management and sustained stability including appointments and toxicology testing for both groups.

**Suggested fix:** Use the specific substance criteria and programme checks in both outputs. Retain the one- and three-year minimum stability periods, not an automatic entitlement.

### C22 · Group 2 cancer advice stops at metastatic and seizure risk

**clinical · medium severity · high confidence**  
`conditions.js:1441–1443`

The Group 2 row omits driving-relevant limb or general impairment and treatment effects that are addressed for Group 1. [DVLA: cancers not otherwise covered](https://www.gov.uk/guidance/miscellaneous-conditions-assessing-fitness-to-drive#cancers--not-covered-in-other-sections) requires these checks for both groups, and the minimum vision requirements for eye cancers.

**Suggested fix:** Include impairment, treatment effects and relevant vision checks in each group’s advice before considering fitness.

## Areas not checked

- **Real devices and assistive technology:** No physical Android handset, Android WebView, TalkBack, other screen readers, iOS, Firefox, Safari, virtual keyboard, physical printout or end-to-end clinical record paste. Viewport checks are not device certification.
- **Production and offline lifecycle:** No live app, poster, production integrations, actual patient data, real cache eviction, installed-PWA upgrade or field network testing. The service-worker simulation does not establish how often failures occur.
- **Clinical limits:** No patient-specific clearance, verification of individual DVLA decisions, independent validation of external scores, or audit of conditions the app does not cover. Northern Ireland’s notification route was checked, not a separate DVA standards audit. No restricted TOXBASE content or private professional systems were accessed. No formulary dose checks were applicable. This is a source comparison, not independent clinical or legal sign-off.
