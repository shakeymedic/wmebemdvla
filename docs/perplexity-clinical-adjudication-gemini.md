# Independent clinical adjudication of `docs/perplexity-review-astra.md`

Adjudicated on 26 December 2026 against the current working tree (commit `2562f8c`) and primary UK official sources (DVLA November 2025 guidance on GOV.UK, GOV.UK driver-licensing pages and leaflets INF188/6, INF294 and INF188/2, GMC confidentiality guidance, NICE CG109, and UK statutory regulations).

Scope: all findings marked `clinical` and rated `critical` or `high` in `docs/perplexity-review-astra.md`. There were 0 critical clinical findings and 10 high clinical findings (`C01`–`C10`). Line numbers in `app.js` shifted after commit `2562f8c` fixed software bugs; current line numbers are noted below alongside the review's original citations.

## Summary

### Verdict counts (10 findings)

- **CONFIRMED:** 3 (`C05`, `C06`, `C09`)
- **REAL BUT OVERSTATED:** 6 (`C01`, `C02`, `C03`, `C04`, `C07`, `C08`)
- **WRONG:** 1 (`C10`)
- **CANNOT VERIFY:** 0

### ED clinician severity counts

- **urgent:** 3 (`C05`, `C06`, `C09`)
- **important:** 6 (`C01`, `C02`, `C03`, `C04`, `C07`, `C08`)
- **minor:** 1 (`C10`)

### Urgent items

- **C05 (Catheter ablation):** The card heading (`Catheter ablation`) and `Other ablations` row omit that the short 2-day (Group 1) and 2-week (Group 2) bans apply only to successful ablation with no other disqualifying condition. An unsuccessful ablation or persistent incapacitating arrhythmia could plausibly be cleared too early.
- **C06 (ICD):** Anti-tachycardia pacing (ATP) advice omits therapy likely to cause incapacity (even if actual incapacity did not occur while resting), the inappropriate-therapy row omits ATP, Group 1 primary-prevention 1-month return omits remaining asymptomatic with no therapy needed, and Group 2 primary-prevention output omits explicit stop and notification wording.
- **C09 (Group 2 temporary insulin):** The Group 2 rule relies on the `x` glyph alone to convey stopping; the discharge letter strips symbols, leaving only `Must notify DVLA and meet the insulin-treated standards.` with no instruction to stop driving immediately on starting insulin.

---

## C01 · The letter does not explain surrender or reapplication

1. **Current code check (certainty: high):**
   - Checked `app.js:251–306` (review cited `234–258`), `index.html:99–111`, and `conditions.js:54–56`.
   - The claim matches the current code. For Group 1 first unprovoked seizure (`conditions.js:55`), on-screen text states: `"Must not drive and must notify DVLA. Driving must stop for 6 months from the date of the seizure, or 12 months if there is an underlying causative factor that may increase the risk of another seizure."`
   - The generated patient letter (`app.js:281–282`) states: `"- Follow the advice above. If it says you must not drive, do not drive until the stated time has passed and any conditions are met."` and `"- If it says you must notify DVLA, it is your legal responsibility to do so: www.gov.uk/driving-medical-conditions..."` Neither the letter nor `index.html:99–111` mentions licence surrender or reapplying before resuming driving.

