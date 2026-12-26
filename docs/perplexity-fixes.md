# Fixes from the Perplexity review

26 December 2026. Works through `docs/perplexity-review-astra.md` (35 findings). There is no `perplexity-security-*.md` file in `docs/`, so no security report was available to work from.

- **Software findings (B01 to B13):** all 13 are real. 10 are fixed. 3 (B04, B05, B12) are partly fixed, and the remainder needs an owner decision.
- **Clinical findings (C01 to C22):** none changed, because each one alters clinical or legal wording. The gaps are real in 21. C10 depends on how an ambiguous DVLA sentence is read.
- **Not real:** none.
- **`conditions.js` is unchanged.** No dose, threshold, interval, symbol or guideline wording was edited.
- **Database security rules:** the project has none, so there is nothing to publish separately.
- Nothing has been committed, pushed or deployed.

## Final results

| Check | Result |
|---|---|
| `npm test` before the work | 6 passed, 0 failed |
| New test set run on the original code | 15 failed, 11 passed. Every B finding has at least one failing test |
| `npm test` on the fixed code | **26 passed, 0 failed, 0 skipped** |
| Build | Not applicable. This is a static site with no build script; the four site scripts pass a syntax check |

Tests ran in desktop Chromium only, at phone and desktop widths. No real phone, Safari, Firefox or screen reader was used.

## Software findings

"Sure" is how confident I am that the fault was real and that the fix works.

| ID | Severity | Result | What changed | Files | Test (name starts with the ID) | Sure |
|---|---|---|---|---|---|---|
| B01 | High | Fixed | Closing the dialogue by any route clears the patient name, number and letter text. | `app.js` | `page.test.mjs`: Close button, Escape and backdrop | High |
| B02 | High | Fixed | Cards that do not match a search or filter are now hidden. | `styles.css` | `page.test.mjs`: 2 tests on visible cards | High |
| B03 | High | Fixed for the six rules named | A Group 2 rule that says only "As for Group 1." is shown as the full Group 1 rule on the card and in both outputs. | `app.js` | `page.test.mjs`: all six rules, card, letter and notes | High |
| B04 | High | **Partly fixed**, rest needs owner decision | Both outputs now always state the situation, so long QT keeps its "QTc over 500 ms" qualifier. Card notes are still not exported (decision 1). | `app.js` | `page.test.mjs`: long QT and Parkinson's | High for the part fixed |
| B05 | High | **Partly fixed**, rest needs owner decision | Filters also recognise "must stop driving", "inform DVLA", "DVLA must be notified" and "DVLA needs to know". Badges and symbols are unchanged (decision 3). | `app.js` | `page.test.mjs`: 6 missed cards now found, 4 unrelated cards still excluded | High |
| B06 | High | Fixed | In the three affected rules the tick's label is now "May drive, but DVLA must still be notified". The key adds "unless the rule says otherwise". | `app.js`, `index.html` | `page.test.mjs`: finds every such tick | High |
| B07 | Medium | Fixed | The closed mobile menu takes no focus. Opening it moves focus in, and dismissing it returns focus to Menu. | `app.js`, `index.html`, `styles.css` | `page.test.mjs`: 2 tests, 320 and 360 px, plus widening the window | High |
| B08 | Medium | Fixed | The page behind the dialogue cannot be reached while it is open. | `app.js` | `page.test.mjs`: Tab and Shift+Tab from both ends | High |
| B09 | Medium | Fixed | "Copied" appears only if the copy worked. Otherwise the existing "Copy failed" message appears. | `app.js` | `page.test.mjs`: failed and successful copy | High |
| B10 | Medium | Fixed | A section link clears the search and filter if they are hiding that section, as condition links already did. | `app.js` | `page.test.mjs`: hidden, repeated and already visible sections | High |
| B11 | High | Fixed | Offline set-up fails unless the page, styles, clinical data and app script are all saved. A failed update keeps the last good copy. Icons, manifest and font stay optional. | `sw.js` | `offline.test.mjs`: 3 tests | High |
| B12 | Medium | **Partly fixed**, rest needs owner decision | A server error (5xx) falls back to the saved copy; a 404 is still passed on. There is no "you are offline" notice (decision 5). | `sw.js` | `offline.test.mjs`: 2 tests | High |
| B13 | Low | Fixed | Only this app's own old caches are deleted. | `sw.js` | `offline.test.mjs`: unrelated cache survives | High |

