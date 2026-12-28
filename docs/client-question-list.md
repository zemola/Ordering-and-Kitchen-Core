# Mishti Ghar Sweets Pvt. Ltd. — Master Client Question List

| Field | Detail |
| :--- | :--- |
| **Client** | Mishti Ghar Sweets Pvt. Ltd., Kolkata |
| **Client Contact for Queries** | Moumita Ghosh (Operations Manager), through the Team Workspace |
| **Other Stakeholders** | Prabir Basak (PB — Managing Director), Subrata Das (SD — Karkhana Head), Arpita Sen (AS — Accounts), LogicVeda Delivery Office (LV) |
| **Project** | TableTurn, Release 1.0 — Sweet Shop Billing, Pre-order and Tray Stock System (`LV/DEL/BRD/2026-241`, v1.0) |
| **Source Documents** | 1. `LV/DEL/BRD/2026-241` (BRD v1.0, pages 1–10)<br>2. `MG_ITEM_RATE_LIST_DEC.xlsx` (`RATE LIST` sheet, `BOX CONTENTS` sheet, and Arpita's notes)<br>3. `MishtiGhar_document_formats.pdf` (Page 1: Counter Bill, Page 2: Pre-Order Slip) |
| **Task Due Date** | Saturday, 26 December 2026 |
| **Status** | Draft — ready for team review, sign-off, and linking in the Team Workspace |

> [!NOTE]
> **How to use this document**
> - **Sections A–E** contain client-facing questions to share with **Moumita Ghosh** via the Team Workspace. Per BRD Section 13, client answers are normally returned within one working day and become part of the requirements; per Annexure A.4, every answer that changes the build must also be recorded with its date in the repository's decision log.
> - **Section F** contains **internal questions for LogicVeda Delivery Office** regarding Annexure A (which is non-negotiable with the client). Do **not** send Section F to the client.
> - Excel row numbers below assume **Row 1 is the header row** (so data rows are **Excel rows 2–47** for the 46 `RATE LIST` rows, and **Excel rows 2–9** for the 8 `BOX CONTENTS` rows).

---

## Priority Legend

| Priority | Meaning |
| :--- | :--- |
| **P0 — Blocker** | Must be resolved before Design Document sign-off (Day 7) or before loading the rate list (Day 14). |
| **P1 — High** | Affects core build logic, offline/stock correctness, printing, day close, or acceptance tests. |
| **P2 — Medium** | Edge cases, formatting clarifications, or operational polish. |

---

## Reading Coverage Sign-Off

Every section of the BRD, menu file, and slip formats must be read by at least one team member. Update the last two columns in the Team Workspace once each member confirms their reading.

| Document | Section / Sheet / Page | Read by (Team Member) | Date Confirmed |
| :--- | :--- | :--- | :--- |
| BRD (`LV/DEL/BRD/2026-241`) | Cover, Version History, Reviewed by, Engagement, Abbreviations (pp. 1–2) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 1 — Purpose (p. 3) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 2 — Background (p. 3) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 3 & 3.1 — Current process & Problems raised (p. 3) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 4 — Objectives (p. 4) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 5 (5.1 Included, 5.2 Not included) — Scope (p. 4) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 6 — Users (p. 4) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.1 — Shops, staff and access (R1–R3) (p. 4) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.2 — Items and rates (R4–R8) (p. 5) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.3 — Counter billing (R9–R12) (p. 5) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.4 — Pre-orders (R13–R17) (p. 5) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.5 — Tray stock and sold out (R18–R21) (p. 5) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.6 — Day summary (R22–R23) (p. 6) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 7.7 — Loading the rate list (R24–R26) (p. 6) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 8 — Existing data (p. 6) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 9 — Printed documents (p. 6) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 10 — Other expectations (p. 7) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 11 — Business rules agreed so far (p. 7) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 12 — Acceptance (p. 7) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 13 — Timeline and reporting (p. 8) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 14 — Assumptions and dependencies (p. 8) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 15 — Open points (p. 8) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Section 16 — Acceptance of this document (p. 8) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Annexure A (A.1–A.4) — Conditions set by LogicVeda (p. 9) | _Pending_ | _YYYY-MM-DD_ |
| BRD | Annexure B — Extract from the client file (p. 10) | _Pending_ | _YYYY-MM-DD_ |
| Menu file (`MG_ITEM_RATE_LIST_DEC.xlsx`) | `RATE LIST` sheet (all 46 data rows + header) | _Pending_ | _YYYY-MM-DD_ |
| Menu file (`MG_ITEM_RATE_LIST_DEC.xlsx`) | `BOX CONTENTS` sheet (all 8 data rows + header) | _Pending_ | _YYYY-MM-DD_ |
| Menu file (`MG_ITEM_RATE_LIST_DEC.xlsx`) | Arpita's notes (4 footnote lines below `BOX CONTENTS`) | _Pending_ | _YYYY-MM-DD_ |
| Slip formats (`MishtiGhar_document_formats.pdf`) | Page 1 — Counter Bill (80 mm) | _Pending_ | _YYYY-MM-DD_ |
| Slip formats (`MishtiGhar_document_formats.pdf`) | Page 2 — Pre-Order Slip | _Pending_ | _YYYY-MM-DD_ |

---

## A. BRD Pre-Existing Open Points (Section 15)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q01** | P0 | BRD Sec. 15 (Open Point 1); Sec. 7.5 (R19); Sec. 12 (#3) | SD | Day 5 | How do pieces convert into kilos for tray stock — **one average weight per sweet across all shops**, or a separate average weight **per shop**? Please also provide the actual average piece weight (in grams) for every sweet sold by piece (e.g., `Rosogolla`, `Rajbhog`, `Chomchom`, `Langcha`, `Jolbhora Sandesh`, `Mango Sandesh`). | _Open_ |
| **Q02** | P0 | BRD Sec. 15 (Open Point 2); Sec. 5.2 (Not included) | MG | Day 7 | Can any shop's electronic scale send weight directly to the billing PC? Note that Sec. 5.2 marks scale integration as **Not included** in Release 1.0 — if any shop does support it, please confirm whether Release 1.0 should still remain manual gram entry. | _Open_ |
| **Q03** | P0 | BRD Sec. 15 (Open Point 3); Sec. 8; `RATE LIST` sheet (`GST` col.) | AS | Before loading (Day 14) | Which GST rate applies to each group/item (sweets, savouries, seasonal items, doi, and gift boxes)? Specifically: (a) Confirm the 3 **blank** GST rows (`MG1042 Nimki 250 g`, `MG1053 POILA BAISAKH BOX`, `MG1048 Assorted Gift Box 12 pc`). (b) Confirm why 5 items are **12%** (`MG1039 Radhaballavi with aloo dum (2 pc)`, `MG1043 Mango Sandesh`, `MG1045 Bijoya Box 500 g`, `MG1047 Jamai Sasthi Thali`, `MG1004 Nolen Gur Rosogolla`) while similar items are **5%**. (c) Confirm `5` and `0.05` entries are meant to be `5%`. (d) **Note:** BRD Sec. 8 mentions `18%` GST, but the actual file contains **zero** `18%` rows — were any `18%` items omitted, or is `18%` not used? | _Open_ |
| **Q04** | P0 | BRD Sec. 15 (Open Point 4); Sec. 7.4 (R13–R17); Sec. 11 (Rule 4) | MG, PB | Day 6 | Can a pre-order be **modified** (items, quantities, collection date/slot, or shop) after the advance is paid? If yes: up to when (before cut-off / before packing?), how are extra advance payments or refunds handled, and how is the karkhana packing list updated? Also, can a guest **cancel** a pre-order before its date, and is the advance refunded in that case? | _Open_ |
| **Q05** | P0 | BRD Sec. 15 (Open Point 5); `MishtiGhar_document_formats.pdf` p. 2 (`Slot: 4-6 pm`) | MG | Day 7 | What are the exact **time slots** for festival pre-order collection (same across all shops or per shop)? Is there a maximum number of pre-orders or total weight allowed per slot? | _Open_ |

---

## B. Rate List Data Quality & Menu File (`MG_ITEM_RATE_LIST_DEC.xlsx` — `RATE LIST` & Notes)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q06** | P0 | BRD Sec. 8; Sec. 14 ("The rate list is final"); `RATE LIST` sheet | MG, AS | Before loading | BRD Sec. 14 states *"The rate list is final"*, yet Sec. 8 and our audit found duplicates, a code collision, 20 blank rates, 3 blank GSTs, missing box quantities, and inactive test items. Please confirm we should obtain your written sign-off on a **cleaned/corrected version** (not raw file load as-is) before Day 14. | _Open_ |
| **Q07** | P0 | BRD Sec. 8; `RATE LIST` sheet (Excel rows 3–4, 7/21, 14/23) | AS, MG | Before loading | Three rows appear **twice verbatim**: `MG1034 Mishti Doi 500 g bhar` (rows 3 & 4), `MG1016 Bhapa Doi (loose)` (rows 7 & 21), and `MG1052 NOLEN GUR SPECIAL BOX` (rows 14 & 23). Confirm we should **deduplicate** each pair into one item (keeping the row report showing both original rows accounted for per R25 & Sec. 12 #7). | _Open_ |
| **Q08** | P0 | BRD Sec. 8; `RATE LIST` sheet (Excel rows 25, 32, 38) | AS, MG | Before loading | **`MG1006` is assigned to two different items**: `Kheer Kadam` (row 25, Kheer, `ACTIVE = N`) and `Sandesh (plain)` (row 32, Chhana, `ACTIVE = Y`). **AND** `Kheer Kadam` also appears separately as **`MG1014`** (row 38, identical rates, group, unit, GST, `ACTIVE = N`). Confirm we should remove/merge row 25 (`MG1006 Kheer Kadam`) into `MG1014` and keep `MG1006` strictly for `Sandesh (plain)` (or assign new codes). | _Open_ |
| **Q09** | P0 | BRD Sec. 8; `RATE LIST` sheet (17 rows / 20 blank cells; see Appendix) | MG, AS | Before loading | There are **20 blank shop-rate cells across 17 rows** (e.g., `MG1027 Rajbhog` pc is blank at Gariahat & Hatibagan; `MG1004 Nolen Gur Rosogolla` is blank at Gariahat; `MG1050 Assorted Gift Box 24 pc` is blank at Salt Lake & New Town). For each blank cell, does it mean **(a) item is not sold at that shop**, or **(b) rate is missing and should be filled in** (base rate or base × 1.05)? | _Open_ |
| **Q10** | P0 | BRD Sec. 7.2 (R5); `RATE LIST` notes ("5 per cent higher"); `RATE LIST` sheet | AS, MG | Before loading | In the `RATE LIST`, Salt Lake and New Town rates are **truncated/floored** to whole rupees rather than standard-rounded (e.g., `15 × 1.05 = 15.75 → 15`, `35 × 1.05 = 36.75 → 36`, `70 × 1.05 = 73.50 → 73`, `150 × 1.05 = 157.50 → 157`, `650 × 1.05 = 682.50 → 682`). Thus `Singara`, `Kachori`, and `Rosogolla` (₹15) have **0% uplift** at Salt Lake & New Town. Confirm these exact floored prices are intentional, and whether future rate updates should use **floor**, **round half-up**, or manual per-shop entry. | _Open_ |
| **Q11** | P0 | `RATE LIST` sheet (row 8 `MG1007`); BRD Sec. 12 (#2); Slip formats p. 1 | MG, SD | Before loading | **`MG1007 Nolen Gur Sandesh`** is marked **`ACTIVE = N`** in the 1 Dec rate list, **yet** it is used as an active example on the Counter Bill (Gariahat: `0.235 kg × 760 = ₹179`) AND in BRD Acceptance Test #2 (Salt Lake: `235 g × 798 = 187.53 → ₹188`). Should `MG1007` be **active**, especially since it is winter season (`Nolen Gur Rosogolla`, `Nolen Gur Special Box`, `Gur Payesh`, and `Patishapta` are active)? | _Open_ |
| **Q12** | P1 | BRD Sec. 7.2 (R7); `RATE LIST` sheet (`Seasonal` & `ACTIVE` cols.) | SD, MG | Day 7 | Please confirm the exact **active status** and **seasonal start/end dates** for all seasonal/inactive items: e.g., why is **`MG1043 Mango Sandesh`** (summer item) marked `ACTIVE = Y` on 1 Dec? Should `Kaju Barfi` (`MG1017`), `Bhapa Doi (loose)` (`MG1016`), `Bhapa Doi cup` (`MG1035`), `Kheer Kadam` (`MG1014`), `Rajbhog` kg (`MG1005`), and `Chomchom` kg (`MG1009`) stay `ACTIVE = N` at launch? Confirm `y` and `Y` mean the same (`active`). | _Open_ |
| **Q13** | P0 | BRD Sec. 7.2 (R4); Sec. 7.5 (R19); Sec. 12 (#3); `RATE LIST` notes | SD, MG | Day 5 | Which **kg and piece SKUs represent the exact same physical sweet** and must share one tray stock pool? Observed pairs:<br>- `MG1002 Rosogolla (spongy)` (kg, `Y`) vs `MG1025 Rosogolla` (pc, `Y`) — *are these the same sweet or two different varieties?*<br>- `MG1005 Rajbhog` (kg, `N`) vs `MG1027 Rajbhog` (pc, `Y`)<br>- `MG1009 Chomchom` (kg, `N`) vs `MG1030 Chomchom` (pc, `Y`)<br>- `MG1011 Langcha` (kg, `y`) vs `MG1031 Langcha` (pc, `Y`)<br>Also, can `Rosogolla`, `Jolbhora Sandesh`, `Nolen Gur Rosogolla`, etc. be sold both ways if only one row exists? | _Open_ |
| **Q14** | P1 | BRD Sec. 8; `RATE LIST` sheet (`UNIT` & `ITEM` cols.) | MG, AS | Before loading | Confirm our proposed standardization of the 13 `UNIT` values:<br>- `KG`, `Kg`, `kg`, `per kg`, `Rs/kg` → **`kg`** (weight)<br>- `PC`, `pc`, `piece`, `per pc`, `Nos` (for `Mango Sandesh`) → **`piece`** (count)<br>- `BOX`, `box`, `Nos` (for `Bijoya Box 1 kg`, `Jamai Sasthi Thali`) → **`box`**<br>- `CUP` (`Bhapa Doi cup`) and `pc` (`Mishti Doi 100 g cup`, `Mishti Doi 500 g bhar`) → confirm whether cups and bhars should be standardized as **`cup`/`bhar`/`piece`**.<br>Also confirm: (a) **`MG1042 Nimki 250 g`** (`per pc`) is a pre-packed 250 g packet; (b) **`MG1039 Radhaballavi with aloo dum (2 pc)`** (`piece`) and **`MG1041 Luchi with cholar dal (4 pc)`** (`PC`) are sold **per plate** of 2/4 pcs (not per individual piece). | _Open_ |
| **Q15** | P2 | BRD Sec. 8; `RATE LIST` sheet (`ITEM` col.) | MG | Before loading | Six rows (5 distinct item names) are in **ALL CAPS**: `SINGARA`, `NOLEN GUR SPECIAL BOX` (×2 rows), `KACHA GOLLA`, `POILA BAISAKH BOX`, `KACHORI`. Confirm we may normalize them to Title Case (matching `BOX CONTENTS` and the rest of the sheet). | _Open_ |
| **Q16** | P1 | `RATE LIST` sheet (`GROUP` col.); BRD Sec. 2; Sec. 7.5 (R18) | SD, MG | Day 7 | The `GROUP` column has 8 values: `Chhana`, `Doi`, `Dry`, `Fried`, `Kheer`, `Savoury`, `Seasonal`, `Gift Box`. Which groups are **made at Kasba karkhana and dispatched in trays** vs **made/fried in-shop** (e.g., `SINGARA`, `KACHORI`, `Radhaballavi`, `Luchi`, `Nimki`)? Is tray stock tracked for **all** groups, or only karkhana sweets + doi? | _Open_ |
| **Q17** | P2 | `RATE LIST` sheet (`ITEM_CODE` col.) | AS | Before loading | Eleven item codes are skipped in the `MG1001`–`MG1053` range (`MG1001`, `MG1003`, `MG1020`, `MG1023`, `MG1026`, `MG1029`, `MG1033`, `MG1036`, `MG1040`, `MG1044`, `MG1049`). Were these discontinued/omitted items, or just unused code numbers? | _Open_ |
| **Q18** | P2 | BRD Sec. 8; `RATE LIST` notes ("46 rate rows and 8 box rows") | AS | Before loading | Confirm Arpita's 4 footnote lines below `BOX CONTENTS` are **informational notes only** and should be excluded from the 46/8 row count in the load report (BRD Sec. 12 #7). | _Open_ |

---

## C. Box Contents (`MG_ITEM_RATE_LIST_DEC.xlsx` — `BOX CONTENTS` Sheet)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q19** | P0 | `BOX CONTENTS` sheet (rows 3, 4, 5, 8); BRD Sec. 7.2 (R6); Sec. 8 | SD, MG | Before loading | **Four boxes are missing item quantities** (cannot deduct tray stock without them):<br>- `Bijoya Box 1 kg`: missing qty for **`Rajbhog`** and **`Rosogolla`**<br>- `Jamai Sasthi Thali`: missing qty for **`Jolbhora Sandesh`**<br>- `Assorted Gift Box 12 pc`: missing qty for **`Mishti Doi 500 g bhar`**<br>- `Nolen Gur Special Box`: missing qty for **`Mishti Doi 100 g cup`** and **`Mishti Doi 500 g bhar`**<br>Please supply the exact piece/cup/bhar count for each. | _Open_ |
| **Q20** | P0 | `BOX CONTENTS` sheet (rows 2, 5, 6, 7); `RATE LIST` sheet | SD, MG, AS | Before loading | **Several box names, quantities, and prices contradict each other** (using Gariahat base piece rates — see Appendix):<br>- `Bijoya Box 500 g` (₹420, GST 12%): contains **6 × 100 g doi cups (= 600 g of doi alone)** plus 8 sweets (exceeds 500 g).<br>- `Assorted Gift Box 12 pc` (₹380, GST blank): known sweets alone total **13 pc** (exceeds 12 pc) plus `Mishti Doi 500 g bhar`.<br>- `Assorted Gift Box 24 pc` (₹720, GST 5%): contains only **10 pc** (known value **₹240** vs box price **₹720**).<br>- `Corporate Box (6 pc + doi)` (₹290, GST 0.05): contains **14 sweets** (not 6 pc) + 4 × 100 g cups + 2 × 500 g bhars (known value **₹710** vs box price **₹290**).<br>Are these sample/typo contents? Please confirm the exact contents and selling price of every box. | _Open_ |
| **Q21** | P0 | `BOX CONTENTS` sheet (rows 7, 9) | SD | Before loading | Notes state **`"changes every Puja"`** for `Corporate Box (6 pc + doi)` and **`"check with Subrata"`** for `Poila Baisakh Box`. Please confirm the current contents to load for both, and whether changing a box's contents later should affect only **future** sales/pre-orders (not already booked pre-orders or past bills). | _Open_ |
| **Q22** | P1 | BRD Sec. 7.2 (R6); Sec. 7.5 (R18–R20); `BOX CONTENTS` sheet | SD, MG | Day 7 | Regarding **box tray-stock logic**: (a) Are boxes **pre-packed at the karkhana** or **assembled at the shop** from loose trays? (b) When a box is sold, confirm its component sweets deduct from tray stock (using Q01 avg piece weight) and its **doi cups/bhars** deduct from cup/bhar stock. (c) If **even one** item inside a box reaches zero stock at a shop, should the **box itself** automatically become sold out there? (d) What happens when a **pre-order** includes boxes — is component stock deducted when **placed**, **packed**, **dispatched**, or **collected**? | _Open_ |
| **Q23** | P2 | `BOX CONTENTS` sheet (`Jamai Sasthi Thali`); `RATE LIST` sheet | MG, SD | Before loading | Confirm whether `Jamai Sasthi Thali` is treated functionally like a **gift box** (same stock deduction rules) or a dine-in/special platter. | _Open_ |

---

## D. BRD Functional & Business Rules Questions (`LV/DEL/BRD/2026-241`)

### D.1 Document Control, Timeline & Acceptance (Cover, Sec. 13, Sec. 14, Sec. 16)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q24** | P1 | BRD Cover (p. 1), Engagement (p. 2), Sec. 13 (p. 8) | MG, LV | Day 3 | The BRD uses relative dates (*"Day 1"*, *"Day 3"*, *"Day 5"*, *"Day 7"*, *"Day 9 to 11"*, *"Day 14"*, *"Day 20"*, *"Day 24"*, *"Day 27 to 30"*, *"Last day of the month"*), while our task is due **Sat, 26 Dec 2026**. Please confirm the exact **calendar dates** for every milestone and Friday 6 pm status note. | _Open_ |
| **Q25** | P2 | BRD Sec. 13 (Day 9–11 change); Sec. 16 (Signatures) | MG, PB | Day 3 | Sec. 16 signature/date blocks for both Moumita Ghosh and the Team Lead are blank — confirm when formal sign-off will be completed. Also, who has authority to submit/approve the one Day 9–11 change request (MG only, or PB too)? | _Open_ |
| **Q26** | P2 | BRD Sec. 14 ("One currency and one time zone") | MG | Day 3 | Confirm currency is **INR (`₹`)** and time zone is **IST (`Asia/Kolkata`)** for all six shops and the karkhana. | _Open_ |
| **Q27** | P2 | BRD Sec. 12 (#9 — client walkthrough) | MG, LV | Day 20 | Who provisions Ms. Ghosh's test account/access to the test server for Day 24 UAT and Day 27–30 walkthrough? Are her *"five ordinary situations"* run using real sample data or fresh seeded test data? | _Open_ |

### D.2 Users, Shops, Extra Counters & Access (Sec. 2, 6, 7.1)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q28** | P1 | BRD Sec. 2 ("~110 staff"); Sec. 6 (42 listed users); Sec. 14 ("≤ 60 signed in") | MG | Day 5 | Are the remaining ~68 staff (e.g., karkhana workers, helpers) non-system users, or might additional accounts be needed? For **R1** (*"one login per person, tied to one shop and one role"*), can counter staff ever cover a **different shop** on festival days, and can a **Shop Manager** also act as a cashier without a second login? | _Open_ |
| **Q29** | P1 | BRD Sec. 7.1 (R2 — extra counters) | PB, MG | Day 7 | How many **regular counters** does each of the 6 shops normally operate? When an extra festival counter is **closed** after Bijoya/festival day, can it be **reopened** for the next festival, and how do its bills/numbers appear in the day summary and history? | _Open_ |
| **Q30** | P2 | BRD Sec. 7.1 (R3); Annexure A.2 | LV, PB | Day 7 | Multi-tenancy allows other sweet shop companies to be added later. Who is authorized to **create/manage new companies** (a platform super-admin role not listed in Sec. 6)? | _Open_ |

### D.3 Items & Rates (Sec. 3, 7.2)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q31** | P2 | BRD Sec. 3 (#3 — "guests sometimes argue that the other way is cheaper") | MG | Day 7 | When a sweet is sold both by piece and by weight, should the billing screen simply let staff pick the mode (piece vs weight), or should it show both rates / warn if one is cheaper? | _Open_ |
| **Q32** | P1 | BRD Sec. 7.2 (R5 — rates per shop) | AS, MG | Day 7 | Can rates be changed **mid-day** or during a festival period? If a rate changes after a **pre-order** is booked (with advance paid), should the pre-order **lock in the rate at booking time** or re-price at collection? | _Open_ |
| **Q33** | P2 | BRD Sec. 7.2 (R7, R8 — seasonal & inactive items) | SD, MG | Day 7 | For **seasonal items** (R7): should dates repeat annually or be updated each year, and should out-of-season items be **hidden** automatically from counter billing? If a pre-order is placed during the season (or while an item is active) for collection *after* the end date / deactivation, can it still be packed and collected? | _Open_ |
| **Q34** | P2 | BRD Sec. 7.2 (missing requirement) | AS | Day 7 | Should **Administrators** be able to edit **GST tax rates** per item in the UI (e.g., if GST slabs change), and are GST rates always the same across all six shops (all in West Bengal)? | _Open_ |

### D.4 Counter Billing, Payments, Cancellations & Offline Mode (Sec. 5.1, 7.3, 10, 11, 12)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q35** | P0 | BRD Sec. 7.3 (R9); Sec. 11 (Rule 2); Sec. 12 (#2) | AS | Day 7 | For `amount = grams × rate per kg / 1000`, rounded to the nearest rupee per line: what tie-breaking rule applies when the fractional part is **exactly `.50`** (round half-up, e.g. `10.50 → 11`, vs round half-to-even)? Is there a minimum/maximum gram weight per line? | _Open_ |
| **Q36** | P0 | BRD Sec. 7.3 (R10); Sec. 11 (Rule 1) | AS, MG | Day 7 | For mixed payments (`cash`, `UPI`, `card`, or mix): (a) Should the billing screen calculate and print **cash tendered / change due**? (b) Should staff record a **UPI / card reference number**, or is no payment-terminal/dynamic-QR integration required in Release 1.0? (c) Are **discounts, complimentary items, exchanges, partial refunds, or carry-bag charges** ever needed? | _Open_ |
| **Q37** | P1 | BRD Sec. 7.3 (R11 — 3 items in < 20 s); Sec. 10 ("staff prefer the keyboard") | MG, PB | Day 7 | Are there specific **keyboard shortcuts**, numeric item codes (e.g., typing `1025` for Rosogolla), or **favourites/quick keys** the staff expect? Do any shops use **barcode scanners** for boxed items? | _Open_ |
| **Q38** | P0 | BRD Sec. 7.3 (R12 — cancelling a bill); Sec. 11 (Rule 5) | AS, MG | Day 7 | When cancelling a bill: (a) Does the **Shop Manager** approve on the counter PC (override PIN/password) or cancel from their own login? (b) Can a **partial bill / single line** be edited/refunded, or only full bill cancellation? (c) Is there a **time limit**, and can a bill be cancelled **after day close**? (d) Should cancelling a bill **automatically restore tray stock** (even if food was opened/spoiled — or should the manager pick restock vs wastage)? (e) Are **Rule 5's reasons** (`guest changed mind`, `wrong entry`, `item not available`, `other + note`) also used for cancelling **pre-orders**? | _Open_ |
| **Q39** | P0 | BRD Sec. 10 ("drops for minutes"); Sec. 12 (#6 — offline Howrah test); **missing from Sec. 7** | MG, PB, SD | Day 7 | **Offline mode is tested in Acceptance #6 but has no functional requirement in Sec. 7.** Please confirm expected behaviour during a 2+ minute internet drop at Howrah/Behala: (a) How are **offline bill numbers** assigned without colliding across counters once synced? (b) Should offline counters still allow billing items that might hit zero stock at another counter / sync out of order? (c) Can **pre-order booking/collection** work offline, or online-only? (d) Should the UI show a clear **offline / pending sync** badge? | _Open_ |

### D.5 Pre-Orders, Packing List & Collection (Sec. 3, 7.4, 11, 12, 15)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q40** | P1 | BRD Sec. 2 ("Jamai Sasthi and Bijoya"); Sec. 7.4 (R13) | MG | Day 7 | Are pre-orders enabled **year-round** or only during designated festival windows (e.g., Bijoya, Jamai Sasthi, Poila Baisakh)? Can a guest **book at one shop** (e.g., Salt Lake) and **collect at a different shop** (e.g., Gariahat) — if yes, which shop's **rate** applies? Can pre-orders include **weighed loose sweets** (e.g., `1.5 kg` Sandesh) as well as boxes/pieces/bhars? | _Open_ |
| **Q41** | P1 | BRD Sec. 7.4 (R13, R14); Sec. 11 (Rule 3) | MG, AS | Day 7 | Regarding **guest details & advance**: (a) Must phone numbers be validated (10-digit Indian mobile), and are multiple pre-orders per phone allowed? (b) For *"at least half, rounded up to the next ten rupees"*, if half is **already an exact multiple of 10** (e.g., total ₹2,000 → half ₹1,000), does the minimum stay **₹1,000** or jump to ₹1,010? (c) Can a guest pay **more than the minimum** (e.g., 100% upfront)? (d) Can a guest pay advance & balance using **cash, UPI, card, or a mix**? | _Open_ |
| **Q42** | P1 | BRD Sec. 7.4 (R14); Slip formats p. 2 ("Bring this slip to collect") | MG | Day 7 | What if a guest **loses or forgets** their printed pre-order slip? Can counter staff look up the order by **phone number / name / slip number** and mark it collected (with any extra verification)? | _Open_ |
| **Q43** | P1 | BRD Sec. 7.4 (R15 — packing list); Sec. 12 (#4) | SD | Day 7 | On the **karkhana packing list** (one per shop per collection date): should it show **each individual pre-order** (for labelling boxes), an **aggregated total by item** (for production), or both? Can it be **printed** from the tablet/PC as well as viewed on screen? | _Open_ |
| **Q44** | P1 | BRD Sec. 7.4 (R16 — statuses) | SD, MG | Day 7 | R16 lists `packed`, `dispatched`, `collected`. Do you also need an initial **`placed`** status, a shop-side **`received at shop`** step between `dispatched` and `collected`, and **`cancelled` / `expired (forfeited)`**? Who is allowed to mark each transition? | _Open_ |
| **Q45** | P1 | BRD Sec. 7.4 (R17 — cut-off time); Sec. 11 (Rule 4 — uncollected) | SD, MG | Day 7 | (a) Is the **cut-off time** (usually 2 pm the day before) global across all shops or configurable **per shop / per festival date**? Can an Admin override it? (b) For **uncollected pre-orders** held one extra day then cancelled (advance forfeited): does cancellation happen **automatically at closing** or manually by the Shop Manager? What happens to the **uncollected items' stock** (returned to tray stock or written off as wastage)? Is any **SMS/WhatsApp notification** required (or out of scope for R1.0)? | _Open_ |

### D.6 Tray Stock, Sold Out & Karkhana View (Sec. 2, 7.5, 10, 12)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q46** | P0 | BRD Sec. 7.5 (R18 — tray receipt) | SD, MG | Day 7 | R18 states trays from the karkhana are received *"in kilos (or pieces for cups)"*. Confirm: (a) Are **Mishti Doi 500 g bhars** tracked in **pieces (bhars)** or in **kilos** (0.5 kg)? (b) How are **in-shop fried savouries** (`SINGARA`, `KACHORI`, `Radhaballavi`, `Luchi`, `Nimki`) added to stock? (c) Do you need to record **wastage/spoilage/tasting/breakage**, **end-of-day leftover carry-forward**, **inter-shop tray transfers**, or **short-receipt variances** (when weight received differs from karkhana dispatch)? | _Open_ |
| **Q47** | P1 | BRD Sec. 7.5 (R20 — sold out at zero); Sec. 12 (#5) | MG, SD | Day 7 | (a) If a shop has **0.300 kg** left and a guest asks for **0.500 kg**, should the system **block the line** showing remaining stock, or allow a negative balance to complete the bill? (b) Can a **Shop Manager manually mark an item sold out** (e.g., damaged/stale tray) or **re-enable** it? (c) Should the karkhana receive a **low-stock alert threshold** (before reaching zero)? | _Open_ |
| **Q48** | P2 | BRD Sec. 7.5 (R21 — karkhana live view within 2 s); Sec. 10 | SD | Day 7 | When a shop (like Howrah or Behala) drops **offline**, how should its tray stock display on the karkhana tablet (e.g., show last-synced stock with an *"Offline — last updated HH:MM"* warning)? What screen size/orientation is the karkhana tablet? | _Open_ |

### D.7 Day Summary, Closing & Reporting (Sec. 3, 7.6, 12)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q49** | P1 | BRD Sec. 7.6 (R22, R23); Sec. 3 (#7 — WhatsApp photo) | AS, PB | Day 7 | Does the **day summary** also need: (a) **GST totals** split by slab (5% / 12%) and CGST/SGST for Accounts? (b) **Opening/closing tray stock & wastage**? (c) **Cash drawer reconciliation** (expected cash vs counted cash)? (d) **Forfeited/uncollected pre-order advances**? (e) How should *"kilos sold by item"* report items sold by **piece, cup, bhar, or box**? (f) Will Accounts (`Viewer`) need **CSV/Excel/PDF export**, and does this completely replace the closing **WhatsApp photo**? | _Open_ |
| **Q50** | P1 | BRD Sec. 7.6 (R22, R23 — closed day does not change) | AS, MG, PB | Day 7 | (a) Which **date** records a pre-order's **advance** (booking date) vs **balance** (collection date) vs **forfeited advance**? (b) What time do shops normally close, and what happens if a shop tries to close while **offline bills are still unsynced** (block close until synced?) or forgets to close? (c) Is **group close** automatic once all 6 shops close, or manual by Admin? | _Open_ |

### D.8 Rate List Loading, Security, Backup & Hardware (Sec. 7.7, 10, 11)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q51** | P1 | BRD Sec. 7.7 (R24–R26 — loading rate list) | AS, MG | Day 10 | On **re-loading** the rate list (`R26`: *"must not create duplicates"*), if an existing item code has a **changed rate, GST, or active flag** in the newer file, should re-upload **update** it or **skip** it? Must the importer accept **`.xlsx`**, **`.csv`**, or both? Who is permitted to run imports (Administrators only)? | _Open_ |
| **Q52** | P2 | BRD Sec. 11 (Rule 6 — "Nothing is deleted") | AS, LV | Day 7 | If duplicate rows or test records are created during UAT before go-live, should test data be wiped cleanly on launch while production enforces strict soft-delete (`inactive`)? | _Open_ |
| **Q53** | P2 | BRD Sec. 10 (hardware, backup & restore) | MG, PB | Day 7 | (a) What **OS/browser/RAM** specs do the shop billing PCs run, and are they connected via LAN, Wi-Fi, or mobile hotspot? (b) For backups (Sec. 10: *"restore from backup demonstrated once"*), are there required **backup frequency, retention period** (e.g., GST statutory 6–8 years), or **RPO/RTO** targets? | _Open_ |

---

## E. Printed Documents & Slip Formats (`MishtiGhar_document_formats.pdf`; BRD Sec. 9 & 11)

| ID | Priority | Document & Section | With | BRD Due | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **Q54** | P0 | Slip formats p. 1 (Counter Bill); BRD Sec. 9; Sec. 11 (Rule 1) | AS, MG | Day 7 | **Missing GST breakdown:** BRD Sec. 9 says the Counter Bill must show **`GST`**, and Sec. 11 Rule 1 says *"the bill shows the GST part."* However, the sample Counter Bill PDF **omits GST completely** (it only prints `Total (incl. GST): Rs 239`). Confirm the exact GST layout required: (a) **CGST + SGST split** (half each of 5% / 12%)? (b) Per-line or slab summary table at the bottom? (c) Taxable value shown? (d) **HSN/SAC codes** required? (e) Should GST be calculated on the **rounded line amount** (e.g., ₹179 + ₹60 = ₹239 → GST at 5% = ₹11.38 → CGST ₹5.69 + SGST ₹5.69) or unrounded? | _Open_ |
| **Q55** | P1 | Slip formats p. 1 (Counter Bill: `0.235 kg`); BRD Sec. 7.3 (R9); Sec. 14 | MG, AS | Day 7 | The Counter Bill displays weight as **`0.235 kg`** (kilograms to 3 decimals) while BRD R9 says staff enter weight in **grams** (`235 g`). Confirm whether the printed bill should show **`0.235 kg`** or **`235 g`**, and whether the `Rate` column should include the unit (e.g., `760/kg`, `15/pc`). | _Open_ |
| **Q56** | P1 | Slip formats p. 1 (`G2-0417`) & p. 2 (`B-0231 (large)`) | MG, AS | Day 7 | Confirm the **numbering format and reset rules** for both documents:<br>- Counter Bill `G2-0417`: Is it `<ShopCode><CounterNo>-<Seq>` (including extra festival counters)? Does it reset **daily**, **monthly**, **financial-year**, or never?<br>- Pre-Order Slip `B-0231`: What does `B-` stand for (Bijoya / Booking)? Should the slip number be **unique across all shops** and printed in **large font** (confirming `(large)` is a layout instruction, not literal printed text)? | _Open_ |
| **Q57** | P1 | Slip formats p. 1 & p. 2 (Header: `GSTIN`, `FSSAI`, address) | AS, MG | Day 7 | Both sample slips show Gariahat's address (`112 Rashbehari Avenue, Gariahat, Kolkata 700029`) and masked `GSTIN`/`FSSAI`. Do all **6 shops share one GSTIN** and/or have **separate FSSAI license numbers and street addresses** to print per shop? Please provide the exact values/format if needed for go-live. | _Open_ |
| **Q58** | P1 | Slip formats p. 2 (Pre-Order Slip) | MG, AS | Day 7 | The sample Pre-Order Slip omits several details. Should the printed slip also include: (a) **Rate / line amount** per item? (b) **GST breakdown** (or *"incl. GST"* note)? (c) **Advance payment mode** (cash/UPI/card/mix)? (d) **Order taken date/time** and **shop where booked** (if different from collection shop)? (e) Actual **calendar date** alongside the festival name (sample shows only `Date: Bijoya`)? (f) The **uncollected/no-refund policy** (BRD Sec. 11 Rule 4)? | _Open_ |
| **Q59** | P2 | Slip formats p. 1 (Counter Bill) & p. 2 (Pre-Order Slip) | MG | Day 7 | Confirm minor layout & print copy details: (a) Show **cashier/staff name** on the Counter Bill? (b) Show **12-hour (AM/PM)** or **24-hour** time? (Sample shows `11:42`.) (c) Are physical **`Taken by`** / **`Guest`** signature lines still needed on 80 mm thermal pre-order slips? (d) **How many copies** should print — 1 for Counter Bill, and 2 for Pre-Order Slip (guest + shop/karkhana)? (e) How should **reprinted** or **cancelled** bills be watermarked/labelled? (f) Should any **Bengali** text appear, or **English only**? | _Open_ |
| **Q60** | P1 | Slip formats (overall); BRD Sec. 9 | MG, SD | Day 7 | `MishtiGhar_document_formats.pdf` only defines Counter Bill and Pre-Order Slip. Do you also need specific print templates for the **karkhana packing list**, **tray dispatch slip**, **day summary printout**, or **cancelled bill slip**? | _Open_ |
| **Q61** | P1 | BRD Sec. 9 ("80 mm counter printer"); Sec. 7.3 (R11 < 20 s) | MG | Day 7 | What **brand/model/connection** (USB, LAN, Bluetooth) are the existing 80 mm thermal printers? Do counters need **silent/direct printing** (no browser print dialog) to meet the < 20 s billing target? | _Open_ |

---

## F. Internal / LogicVeda Delivery Office Questions (Non-Negotiable Annexure A)

> [!IMPORTANT]
> **Do not send this section to Mishti Ghar.** Raise these internally with the **LogicVeda Delivery Office** because Annexure A is fixed by LogicVeda and cannot be negotiated with the client.

| ID | Priority | Document & Section | With | Open Question | Status / Answer |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **LV01** | P0 | BRD Annexure A.3 (`POST /api/v1/orders`, `GET /api/v1/kitchen/tickets?station=`, `POST .../ready`); A.4 (`test table QR`) | LV | The fixed TableTurn API endpoints use restaurant terminology (`captain`, `table QR`, `kitchen station`, `test table QR`). How should Mishti Ghar's concepts map onto those endpoints for automated platform tests — e.g., (a) does a **pre-order** use `POST /api/v1/orders` with an order type, (b) does **`station=`** map to the **Kasba karkhana** (and/or in-shop frying), and (c) is a **test table QR** still required at release (A.4) even though Mishti Ghar is counter/pre-order only? | _Open_ |
| **LV02** | P0 | BRD Annexure A.3 (`POST /api/v1/imports/menu`, `GET /api/v1/reports/day?outletId=&date=`) | LV | Confirm exact **request/response JSON schemas**, auth header/token format, status transitions allowed by `POST /api/v1/orders/{id}/status`, and file format (`.xlsx` vs `.csv` multipart field name) expected by the automated test suite for `POST /api/v1/imports/menu`. | _Open_ |
| **LV03** | P1 | BRD Annexure A.1 (Stack: `Render`, `PostgreSQL`, `Redis`, `BullMQ`, `Socket.io`) | LV | Confirm whether LogicVeda provides the **Render / GitHub repo / Team Workspace** links, or whether the team provisions its own free-tier Render services and links them in the repo. | _Open_ |
| **LV04** | P2 | BRD Sec. 8 vs `MG_ITEM_RATE_LIST_DEC.xlsx` | LV | BRD Sec. 8 lists `18%` among observed GST values, while the provided file contains no `18%` rows. Confirm whether a newer file exists or `18%` was just an illustrative example. | _Open_ |

---

## Appendix: Verified Data Audit of `MG_ITEM_RATE_LIST_DEC.xlsx`

### A1. Duplicate Rows & Colliding Codes (`RATE LIST`)

| Issue Type | `ITEM_CODE` | `ITEM` | Excel Rows | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Exact duplicate | `MG1034` | `Mishti Doi 500 g bhar` | 3 & 4 | Identical across all 12 columns |
| Exact duplicate | `MG1016` | `Bhapa Doi (loose)` | 7 & 21 | Identical across all 12 columns (`ACTIVE = N`, GST = `5`) |
| Exact duplicate | `MG1052` | `NOLEN GUR SPECIAL BOX` | 14 & 23 | Identical across all 12 columns (`ACTIVE = y`) |
| **Code collision** | **`MG1006`** | `Kheer Kadam` (`Kheer`, `N`) vs `Sandesh (plain)` (`Chhana`, `Y`) | 25 & 32 | **Two completely different items share `MG1006`** |
| **Double code for same item** | `MG1006` & `MG1014` | `Kheer Kadam` | 25 & 38 | Identical name, group, rates, unit, GST (`5%`), `ACTIVE = N` |

### A2. Blank Shop-Rate Cells (20 Blanks Across 17 Rows)

| Excel Row | `ITEM_CODE` | `ITEM` | Missing Shop Column(s) |
| :---: | :--- | :--- | :--- |
| 2 | `MG1039` | `Radhaballavi with aloo dum (2 pc)` | `RATE_GARIAHAT` |
| 6 | `MG1027` | `Rajbhog` (piece) | `RATE_GARIAHAT`, `RATE_HATIBAGAN` |
| 10 | `MG1002` | `Rosogolla (spongy)` | `RATE_BEHALA` |
| 13 | `MG1050` | `Assorted Gift Box 24 pc` | `RATE_SALTLAKE`, `RATE_NEWTOWN` |
| 16 | `MG1043` | `Mango Sandesh` | `RATE_HATIBAGAN` |
| 18 | `MG1013` | `Sitabhog` | `RATE_NEWTOWN`, `RATE_HOWRAH` |
| 24 | `MG1024` | `Gur Payesh` | `RATE_SALTLAKE` |
| 28 | `MG1045` | `Bijoya Box 500 g` | `RATE_NEWTOWN` |
| 30 | `MG1009` | `Chomchom` (kg) | `RATE_NEWTOWN` |
| 31 | `MG1021` | `Jolbhora Talshansh` | `RATE_HOWRAH` |
| 32 | `MG1006` | `Sandesh (plain)` | `RATE_HOWRAH` |
| 33 | `MG1041` | `Luchi with cholar dal (4 pc)` | `RATE_SALTLAKE` |
| 36 | `MG1022` | `Patishapta` | `RATE_BEHALA` |
| 37 | `MG1019` | `Abar Khabo` | `RATE_HOWRAH` |
| 42 | `MG1015` | `Mishti Doi (loose)` | `RATE_HATIBAGAN` |
| 43 | `MG1004` | `Nolen Gur Rosogolla` | `RATE_GARIAHAT` |
| 45 | `MG1032` | `Mishti Doi 100 g cup` | `RATE_HATIBAGAN` |

### A3. Non-Standard, Blank & 12% GST Rows (13 Rows; 33 Rows Are `5%`, 0 Rows Are `18%`)

| Excel Row | `ITEM_CODE` | `ITEM` | `GROUP` | Raw `GST` | Issue |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 2 | `MG1039` | `Radhaballavi with aloo dum (2 pc)` | Savoury | `12%` | Higher slab — confirm |
| 7 | `MG1016` | `Bhapa Doi (loose)` | Doi | `5` | Missing `%` (also duplicate row 21) |
| 12 | `MG1042` | `Nimki 250 g` | Savoury | _(blank)_ | **Missing GST** |
| 16 | `MG1043` | `Mango Sandesh` | Seasonal | `12%` | Higher slab — confirm |
| 17 | `MG1053` | `POILA BAISAKH BOX` | Gift Box | _(blank)_ | **Missing GST** |
| 19 | `MG1030` | `Chomchom` (pc) | Chhana | `5` | Missing `%` |
| 21 | `MG1016` | `Bhapa Doi (loose)` | Doi | `5` | Missing `%` (duplicate of row 7) |
| 28 | `MG1045` | `Bijoya Box 500 g` | Gift Box | `12%` | Higher slab — confirm |
| 29 | `MG1051` | `Corporate Box (6 pc + doi)` | Gift Box | `0.05` | Decimal format instead of `5%` |
| 39 | `MG1010` | `Pantua` | Fried | `0.05` | Decimal format instead of `5%` |
| 41 | `MG1047` | `Jamai Sasthi Thali` | Gift Box | `12%` | Higher slab — confirm |
| 43 | `MG1004` | `Nolen Gur Rosogolla` | Chhana | `12%` | Higher slab — confirm |
| 46 | `MG1048` | `Assorted Gift Box 12 pc` | Gift Box | _(blank)_ | **Missing GST** |

### A4. Salt Lake / New Town 5% Uplift Truncation Examples

| Item(s) | Base Rate (₹) | Exact +5% (₹) | Actual File Rate (₹) | Diff (₹) |
| :--- | :---: | :---: | :---: | :---: |
| `SINGARA`, `KACHORI`, `Rosogolla` (pc) | 15 | 15.75 | **15** | -0.75 (0% uplift) |
| `Rajbhog` (pc), `Langcha` (pc) | 25 | 26.25 | **26** | -0.25 |
| `Jolbhora Sandesh`, `Mishti Doi 100 g cup` | 35 | 36.75 | **36** | -0.75 |
| `Bhapa Doi cup` | 45 | 47.25 | **47** | -0.25 |
| `Radhaballavi with aloo dum (2 pc)` | 70 | 73.50 | **73** | -0.50 |
| `Luchi with cholar dal (4 pc)` | 90 | 94.50 | **94** | -0.50 |
| `Mishti Doi 500 g bhar` | 150 | 157.50 | **157** | -0.50 |
| `Corporate Box (6 pc + doi)` | 290 | 304.50 | **304** | -0.50 |
| `Jamai Sasthi Thali` | 650 | 682.50 | **682** | -0.50 |

### A5. Gift Box Audit (`BOX CONTENTS` Sheet vs `RATE LIST` Sheet)

| Box | Box Rate (Gariahat) | GST | Listed Contents | Non-Doi Pieces (Known) | Known Component Value (Gariahat) | Issues Found |
| :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| `Bijoya Box 500 g` | ₹420 | `12%` | Rajbhog × 4, Chomchom × 4, Mishti Doi 100 g cup × 6 | 8 + 6 cups | ₹390 | 6 × 100 g doi = **600 g alone** (> 500 g name) |
| `Bijoya Box 1 kg` | ₹820 | `5%` | Rajbhog, Chomchom × 4, Langcha × 2, Jolbhora Sandesh × 6, Rosogolla | 12+ | ₹340+ | **Missing qty:** Rajbhog, Rosogolla |
| `Jamai Sasthi Thali` | ₹650 | `12%` | Rajbhog × 2, Jolbhora Sandesh, Langcha × 6, Rosogolla × 4 | 12+ | ₹260+ | **Missing qty:** Jolbhora Sandesh |
| `Assorted Gift Box 12 pc` | ₹380 | _(blank)_ | Chomchom × 4, Rosogolla × 3, Mishti Doi 500 g bhar, Jolbhora Sandesh × 6 | **13** + bhar | ₹335+ | **Missing qty:** Doi 500 g bhar; **already 13 pc** (> 12); blank GST |
| `Assorted Gift Box 24 pc` | ₹720 | `5%` | Rosogolla × 4, Langcha × 3, Jolbhora Sandesh × 3 | **10** | ₹240 | Only **10 pc** (not 24); value ₹240 vs ₹720 |
| `Corporate Box (6 pc + doi)` | ₹290 | `0.05` | Langcha × 4, Rosogolla × 6, Chomchom × 4, Mishti Doi 100 g cup × 4, Mishti Doi 500 g bhar × 2 | **14** + 4 cups + 2 bhars | **₹710** | **14 sweets** (not 6); value **₹710 vs ₹290**; note: `"changes every Puja"` |
| `Nolen Gur Special Box` | ₹560 | `5%` | Chomchom × 4, Mishti Doi 100 g cup, Langcha × 2, Mishti Doi 500 g bhar | 6 + doi | ₹130+ | **Missing qty:** Doi 100 g cup, Doi 500 g bhar |
| `Poila Baisakh Box` | ₹480 | _(blank)_ | Rosogolla × 2, Jolbhora Sandesh × 4, Mishti Doi 100 g cup × 4, Rajbhog × 3 | 9 + 4 cups | ₹385 | Blank GST; note: `"check with Subrata"` |

### A6. Inactive Items (`ACTIVE = N`) — 9 Rows (8 Distinct Items)

`MG1017 Kaju Barfi`, `MG1016 Bhapa Doi (loose)` (×2 rows), **`MG1007 Nolen Gur Sandesh`** *(contradicts Counter Bill & Acceptance #2)*, `MG1005 Rajbhog` (kg), `MG1035 Bhapa Doi cup`, `MG1006 Kheer Kadam` *(duplicate of `MG1014`)*, `MG1009 Chomchom` (kg), `MG1014 Kheer Kadam`.

*(Note: `ACTIVE` column also mixes uppercase `Y` (27 rows) and lowercase `y` (10 rows).)*
