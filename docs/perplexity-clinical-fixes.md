# Clinical wording fixes: draft for owner review

Drafted 26 December 2026 on top of commit `fbd0fbb`. Nothing is committed or deployed. Every change needs the owner's review before it goes live.

- **Changed:** 9 findings (C01 to C09), all marked CONFIRMED or REAL BUT OVERSTATED in the second check.
- **Not changed:** C10 (marked WRONG), C11 to C22 (the second check did not cover them) and B01 to B13 (software, not clinical wording).
- **Settled decision (no atropine after heart transplant):** does not arise. The tool never mentions atropine, so there is no card on which to state it, and no finding conflicts with it. Certainty: high.
- **Sources:** I opened each one on 26 December 2026. The live GOV.UK chapters carry the same update dates as the edition the tool was built from (7 November 2025; General information 26 September 2025).
- **Doses:** none in this tool.

## Please decide

1. **C01, surrendering a licence.** GOV.UK contradicts itself. [One page](https://www.gov.uk/driving-medical-conditions) says a driver told to stop for 3 months or more must surrender the licence. [Another](https://www.gov.uk/giving-up-your-driving-licence) calls it voluntary and explains what happens if they do not. The letter therefore says "check whether you need to". Do you want it firmer?
2. **C04, waiting for specialist assessment.** NICE says nobody who has had a blackout should drive while waiting. It does not require referral for a firm diagnosis of uncomplicated faint, situational syncope or postural hypotension, so the new sentence covers only people who are waiting. It appears in every letter from the three cards, including letters for a simple faint. Is that acceptable?
3. **C06, inappropriate shock from a preventive ICD (Group 1).** DVLA's preventive ICD table says stop and notify after any shock. The table it then refers to says inappropriate therapy need not be notified. I followed the preventive ICD table, which is the more cautious. Consider asking DVLA's medical advisers.

## Changed

| ID and verdict | Where | Old on-screen words | New on-screen words | Source and section | How sure |
|---|---|---|---|---|---|
| **C01** Overstated | Patient letter, "What you need to do" (`app.js`) | No mention of surrender or reapplying. | "If you are told not to drive for 3 months or more, check whether you need to surrender your licence: www.gov.uk/driving-medical-conditions. If your licence is surrendered or revoked, you must reapply before driving again, even if the stated time has passed." | GOV.UK: [Surrendering your licence](https://www.gov.uk/driving-medical-conditions); [If you voluntarily surrender your licence](https://www.gov.uk/giving-up-your-driving-licence); [Renewing or reapplying](https://www.gov.uk/driving-medical-conditions/renewing-or-reapplying-for-your-licence) | High on reapplying. Medium on whether surrender is compulsory (decision 1). |
| **C02** Overstated | Key principles, "How the patient notifies" (`index.html`) | "A licence holder may keep their entitlement to drive under Section 88 while DVLA makes enquiries (not if their last licence was revoked or refused on medical grounds)." | "A driver may be able to keep driving under Section 88 while DVLA considers their application, but only if they meet every condition in DVLA leaflet INF188/6. These include meeting the medical standards, and DVLA having received a correct and complete application within the last 12 months. It does not apply if their last licence was revoked or refused on medical grounds, they are disqualified by a court, or they are reapplying after a high-risk offender drink-drive disqualification on or after 1 June 2013." The sentence about the treating doctor is unchanged. | [DVLA INF188/6](https://www.gov.uk/government/publications/inf1886-can-i-drive-while-my-application-is-with-dvla), criteria list, page 2; [DVLA General information: Driving during medical enquiries](https://www.gov.uk/guidance/general-information-assessing-fitness-to-drive#driving-during-medical-enquiries) | High |
| **C03** Overstated | Top banner (`index.html`) | "Notify DVLA yourself only if they cannot or will not, and public safety is at risk (GMC guidance, below)." | "Inform DVLA yourself if the patient cannot understand this advice, or if they keep driving when unfit despite persuasion and this exposes others to a risk of death or serious harm (GMC guidance, below)." | [GMC: Reporting concerns to the DVLA or DVA](https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality---patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva/patients-fitness-to-drive-and-reporting-concerns-to-the-dvla-or-dva), paragraphs 7 and 9 | High |
| **C03** (second place) | Key principles, GMC step 6 (`index.html`) | "If they continue to drive and this exposes others to a risk of death or serious harm, contact DVLA's medical adviser promptly. Try to tell the patient first, and confirm in writing afterwards." | "If they keep driving when unfit, make every reasonable effort to persuade them to stop. If they continue and this exposes others to a risk of death or serious harm, contact DVLA's medical adviser promptly. Try to tell the patient first and consider any objections. Afterwards, confirm in writing and record it in their notes." | Same GMC page, paragraphs 9 and 10 | High |
| **C04** Overstated | Reflex syncope with a reliable prodrome; reflex syncope without one; presyncope, POTS and orthostatic hypotension. Tool note on each card (`conditions.js`). | No such warning. | "Use this card only once the cause is established. Anyone waiting for a specialist assessment of a blackout must not drive in the meantime, even if the rule above says they may (NICE CG109, recommendation 1.5.2.2)." The second sentence is also the first step in the letter, and is in the notes entry (`app.js`). | [NICE CG109](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations), recommendations 1.5.2.2 and 1.2.3.1; [DVLA Appendix D](https://www.gov.uk/guidance/appendices-assessing-fitness-to-drive#appendix-d-transient-loss-of-consciousness-blackouts-and-lost-or-altered-awareness), introduction | High on the rule. Medium on how widely to show it (decision 2). |
| **C04** (second place) | Reflex syncope without a reliable prodrome, "From the guide" note | No note on this card. | "Reflex syncope needs a positive diagnosis on the balance of probability; if no cause can be attributed, use the unexplained loss of consciousness standard." This is the wording already on the "with a reliable prodrome" card. | DVLA Appendix D (link above), Reflex syncope | High |
| **C05** Confirmed | Ablation card title | "Catheter ablation" | "Successful catheter ablation" | [DVLA Cardiovascular: Successful catheter ablation](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#successful-catheter-ablation) | High |
| **C05** | VT ablation with impaired ventricular function, or congenital heart disease, Group 1 | "Arrhythmia must be controlled." | "Arrhythmia must be controlled, with no other disqualifying condition." | Same section, first row | High |
| **C05** | Same row, Group 2 | "Relicensing after arrhythmia controlled for at least 3 months and LVEF at least 40%." | "Relicensing after arrhythmia controlled for at least 3 months and LVEF at least 40%, with no other disqualifying condition." | Same section, first row | High |
| **C05** | Other ablations, Group 1 | "Must not drive for at least 2 days; need not notify DVLA." | "Must not drive for at least 2 days; need not notify DVLA. May then resume if there is no other disqualifying condition." | Same section, second row | High |
| **C05** | Other ablations, Group 2 | "LVEF must be at least 40%." | "LVEF must be at least 40%, with no other disqualifying condition." | Same section, second row | High |
| **C05** | Tool note on the ablation card | No note. | "The guide gives these intervals for successful ablation only. If ablation was unsuccessful or the arrhythmia persists, use the Arrhythmia standard instead." | Same section, and [DVLA: Arrhythmias](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#arrhythmias) | High on the first sentence. Medium-high on the second: DVLA implies it but does not say it, so it is a tool note. |
| **C06** Confirmed | ICD situation 2 | "Appropriate shock or incapacitating anti-tachycardia pacing (for VT or VF)" | "Appropriate shock, or appropriate anti-tachycardia pacing that caused or was likely to cause incapacity (for VT or VF)" | [DVLA: ICD](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#implantable-cardioverter-defibrillator-icd), secondary prevention, rows 1a and 1b | High |
| **C06** | ICD situation 3 | "Inappropriate shock (for example due to AF or programming)" | "Inappropriate shock, or inappropriate anti-tachycardia pacing that caused or was likely to cause incapacity (for example due to AF or programming)" | Same section, rows 1a and 1b | High |
| **C06** | Prophylactic ICD, Group 1 | "If it later delivers a shock or incapacitating anti-tachycardia pacing, apply the secondary prevention rules." | "May resume after 1 month if still asymptomatic and no ICD therapy has been needed. If it later delivers a shock, or anti-tachycardia pacing that caused or was likely to cause incapacity (except during normal clinical testing): must not drive and must notify DVLA, and the secondary prevention rules apply." | [DVLA: Prophylactic ICD](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#prophylactic-icd-primary-prevention), Group 1 | High that it matches this table. Medium on notifying an inappropriate shock (decision 3). |
| **C06** | Prophylactic ICD, Group 2 | "Licence refused or revoked permanently." (start of the rule) | "Must not drive and must notify DVLA. Licence refused or revoked permanently." | Same section, Group 2 | High |
| **C07** Overstated | ACS, successful PCI, Group 1 | "If any of these is not met: 4 weeks." | "If any of these is not met: 4 weeks from the acute event, provided there is no other disqualifying condition." | [DVLA: Acute coronary syndrome](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#ACS), Group 1 | High |
| **C07** | ACS, successful PCI, Group 2 | "the exercise or functional test requirements (Appendix C) are met and there is no other disqualifying condition." | "the exercise or functional test requirements (Appendix C) are met (no test needed for Takotsubo without known coronary artery disease) and there is no other disqualifying condition." | Same section, Group 2 | High |
| **C07** | ACS, second situation | "Not treated by PCI" | "Not treated by successful PCI" | Same section, Group 1 | High |
| **C07** | ACS, second situation, Group 2 | "As above: at least 6 weeks, LVEF at least 40% and functional tests met." | "Licence refused or revoked. May be relicensed after at least 6 weeks if LV ejection fraction is at least 40%, the exercise or functional test requirements (Appendix C) are met (no test needed for Takotsubo without known coronary artery disease) and there is no other disqualifying condition." | Same section, Group 2 | High |
| **C08** Overstated | Unrepaired aortic aneurysm, Group 2 | "5.5 cm or less: may drive but must notify DVLA." | "5.5 cm or less: may drive if there is no other disqualifying condition, but must notify DVLA. Functional test requirements (Appendix C) apply for abdominal, descending thoracic and arch aneurysms." | [DVLA: Aortic aneurysm](https://www.gov.uk/guidance/cardiovascular-disorders-assessing-fitness-to-drive#aortic-aneurysm--ascending-or-descending-thoracic-aorta-which-includes-the-aortic-arch-or-abdominal), introduction, Group 2 cell and footnote | High |
| **C09** Reverted by Claude | Temporary insulin, Group 2 | unchanged | unchanged | The app already shows "Must not drive" and matches the DVLA table wording, so this temporary-insulin change was taken out. |
| **C09** | Insulin-treated diabetes, Group 2 | "Needs full hypoglycaemia awareness," | "Needs a stable condition for at least 1 month before applying, full hypoglycaemia awareness," | Group 2 insulin checks (link above) | High |

## Not changed

No on-screen words changed for these findings, so there are no old or new words to compare. I did not re-check the sources for C11 to C22.

| ID | Finding | Why not changed |
|---|---|---|
| C10 | Single recent severe hypo while awake | The second check marked it WRONG. |
| C11 | Diabetes checklists | Not covered by the second check, so no verdict to act on. |
| C12 | ECT notification sounds optional | Not covered by the second check. |
| C13 | Seizure concessions and Group 2 prerequisites | Not covered by the second check. |
| C14 | Repetitive magnetic stimulation exception | Not covered by the second check. |
| C15 | Number plate and visual field limits | Not covered by the second check. |
| C16 | Stopping narcolepsy treatment | Not covered by the second check. |
| C17 | Group 2 psychiatric relicensing criteria | Not covered by the second check. |
| C18 | Minimal hepatic encephalopathy | Not covered by the second check. |
| C19 | Group 2 cardiac criteria | Not covered by the second check. |
| C20 | Brain tumour summary | Not covered by the second check. |
| C21 | Opioid maintenance eligibility | Not covered by the second check. |
| C22 | Group 2 cancer advice | Not covered by the second check. |
| B01 | Previous patient's identifiers | Software finding; see `docs/perplexity-fixes.md`. |
| B02 | Search and filters | Software finding; see `docs/perplexity-fixes.md`. |
| B03 | "As for Group 1" in Group 2 documents | Software finding; see `docs/perplexity-fixes.md`. |
| B04 | Export drops restrictions | Software finding; see `docs/perplexity-fixes.md`. |
| B05 | Outcome filters | Software finding; see `docs/perplexity-fixes.md`. |
| B06 | Green tick label | Software finding; see `docs/perplexity-fixes.md`. |
| B07 | Mobile menu focus | Software finding; see `docs/perplexity-fixes.md`. |
| B08 | Dialogue focus | Software finding; see `docs/perplexity-fixes.md`. |
| B09 | Copy confirmation | Software finding; see `docs/perplexity-fixes.md`. |
| B10 | Section navigation | Software finding; see `docs/perplexity-fixes.md`. |
| B11 | Offline installation | Software finding; see `docs/perplexity-fixes.md`. |
| B12 | Server error and offline copy | Software finding; see `docs/perplexity-fixes.md`. |
| B13 | Other apps' caches | Software finding; see `docs/perplexity-fixes.md`. |

## Checks

- **Tests:** `npm test` passed 30 of 30 (26 existing, 4 new in `tests/page.test.mjs`). The new tests cover C01 to C09, including the patient letter and notes entry. The project has no build step.
- **Layout:** I viewed the banner, principles panel and ICD card at 360 and 1280 pixels wide, and five other changed cards at 360 only. Nothing overflowed or was clipped.
- **Not checked:** a real phone, a printed letter, or the separate DVLA A3 poster, which may carry the same wording.
- **"Content checked" date:** still 10 October 2026, because only the sections above were re-read.

## Source check by Claude (26 Dec 2026)

Every cited source was read before publishing, and every remaining change matches: GOV.UK surrendering your licence (3 months), INF188/6 Section 88 conditions (PDF), GMC paragraphs 7, 9 and 10, NICE CG109 1.5.2.2, DVLA cardiovascular chapter (successful catheter ablation rows, ICD secondary and primary prevention rows including "except during normal clinical testing", ACS rows including the Takotsubo exemption, aortic aneurysm Group 2 at 5.5 cm or less), and the DVLA diabetes chapter (Group 2 insulin: stable medical condition for at least one month before applying). The C09 temporary-insulin change stays reverted. Nothing dropped.