2. **UK source check (certainty: high):**
   - Opened [GOV.UK: Medical conditions, disabilities and driving](https://www.gov.uk/driving-medical-conditions), [GOV.UK: Voluntarily surrendering your driving licence](https://www.gov.uk/giving-up-your-driving-licence), [GOV.UK: Renewing or reapplying for your licence](https://www.gov.uk/driving-medical-conditions/renewing-or-reapplying-for-your-licence), and [DVLA: Neurological disorders](https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive#epilepsy-and-seizures).
   - The sources largely support the claim, with one nuance. [GOV.UK: Medical conditions, disabilities and driving](https://www.gov.uk/driving-medical-conditions) states `"You must surrender your licence to DVLA"` if `"your doctor tells you to stop driving for 3 months or more"`, the impairing condition lasts 3 months or more, or medical standards are not met, and that you can `"apply to get your licence back when you meet the medical standards"`. However, [GOV.UK: Voluntarily surrendering your driving licence](https://www.gov.uk/giving-up-your-driving-licence) frames this as `"You can voluntarily surrender your licence"` and notes that if you notify without surrendering, DVLA revokes the licence if unsafe. Either way, once surrendered or revoked, `"You must reapply for a new licence"` and cannot simply resume when the minimum interval expires.

3. **Verdict (certainty: high):** **REAL BUT OVERSTATED** (real gap in the patient discharge letter; lower severity: medium). The letter's wording `"until the stated time has passed"` could mislead a patient whose licence is surrendered or revoked, but the letter already gives the immediate stop instruction and links directly to `www.gov.uk/driving-medical-conditions`, where surrender is explained on the first page, and DVLA's revocation letter explains reapplication.

4. **ED clinician severity (certainty: high):** **important** (unlikely to cause immediate clinical harm in the ED, as immediate cessation and notification are instructed, but worth correcting to avoid later unlicensed driving).

5. **Smallest correct wording change:** In `app.js:281` (patient letter checklist), add one sentence: `"If advised not to drive for 3 months or more, check whether to surrender your licence; if it is surrendered or revoked, you must reapply and hold valid entitlement before driving again."` Sources: [GOV.UK: Medical conditions, disabilities and driving](https://www.gov.uk/driving-medical-conditions) and [GOV.UK: Renewing or reapplying for your licence](https://www.gov.uk/driving-medical-conditions/renewing-or-reapplying-for-your-licence).

---

## C02 · Section 88 is described without key eligibility limits

1. **Current code check (certainty: high):**
   - Checked `index.html:110` (inside the collapsed `Key principles` panel).
   - The claim matches the current code. Exact on-screen text: `"A licence holder may keep their entitlement to drive under Section 88 while DVLA makes enquiries (not if their last licence was revoked or refused on medical grounds). The treating doctor should advise whether it is safe to drive in the meantime."`

2. **UK source check (certainty: high):**
   - Opened [DVLA: General information (Driving during medical enquiries)](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive#driving-during-medical-enquiries), [GOV.UK: INF188/6 publication page](https://www.gov.uk/government/publications/inf1886-can-i-drive-while-my-application-is-with-dvla), and [DVLA leaflet INF188/6 PDF](https://assets.publishing.service.gov.uk/media/64edcf3a13ae1500116e2f5d/inf1886-can-i-drive-while-my-application-is-with-dvla.pdf).
   - The sources support the claim. [DVLA: General information](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive#driving-during-medical-enquiries) states `"a licence holder may retain entitlement to drive under Section 88"`, but excludes both prior medical revocation/refusal and a `"high risk offender re-applying after a drink/drive disqualification from 1 June 2013"`. [INF188/6](https://assets.publishing.service.gov.uk/media/64edcf3a13ae1500116e2f5d/inf1886-can-i-drive-while-my-application-is-with-dvla.pdf) requires all eight criteria, including meeting medical standards, prior valid entitlement for the applied vehicle category, `"DVLA has received your correct and complete application within the last 12 months"`, `"not currently disqualified from driving by a court"`, and no traffic commissioner Group 2 bar.

3. **Verdict (certainty: high):** **REAL BUT OVERSTATED** (real omission of the high-risk offender exclusion and INF188/6 checklist conditions; lower severity: medium). The bullet sits in a collapsed reference panel rather than patient letters, and it already directs the treating doctor to advise whether driving is safe in the meantime, which is the clinical safety gate.

4. **ED clinician severity (certainty: high):** **important** (omitted conditions are legal and administrative licensing checks rather than immediate clinical safety triggers, so acute patient harm is unlikely, though incomplete Section 88 advice risks unlawful driving).

5. **Smallest correct wording change:** Replace `index.html:110` with: `"A driver with an application at DVLA may be able to drive under Section 88 only if all DVLA criteria are met (not if their last licence was revoked or refused on medical grounds, they are court-disqualified, or they are a high-risk drink-drive offender reapplying after 1 June 2013; see INF188/6). The treating doctor should advise whether they meet the medical standards to drive in the meantime."` Sources: [DVLA: General information](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive#driving-during-medical-enquiries) and [GOV.UK: INF188/6](https://www.gov.uk/government/publications/inf1886-can-i-drive-while-my-application-is-with-dvla).

---

## C03 · The public-safety banner conflates two disclosure routes

1. **Current code check (certainty: high):**
   - Checked `index.html:73, 119–128` and `conditions.js:1151`.
   - The claim matches the current code. The top banner (`index.html:73`) states: `"Notify DVLA yourself only if they cannot or will not, and public safety is at risk (GMC guidance, below)."`
   - The expanded `Key principles` list (`index.html:124–126`) separates incapacity (`"If they cannot understand the advice (for example dementia), inform DVLA as soon as practicable."`) from continued unsafe driving (`"If they continue to drive and this exposes others to a risk of death or serious harm, contact DVLA's medical adviser promptly. Try to tell the patient first, and confirm in writing afterwards."`), though it omits persuasion, considering objections, and recording the disclosure. `conditions.js:1151` accurately states the incapacity rule.

2. **UK source check (certainty: high):**
   - Opened [GMC: Patients' fitness to drive and reporting concerns to the DVLA or DVA](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva) and [DVLA: General information](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive).
   - GMC paragraphs 7–10 support the distinction. Paragraph 7 states that if a patient with an impairing condition is `"incapable of understanding this advice"`, you should `"inform the DVLA or DVA as soon as practicable"`. Paragraph 9 applies when a patient continues driving when unfit: `"make every reasonable effort to persuade them to stop"`, then assess whether refusal exposes others to `"risk of death or serious harm"` and disclose promptly if so. Paragraph 10 adds informing the patient beforehand where practicable, `"consider any reasons they give for objecting"`, `"tell your patient in writing once you have done so"`, and making a note on the record. Notably, the banner's shorthand mirrors DVLA's own high-level summary in General Information, but tying disclosure to whether the patient "will not [notify]" rather than whether they continue to drive when unfit is imprecise under GMC paragraph 9.

3. **Verdict (certainty: high):** **REAL BUT OVERSTATED** (real conflation in the top banner; lower severity: medium). The banner explicitly points to `(GMC guidance, below)`, where `index.html:124–126` already separates both routes, and UK clinicians are trained in GMC confidentiality standards.

4. **ED clinician severity (certainty: high):** **important** (material medico-legal and confidentiality wording defect in an always-visible banner, but not `urgent` because the linked GMC steps below separate both routes).

5. **Smallest correct wording change:** In `index.html:73`, replace the last sentence with: `"Inform DVLA yourself if the patient cannot understand the advice, or continues to drive when unfit despite persuasion and exposes others to a risk of death or serious harm (GMC guidance, below)."` In `index.html:126`, add `"try to persuade them to stop"`, `"consider any objections"`, and `"record the disclosure in their notes"`. Source: [GMC: Patients' fitness to drive and reporting concerns to the DVLA or DVA](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva), paragraphs 7–10.

---

## C04 · No interim stop instruction while awaiting blackout assessment

1. **Current code check (certainty: high):**
   - Checked `conditions.js:126–136`, `145–155`, `173`, `212–216`, and `app.js:251–306` (review cited `234–253`).
   - Mostly matches the claim, with an important caveat. `reflex-syncope-prodrome` (`conditions.js:127, 128, 132, 133`) and `reflex-syncope-no-prodrome` (`conditions.js:146`) include branches permitting driving after recovery (`"may drive and need not notify DVLA"` or `"may drive after recovery from the episode"`). However, `reflex-syncope-prodrome` already carries an on-screen `note` (`conditions.js:136`): `"Reflex syncope needs a positive diagnosis on the balance of probability; if no cause can be attributed, use the unexplained loss of consciousness standard."` Similarly, `unexplained-loc` (`conditions.js:173`) states `"This standard applies until a diagnosis is established."`
   - Genuine gaps confirmed in current code: (a) `reflex-syncope-no-prodrome` (`conditions.js:139–155`) has no `note` stating a positive diagnosis is required; (b) no TLoC card mentions stopping driving while awaiting specialist assessment; and (c) `app.js:251–306` does not export card `note` text into the discharge letter or clinical notes entry.

2. **UK source check (certainty: high):**
   - Opened [NICE CG109: Transient loss of consciousness ('blackouts') in over 16s](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations) and [DVLA: Appendices (Appendix D)](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#appendix-d-transient-loss-of-consciousness-blackouts-and-lost-or-altered-awareness).
   - Both sources support the rule. NICE CG109 recommendation 1.5.2.2 directs clinicians to advise all people who have experienced TLoC that they `"must not drive while waiting for a specialist assessment"` (noting recommendations 1.1.4.3–1.1.4.5 and 1.2.3.1 exempt firm initial diagnoses of uncomplicated faint, situational syncope, or postural hypotension from specialist referral). DVLA Appendix D states that `"until a diagnosis is established, the standard for 'unexplained loss of consciousness' will apply"`, and that reflex syncope `"requires a positive diagnosis based on clinical assessment and investigations"`. At the same time, the app's reflex-syncope table rows faithfully reproduce DVLA Appendix D's own table wording.

3. **Verdict (certainty: high on sources, medium on clinical impact):** **REAL BUT OVERSTATED** (real omission of NICE CG109 1.5.2.2 and of the established-diagnosis caveat on `reflex-syncope-no-prodrome` and in exported letters; lower severity: medium). The app already displays the positive-diagnosis and unexplained-LoC rules on `reflex-syncope-prodrome` and `unexplained-loc`, and trained ED clinicians should not select a reflex-syncope card when the cause is unestablished.

4. **ED clinician severity (certainty: medium):** **important** (a clinician making a provisional diagnosis of reflex syncope—especially without a prodrome—while referring to syncope/cardiology clinic could otherwise hand out a letter saying `"may resume driving after recovery"`, though following the existing unexplained-LoC card avoids this).

5. **Smallest correct wording change:** Add to the `reflex-syncope-prodrome`, `reflex-syncope-no-prodrome`, and `presyncope-pots` cards—and include in their exported discharge advice—one sentence: `"This applies only once the diagnosis is established; anyone awaiting specialist assessment for a blackout (TLoC) must not drive in the meantime."` Sources: [NICE CG109, 1.5.2.2](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations) and [DVLA: Appendix D](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#appendix-d-transient-loss-of-consciousness-blackouts-and-lost-or-altered-awareness).

---

## C05 · Unsuccessful ablation can be mistaken for a two-day restriction

1. **Current code check (certainty: high):**
   - Checked `conditions.js:614–630`.
   - The claim matches the current code exactly. The card title (`conditions.js:615`) is `"Catheter ablation"` (not `"Successful catheter ablation"`). Row 2 (`conditions.js:625–627`) is labelled `"Other ablations"` with Group 1 `"Must not drive for at least 2 days; need not notify DVLA."` and Group 2 `"Must not drive for at least 2 weeks; need not notify DVLA. LVEF must be at least 40%."` Neither row mentions procedural success or the absence of another disqualifying condition, and the card has no `note`.

2. **UK source check (certainty: high):**
   - Opened [DVLA: Cardiovascular disorders (Successful catheter ablation and Arrhythmias)](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#successful-catheter-ablation).
   - The source directly supports the claim. The DVLA section heading is `"Successful catheter ablation"`. For other ablations, Group 1 allows resuming at 2 days `"provided there is no other disqualifying condition"`, and Group 2 at 2 weeks `"provided there is no other disqualifying condition and LVEF at least 40%"`. If ablation was unsuccessful and an incapacitating arrhythmia persists, the [DVLA: Arrhythmias](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#arrhythmias) standard requires stopping driving and notifying DVLA, with at least 4 weeks off for Group 1 and revocation for at least 3 months (with LVEF at least 40%) for Group 2.

3. **Verdict (certainty: high):** **CONFIRMED** (real omission of both the `"Successful"` scope and `"no other disqualifying condition"`, and as serious as stated).

4. **ED clinician severity (certainty: high):** **urgent** (a patient discharged or attending ED after an unsuccessful ablation for a paroxysmal incapacitating arrhythmia—potentially in sinus rhythm at the time of consultation—could plausibly be cleared to drive after 2 days for Group 1 or 2 weeks for Group 2 instead of stopping for 4 weeks or 3 months and notifying DVLA).

5. **Smallest correct wording change:** Rename `conditions.js:615` to `'Successful catheter ablation'`, add `'provided there is no other disqualifying condition'` to both Group 1 and Group 2 lines in `conditions.js:621–627`, and add a short `note` (and row caveat): `'If ablation was unsuccessful or arrhythmia persists, apply the Arrhythmias standard.'` Source: [DVLA: Cardiovascular disorders — Successful catheter ablation](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#successful-catheter-ablation).

---

## C06 · ICD advice misses likely incapacity and primary-prevention safeguards

1. **Current code check (certainty: high):**
   - Checked `conditions.js:43, 643–679`.
   - All four parts of the claim match the current code:
     - `conditions.js:654`: `"Appropriate shock or incapacitating anti-tachycardia pacing (for VT or VF)"` omits `"or likely to cause incapacity"`.
     - `conditions.js:659`: `"Inappropriate shock (for example due to AF or programming)"` omits inappropriate ATP associated with or likely to cause incapacity.
     - `conditions.js:675` (Group 1 prophylactic ICD): `"Must not drive for 1 month after implantation and must notify DVLA. If it later delivers a shock or incapacitating anti-tachycardia pacing, apply the secondary prevention rules."` omits remaining asymptomatic, needing no ICD therapy at 1 month, `"likely to cause incapacity"`, and the normal clinical testing exception.
     - `conditions.js:676` (Group 2 prophylactic ICD): `"Licence refused or revoked permanently. This also applies if an ICD is recommended but not implanted or is declined."` omits `"Must not drive and must notify DVLA."` (unlike rows 1–5, which use `G2_ICD_BAR`).

2. **UK source check (certainty: high):**
   - Opened [DVLA: Cardiovascular disorders (ICD and Prophylactic ICD)](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#implantable-cardioverter-defibrillator-icd).
   - The source directly supports all four points. Secondary-prevention row 1b specifies `"anti-tachycardia pacing associated with incapacity or likely to cause incapacity"` (`"whether incapacity is caused by the device or arrhythmia"`), and applies to both inappropriate and appropriate therapy. For Group 1 prophylactic ICD, driving may resume at 1 month only `"if the individual remains asymptomatic and no ICD therapy is needed"`, and subsequent shock or ATP associated with or likely to cause incapacity (`"except during normal clinical testing"`) triggers secondary-prevention restrictions. For Group 2 prophylactic ICD, the table explicitly states `"Must not drive and must notify DVLA. Licence will be refused or revoked permanently."`

3. **Verdict (certainty: high):** **CONFIRMED** (all four omissions are directly verified in the code and DVLA guidance, and are clinically material).

4. **ED clinician severity (certainty: high):** **urgent** (an ED clinician seeing a patient after device-interrogated appropriate ATP for fast VT that occurred at rest without actual syncope could misread `"incapacitating"` as not applying and fail to impose the 6-month ban; similarly, clearing a symptomatic primary-prevention ICD patient at 1 month or omitting explicit stop/notify instructions in a Group 2 letter creates direct safety risk).

5. **Smallest correct wording change:**
   - `conditions.js:654`: `'Appropriate shock, or anti-tachycardia pacing causing or likely to cause incapacity (by device or arrhythmia)'`.
   - `conditions.js:659`: `'Inappropriate shock, or inappropriate anti-tachycardia pacing causing or likely to cause incapacity (for example AF or programming)'`.
   - `conditions.js:675`: `'Must not drive for 1 month after implantation and must notify DVLA. May resume at 1 month if remaining asymptomatic and no ICD therapy is needed. If it later delivers shock therapy or anti-tachycardia pacing causing or likely to cause incapacity (except during normal clinical testing), apply the secondary prevention rules.'`
   - `conditions.js:676`: `'Must not drive and must notify DVLA. Licence refused or revoked permanently. This also applies if an ICD is recommended but not implanted or is declined.'`
   - Source: [DVLA: Cardiovascular disorders — ICD](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#implantable-cardioverter-defibrillator-icd) and [Prophylactic ICD (primary prevention)](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#prophylactic-icd-primary-prevention).

---

## C07 · The ACS options leave out failed PCI and weaken the four-week rule

1. **Current code check (certainty: high):**
   - Checked `conditions.js:549–566`.
   - All three observations match the current code:
     - Row labels (`conditions.js:555, 560`) are `"Treated by successful PCI"` and `"Not treated by PCI"`, leaving unsuccessful PCI unlabelled.
     - `conditions.js:556` (Group 1 successful PCI): `"May resume 1 week after the ACS if no other urgent revascularisation is planned (within 4 weeks), LV ejection fraction is at least 40% before discharge, and there is no other disqualifying condition. If any of these is not met: 4 weeks."` Grammatically, `"If any of these is not met: 4 weeks"` encompasses `"no other disqualifying condition"`.
     - `conditions.js:562` (Group 2 non-PCI): `"Must not drive and must notify DVLA. As above: at least 6 weeks, LVEF at least 40% and functional tests met."` omits `"no other disqualifying condition"`, uses a dangling `"As above:"` in exported letters, and leaves the Takotsubo functional-test exception only in `note` (`conditions.js:565`).

2. **UK source check (certainty: high):**
   - Opened [DVLA: Cardiovascular disorders (Acute coronary syndrome)](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#ACS).
   - The source supports all three points. For Group 1, `"If not treated by successful coronary intervention"` or any 1-week criterion is not met, driving may resume only after 4 weeks `"provided there is no other disqualifying condition"`. For Group 2, all ACS cases require LVEF at least 40%, Appendix C functional tests, and `"there is no other disqualifying condition"`, and `"No functional cardiac test is required in Takotsubo cardiomyopathy"` without known coronary artery disease.

3. **Verdict (certainty: high):** **REAL BUT OVERSTATED** (real wording defects in both groups, especially in the printed Group 1 patient letter; lower severity: medium). A clinician will readily recognise that failed PCI does not fit `"Treated by successful PCI"`, immediate cessation is still instructed on every row, any separate disqualifying condition carries its own rule, and Group 2 ACS licences are revoked and assessed by DVLA before relicensing.

4. **ED clinician severity (certainty: high):** **important** (ACS is a high-volume ED presentation and the Group 1 wording is printed straight into patient letters, so the ambiguous `"If any of these is not met: 4 weeks"` should be fixed promptly, though immediate harm is unlikely).

5. **Smallest correct wording change:**
   - `conditions.js:556`: end with `'If any of the above is not met: 4 weeks from the acute event, provided there is no other disqualifying condition.'`
   - `conditions.js:560`: change `'Not treated by PCI'` to `'Not treated by successful PCI'`.
   - `conditions.js:562`: replace `'As above: ...'` with `'Must not drive and must notify DVLA. Licence refused or revoked. May be relicensed after at least 6 weeks if LVEF is at least 40%, Appendix C functional test requirements are met (not required in Takotsubo without known coronary artery disease), and there is no other disqualifying condition.'` (and add the Takotsubo parenthesis to `conditions.js:557`).
   - Source: [DVLA: Cardiovascular disorders — Acute coronary syndrome](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#ACS).

---

## C08 · Group 2 aneurysm testing appears only after repair

1. **Current code check (certainty: high):**
   - Checked `conditions.js:681–698`.
   - The claim matches the current code. In Row 1 (`Unrepaired aneurysm`, `conditions.js:689`), Group 2 states only: `"5.5 cm or less: may drive but must notify DVLA."` and `"Over 5.5 cm: must not drive and must notify DVLA. Licence refused or revoked."` Functional testing appears only in Row 2 (`After open repair, EVAR or TEVAR`, `conditions.js:694`): `"Functional test requirements apply for abdominal, descending thoracic and arch aneurysms."` Row 1 also omits `"no other disqualifying condition"`.

2. **UK source check (certainty: high):**
   - Opened [DVLA: Cardiovascular disorders (Aortic aneurysm)](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-aneurysm--ascending-or-descending-thoracic-aorta-which-includes-the-aortic-arch-or-abdominal).
   - The source directly supports the factual claim. Both the section introduction and the asterisked table footnote on the Group 2 unrepaired and repaired cell state that `"exercise or other functional test requirements will need to be met in all cases"` involving the abdominal, descending thoracic, or aortic arch aorta, and that driving at 5.5 cm or less requires `"there is no other disqualifying condition"`.
   - Crucially, however, DVLA's own table marks unrepaired ≤5.5 cm Group 2 aneurysms with `!` (`May drive ... Must notify DVLA.*`) rather than `x` (`Must not drive`).

3. **Verdict (certainty: high):** **REAL BUT OVERSTATED** (real misplacement of the functional-testing condition onto only the post-repair row; lower severity: medium). For an unrepaired ≤5.5 cm aneurysm in the ED, the immediate driving instruction (`may drive, must notify DVLA`) is unchanged, and DVLA administers the Appendix C functional test requirement through its Group 2 medical enquiries.

4. **ED clinician severity (certainty: high):** **important** (does not alter the immediate ED stop/notify instruction, so not `urgent`, but should be fixed so clinicians and Group 2 drivers are aware of the functional testing and `"no other disqualifying condition"` requirements before as well as after repair).

5. **Smallest correct wording change:** In `conditions.js:689`, amend the ≤5.5 cm Group 2 line to: `'5.5 cm or less: may drive if there is no other disqualifying condition, but must notify DVLA. Exercise or functional test requirements (Appendix C) must be met for abdominal, descending thoracic and arch aneurysms.'` Source: [DVLA: Cardiovascular disorders — Aortic aneurysm](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-aneurysm--ascending-or-descending-thoracic-aorta-which-includes-the-aortic-arch-or-abdominal).

---

## C09 · Group 2 temporary insulin advice omits the immediate stop

1. **Current code check (certainty: high):**
   - Checked `conditions.js:920–922, 991–995` and `app.js:251–306` (review cited `209–225, 252–253`).
   - The claim matches the current code. `conditions.js:994` (`temporary-insulin`, Group 2) is `['x', 'Must notify DVLA and meet the insulin-treated standards.']`. In `app.js:255`, `rulesFor(row, g).map(([, t]) => t)` strips the `'x'` symbol. Consequently, the generated patient letter and clinical notes entry for a Group 2 driver starting temporary insulin omit any instruction to stop driving—even though the letter's action step (`app.js:281`) says `"If it says you must not drive, do not drive..."`.
   - In `conditions.js:922` (`insulin`, Group 2), immediate cessation when starting insulin is stated (`"Must stop Group 2 driving when starting insulin until DVLA decides, and must notify DVLA."`), but the requirement for at least 1 month of stability before applying is omitted from both Group 2 insulin rows.

2. **UK source check (certainty: high):**
   - Opened [DVLA: Diabetes mellitus](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#temporary-insulin-treatment--including-gestational-diabetes-or-post-myocardial-infarction) and [GOV.UK: Diabetes and driving](https://www.gov.uk/diabetes-driving).
   - The sources directly support the claim. Under temporary insulin treatment, DVLA marks Group 2 with `✘` and `"Must notify DVLA and meet the above standards"`. Under Group 2 insulin checks, applicants must `"stop driving Group 2 vehicles when they commence insulin"` `"until DVLA has made a licensing decision"` and have a `"stable medical condition for at least one month before starting"` a licence application. [GOV.UK: Diabetes and driving](https://www.gov.uk/diabetes-driving) similarly states: `"You must stop driving and tell DVLA when you start insulin treatment."`

3. **Verdict (certainty: high):** **CONFIRMED** (real, exact defect in both the card text and exported discharge letter, and as serious as stated).

4. **ED clinician severity (certainty: high):** **urgent** (a Group 2 lorry or bus driver started on temporary insulin—such as post-MI, in gestational diabetes, or during acute illness—could be handed a discharge letter that never tells them to stop driving immediately, risking a severe hypoglycaemic event while driving a heavy vehicle).

5. **Smallest correct wording change:**
   - `conditions.js:994`: `'Must stop Group 2 driving immediately when starting insulin until DVLA decides, must notify DVLA, and must meet all Group 2 insulin-treated standards (including at least 1 month of stability before applying).'`
   - `conditions.js:922`: add `'at least 1 month of stability before applying,'` before `'4 weeks of stored meter readings'`.
   - Source: [DVLA: Diabetes mellitus — Temporary insulin treatment and Group 2 insulin checks](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#how-dvla-checks-diabetes-management-requirements-for-insulin-treated-group-2-bus-and-lorry-licensing).

---

## C10 · Severe hypoglycaemia advice misses a single recent awake event

1. **Current code check (certainty: high):**
   - Checked `conditions.js:921, 938–944, 964`.
   - The code does say what the review quotes: `severe-hypo` (`conditions.js:939`) bars Group 1 driving for `"2 or more episodes while awake in the last 12 months: must not drive and must notify DVLA"`, and its `unsure` note (`conditions.js:943`) says `"It has no separate rule for a single episode, so check the driver still meets the other criteria (awareness, monitoring) for their treatment."` Meanwhile, `insulin` (`conditions.js:921`) and `sulphonylurea` (`conditions.js:964`) copy the DVLA table phrasing: `"not 2 or more severe hypos while awake in the last 12 months (and the most recent over 3 months ago)"`.

2. **UK source check (certainty: high):**
   - Opened [The Motor Vehicles (Driving Licences) (Amendment) Regulations 2017 (SI 2017/1208), regulation 2](https://www.legislation.gov.uk/uksi/2017/1208/regulation/2/made), [DVLA: Diabetes mellitus](https://www.gov.uk/guidance/diabetes-mellitus-assessing-fitness-to-drive#insulin-treated-diabetes), [DVLA leaflet INF294 (October 2025)](https://assets.publishing.service.gov.uk/media/690b2d50c22e4ed8b05184bd/inf294-a-guide-to-insulin-treated-diabetes-and-driving.pdf), and [DVLA leaflet INF188/2](https://assets.publishing.service.gov.uk/media/69034cd6e2ebc0fb39a51fd7/inf188X2-information-for-drivers-with-diabetes-treated-by-non-insulin.pdf).
   - **The UK law and DVLA guidance do NOT support the review's claim.** Under regulation 72(4)(a) of the Motor Vehicles (Driving Licences) Regulations 1999 (as substituted by [SI 2017/1208](https://www.legislation.gov.uk/uksi/2017/1208/regulation/2/made)), diabetes is a disqualifying Group 1 disability only when a driver has experienced `"two or more episodes of severe hypoglycaemia while awake"` in the previous year `"and the most recent episode occurred during the previous three month period"`. Regulation 72(5)(a) permits licensing for anyone who `"does not fall within paragraph (4)(a)"`. Both limbs must be satisfied for disqualification: the 3-month rule was introduced in 2018 to allow relicensing 3 months after the most recent episode in **recurrent** (2 or more) awake severe hypoglycaemia, not to bar driving for 3 months after a single off-road awake episode.
   - The review misread the DVLA guide's clumsily negated table bullet (`has not experienced 2 or more episodes ... and the most recent episode occurred more than 3 months ago`), ignoring its cross-reference to the recurrent-hypoglycaemia section immediately below (which applies only to `"2 or more episodes of severe hypoglycaemia while awake"`). Both [INF294](https://assets.publishing.service.gov.uk/media/690b2d50c22e4ed8b05184bd/inf294-a-guide-to-insulin-treated-diabetes-and-driving.pdf) (`"2 or more episodes of a severe drop in blood glucose whilst awake"`) and [INF188/2](https://assets.publishing.service.gov.uk/media/69034cd6e2ebc0fb39a51fd7/inf188X2-information-for-drivers-with-diabetes-treated-by-non-insulin.pdf) (`"more than one episode of severe hypoglycaemia within the last 12 months whilst awake"`) confirm no 3-month Group 1 bar applies to a single off-road awake episode, provided awareness is adequate and the driver or clinical team does not consider them `"at high risk of developing low blood glucose"`.

3. **Verdict (certainty: high):** **WRONG** (the governing UK statutory regulations, DVLA's recurrent-hypoglycaemia section, INF294, and INF188/2 refute the claim that a single recent off-road awake episode fails the Group 1 3-month criterion).

4. **ED clinician severity (certainty: high):** **minor** (`severe-hypo` is legally correct not to impose a 3-month Group 1 ban after a single off-road awake episode; the only worthwhile tidy-up is removing the ambiguous parenthetical copied from DVLA on `conditions.js:921, 964` and noting the INF294/INF188/2 high-risk notification trigger).

5. **Smallest correct wording change:** Do not add a 3-month ban for a single off-road Group 1 awake episode. Optionally clarify `conditions.js:921` and `964` to `'not 2 or more severe hypos while awake in the last 12 months with the most recent within the last 3 months'`, and add to `conditions.js:943` that Group 1 drivers must also notify DVLA if they or their clinical team consider them at high risk of severe hypoglycaemia. Sources: [SI 2017/1208, reg 2(2)(a)](https://www.legislation.gov.uk/uksi/2017/1208/regulation/2/made) and [DVLA leaflet INF294](https://assets.publishing.service.gov.uk/media/690b2d50c22e4ed8b05184bd/inf294-a-guide-to-insulin-treated-diabetes-and-driving.pdf).