`tests/helpers.mjs` now shares the browser with the new offline tests, and the README's description of the tests was updated. The offline tests run the real service worker against a local copy of the site with all outside addresses blocked.

### Changes you will notice

- Group 2 insulin and Group 1 brain tumour now appear under "✘ Must not drive", though their badges still say "Conditional".
- Letters for most single-rule cards gain a "Situation" line. Read a few psychiatric ones to check you are happy with the wording in a patient's hands.
- With "Both" selected, the six shared rules show the same text in each column.
- The clinician's name is kept between letters. Only patient details are cleared.

## Owner decisions: software

1. **Which card notes belong in the letter or the notes entry (B04).** Not exported at present:
   - the permanent Group 2 bar after a ventricular arrhythmia that warrants an ICD
   - the stop-and-notify rule for drivers who depend on CGM alarms
   - the provoked seizure exceptions
2. **Other rules that point elsewhere (B03).** Joining the texts automatically could put a shorter Group 1 interval in a Group 2 letter, so each needs its own wording. Affected rules:
   - Group 2: Parkinson's, ACS without PCI ("As above"), symptomatic HCM, overt hepatic encephalopathy, dialysis, severe depression, psychosis, stable mania, cognitive impairment, personality disorder, other mental health conditions, methadone or buprenorphine, medication effects, visual acuity ("Also needs") and OSA
   - Group 1: unstable mania ("the other conditions above")
3. **Symbols and badges (B05).** Should Group 2 insulin be ✘ rather than "!"? Should "should not drive" (Group 2 carotid stenosis) and "driving should stop" (Group 2 repeated transient global amnesia) count as "Must not drive"? They do not at present.
4. **Reflex syncope wording (B06).** The label is corrected, but the rule text itself does not repeat that notification is still required.
5. **Offline notice (B12).** Do you want a visible message when a saved copy is being shown?

## Owner decisions: clinical content

I compared each finding with the wording in this repository and the published source on 26 December 2026. "Sure" is how confident I am that the gap is real, not a clinical sign-off. A clinician should approve the replacement wording.

### High severity

| ID | What needs deciding | Checked against | Sure |
|---|---|---|---|
| C01 | The letter does not say when a licence must be surrendered (told to stop for 3 months or more, or standards not met) or how to get it back. | [GOV.UK: medical conditions and driving](https://www.gov.uk/driving-medical-conditions) | High |
| C02 | The Section 88 text omits the need for a complete application received in the last 12 months, and the disqualification and high-risk offender exclusions. | [DVLA INF188/6](https://assets.publishing.service.gov.uk/media/64edcf3a13ae1500116e2f5d/inf1886-can-i-drive-while-my-application-is-with-dvla.pdf) | High |
| C03 | The banner adds a public safety test for patients who cannot understand the advice. The GMC says to inform DVLA or DVA as soon as practicable in that case. The fuller text lower down is correct. | [GMC, paragraphs 7 to 10](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva) | High |
| C04 | No card says that people with a blackout must not drive while waiting for specialist assessment. Applying this to a confirmed simple faint needs clinical judgement. | [NICE CG109, 1.5.2.2](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations) | High that it is missing, medium on scope |
| C05 | The ablation card does not say the short intervals apply only after a successful procedure. | [DVLA: cardiovascular](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#successful-catheter-ablation) | High |
| C06 | ICD rules omit therapy "likely to cause" incapacity, inappropriate pacing, the condition of staying symptom-free without therapy for 1 month, and the Group 2 stop-and-notify wording for preventive ICDs. | [DVLA: ICD](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#implantable-cardioverter-defibrillator-icd) | High |
| C07 | An unsuccessful PCI fits neither ACS option. The 4-week route after PCI does not repeat "no other disqualifying condition". | [DVLA: ACS](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#ACS) | High |
| C08 | Group 2 functional testing is shown only after aneurysm repair. DVLA requires it for all abdominal, descending thoracic and arch aneurysms. | [DVLA: aortic aneurysm](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-aneurysm--ascending-or-descending-thoracic-aorta-which-includes-the-aortic-arch-or-abdominal) | High |
| C09 | The Group 2 temporary insulin rule does not say to stop driving until DVLA decides. Neither Group 2 insulin rule mentions one month of stability before applying. | [DVLA: Group 2 insulin checks](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#how-dvla-checks-diabetes-management-requirements-for-insulin-treated-group-2-bus-and-lorry-licensing) | High |
| C10 | Does a single severe awake hypo in the last 3 months stop a Group 1 driver? DVLA's sentence can be read either way. Consider asking DVLA's medical advisers. | [DVLA: insulin](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#insulin-treated-diabetes) | Medium |

### Medium severity

| ID | What needs deciding | Checked against | Sure |
|---|---|---|---|
| C11 | Diabetes rules omit Appendix E, review and complication conditions, and the 2-hour maximum from the pre-drive test. | [DVLA: diabetes](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive) | High |
| C12 | ECT: "should be advised to notify" is softer than DVLA's "must notify". After the B03 fix this wording also appears in Group 2 letters, so it is worth settling early. | [DVLA: ECT](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#electroconvulsive-therapy) | High |
| C13 | The "only ever while asleep" label hides the 3-year route, which applies whatever the earlier history. The Group 2 isolated seizure rule omits medication given for a seizure, a full licence and no continuing increased risk. I did not confirm the "documented change" point. | [DVLA: epilepsy](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#epilepsy-and-seizures) | High, except the point noted |
| C14 | The repetitive TMS exception omits seizures during treatment. Single-pulse TMS follows the unprovoked seizure rules. | [DVLA: TMS](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#seizures-associated-with-transcranial-magnetic-stimulation-tms) | High |
| C15 | Omits 20.5 m for older number plates, the Group 2 missed-points limit, and what a diplopia report must confirm. I did not check the "per meridian" lens point. | [DVLA: vision](https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive#minimum-eyesight-standards--all-drivers) | High, except the point noted |
| C16 | No rule for stopping narcolepsy treatment (Group 1: at least 1 month of stable control; Group 2: specialist confirmation). | [DVLA: central hypersomnias](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#primarycentral-hypersomnias--including-narcolepsy-type-1-narcolepsy-with-cataplexy-and-type-2) | High |
| C17 | Group 2 unstable mania and schizophrenia omit adherence, medication effects or insight. Group 1 schizophrenia omits the concentration, memory and distraction test. | [DVLA: psychiatric](https://www.gov.uk/guidance/psychiatric-disorders-assessing-fitness-to-drive#hypomania-or-mania) | High |
| C18 | Minimal hepatic encephalopathy omits the features that "almost certainly mean unfit to drive". | [DVLA: hepatic encephalopathy](https://www.gov.uk/guidance/miscellaneous-conditions-assessing-fitness-to-drive#hepatic-encephalopathy) | High |
| C19 | Group 2 omissions: controlled symptoms (heart failure), alternatives to the treadmill test and the calculator's limits (HCM), follow-up and failed-test rules (severe aortic stenosis), and syncope standards (pulmonary hypertension). | [DVLA: cardiovascular](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive) | High |
| C20 | Brain tumour summary omits that any childhood tumour must be notified, and the exception for metastases found incidentally on staging scans. | [DVLA: brain tumours](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#brain-tumours) | High |
| C21 | Methadone or buprenorphine: omits extra use of prescribed drugs, and attendance and toxicology checks. | [DVLA: treatment programmes](https://www.gov.uk/guidance/drug-or-alcohol-misuse-or-dependence-assessing-fitness-to-drive#note-on-methadonebuprenorphine-treatment-programmes) | High |
| C22 | Group 2 cancer omits limb or general impairment and treatment effects. Both groups omit the vision requirement for eye cancer. | [DVLA: cancers](https://www.gov.uk/guidance/miscellaneous-conditions-assessing-fitness-to-drive#cancers--not-covered-in-other-sections) | High |
