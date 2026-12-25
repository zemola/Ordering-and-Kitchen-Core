# TableTurn Phase 1 — Client Question List

**Client:** Mishti Ghar Sweets Pvt. Ltd.  
**Project:** Sweet Shop Billing, Pre-order and Tray Stock System  
**Prepared for:** LogicVeda Technologies — Week 1 requirements review  
**Status:** Draft for team review; client answers pending  
**Purpose:** Record unresolved requirements found in the BRD, menu/rate list description, and printed slip formats. The five questions in Section A are the formal open points listed in BRD §15. Section B contains additional clarification questions proposed from the data and print-format observations; the team should review these before sending them to the client.

---

## A. Formal open points listed in the BRD

### Q1. Stock conversion from pieces to kilograms
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §15 Open points; related requirement R19 in §7.5.
- **Question:** For stock deduction when sweets are sold by piece, should the system use one average piece weight per sweet across all shops, or should average piece weight be configured separately for each shop?
- **Why clarification is needed:** Stock is tracked in kilograms, while some items can be sold by piece.
- **Status:** Open — BRD owner listed as SD; due Day 5.

### Q2. Scale-to-PC connection
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §5.2 Not included and §15 Open points.
- **Question:** Can any shop's weighing scale send its displayed weight directly to the billing PC, or must weight always be typed manually?
- **Why clarification is needed:** The BRD excludes scale integration from scope because scales differ by shop, but lists this as an open point.
- **Status:** Open — BRD owner listed as MG; due Day 7. Note: current scope says weight is typed manually unless the client clarifies otherwise.

### Q3. GST rates
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §8 Existing data and §15 Open points; menu/rate list `GST` column.
- **Question:** Which GST rate applies to each category/item—sweets, savouries, and boxes—especially where the rate list is blank or shows inconsistent formats?
- **Why clarification is needed:** The data contains values such as `5%`, `5`, `0.05`, `12%`, `18%`, and blanks. The BRD says rates include GST and that the bill shows the GST part, but the applicable rates need confirmation.
- **Status:** Open — BRD owner listed as AS; due before loading.

### Q4. Changes to pre-orders after advance payment
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §7.4 Pre-orders and §15 Open points.
- **Question:** Can a pre-order be edited after the guest has paid the advance? If yes, which fields may be changed, who is allowed to change them, and how should any change to the total, advance, or balance be handled?
- **Why clarification is needed:** The BRD explicitly asks whether changes are allowed after advance payment; the handling of any permitted changes also needs definition.
- **Status:** Open — BRD owners listed as MG and PB; due Day 6.

### Q5. Festival collection time slots
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §7.4 Pre-orders and §15 Open points.
- **Question:** What collection time slots should be offered on festival days, and who can configure or change those slots?
- **Why clarification is needed:** Pre-orders require a date and time slot, but the festival slot schedule is not specified.
- **Status:** Open — BRD owner listed as MG; due Day 7.

---

## B. Additional clarification questions proposed from the existing data and formats

> These are proposed questions, not additional formal open points explicitly listed in BRD §15. The team should check whether any have already been answered in the Team Workspace or by the client before sending them.

### Q6. Duplicate item codes
- **Source:** `MishtiGhar-BRD-v1.0.pdf`, §8 Existing data; `MG_ITEM_RATE_LIST_DEC.xlsx`, `RATE LIST` sheet.
- **Question:** The BRD notes that some item codes appear more than once and one code is assigned to two different items. Which code/item mapping is correct, and should corrected codes be supplied by the client before loading?
- **Status:** Needs team/client clarification.

### Q7. Duplicate rows and repeat imports
- **Source:** BRD §7.7 R24–R26 and §12 Acceptance item 7; `RATE LIST` sheet.
- **Question:** If two rows appear to be duplicates, should both be retained, or should one be corrected/removed? What key should identify a unique rate row when the same item has different selling units or shop rates?
- **Status:** Needs team/client clarification. The BRD does require repeat loading not to create duplicates and expects a report accounting for all 46 rate rows and 8 box rows.

### Q8. Blank shop rates
- **Source:** BRD §8 Existing data; `RATE LIST` sheet, shop-rate columns.
- **Question:** What should be done when an item's rate is blank for a particular shop: should the item be unavailable at that shop, should the client provide a rate, or should another explicitly approved rule apply?
- **Status:** Needs team/client clarification. Do not assume a blank means zero or copy another shop's rate.

### Q9. Rate and unit normalization
- **Source:** BRD §8 Existing data; `RATE LIST` sheet, rate and `UNIT` columns.
- **Question:** May the team normalize equivalent rate formats (for example, `440/-` and `Rs.440`) and unit variants (for example, `KG`, `Kg`, `per kg`, `Rs/kg`, `PC`, `pc`, `Nos`, `CUP`, `BOX`) into a consistent format? Please confirm any special meanings of `CUP` and `Nos`.
- **Status:** Needs team/client clarification. BRD says the team should propose how the data is handled and obtain client agreement before loading.

### Q10. Items sold by both weight and piece
- **Source:** BRD §7.2 R4 and §8 Existing data; `RATE LIST` sheet.
- **Question:** Where the same sweet appears in both piece and kilogram rows, can the client confirm the correct item-code/unit/rate mapping for each selling method and confirm whether both options should remain available?
- **Status:** Needs team/client clarification.

### Q11. Box contents
- **Source:** BRD §7.2 R6 and §8 Existing data; `BOX CONTENTS` sheet.
- **Question:** For box rows whose contents are free text or have no quantities, can the client provide the exact contents and quantity of each item? Should contents and prices vary by festival or effective date, and how should the current approved box configuration be identified?
- **Status:** Needs team/client clarification. BRD says boxes have fixed contents and their own price, and notes that contents can change each festival.

### Q12. Seasonal item availability
- **Source:** BRD §7.2 R7.
- **Question:** Who will provide and maintain the start and end dates for seasonal items, and should the system automatically make an item available/unavailable based on those dates or require a user to activate/deactivate it?
- **Status:** Proposed clarification; check whether the design team has already defined this.

### Q13. GST data validation and bill display
- **Source:** BRD §8 Existing data, §9 Printed documents, and §11 Business rules agreed so far; `RATE LIST` GST column and counter bill sample.
- **Question:** After the client confirms the applicable GST rate, should the team convert all equivalent entries to one agreed representation and reject or flag blank/invalid GST values rather than guessing? Also, what exact GST amount/rate breakdown should be printed on the bill, given that the sample shows only a total marked “incl. GST” while the BRD says the bill shows the GST part?
- **Status:** Needs team/client clarification. Do not calculate or invent tax rates without client confirmation.

### Q14. Mixed payment details on a bill
- **Source:** BRD §7.3 R10 and §9 Printed documents.
- **Question:** When one bill is paid using a combination of cash, UPI, and/or card, should the printed bill show the amount paid by each method as well as the total?
- **Status:** Proposed clarification; the BRD permits mixed payment but does not specify the printed breakdown.

### Q15. Pre-order slip details
- **Source:** BRD §9 Printed documents; `MishtiGhar_document_formats.pdf`, pre-order slip format.
- **Question:** Please confirm whether any additional details are required on the pre-order slip beyond the listed slip number, guest name and phone, items, collection shop, date/time slot, advance paid, and balance (for example, total order value or payment mode).
- **Status:** Proposed clarification; confirm against the full sample and existing client instructions before sending.

### Q16. Reprints and corrections
- **Source:** BRD §7.3 R12, §7.4 R14–R16, §9 Printed documents, and the supplied slip formats.
- **Question:** If a counter bill or pre-order slip is reprinted, should it be clearly marked as a copy? If a pre-order is corrected or cancelled, what should appear on the original/reprinted slip, and who is authorized to make the correction?
- **Status:** Proposed clarification. The BRD says records are not deleted and specifies cancellation controls, but does not define the exact print/reprint behaviour.

### Q17. Printed layout and language
- **Source:** BRD §9 Printed documents; `MishtiGhar_document_formats.pdf`.
- **Question:** Should the existing 80 mm counter-bill layout and current pre-order slip appearance be followed exactly, or are layout/language changes allowed? Please confirm the required language and any mandatory fields that are not legible or not shown in the supplied samples.
- **Status:** Proposed clarification; confirm against the actual supplied formats.

---

## C. Review notes before sending to the client

1. The BRD's five formal open points are Q1–Q5 above. Prioritize these in the first client question list.
2. Review Q6–Q17 with the team and search the Team Workspace for existing answers before sending them. Do not ask questions already answered elsewhere.
3. Do not silently correct duplicate codes, fill blank rates, choose GST rates, infer box quantities, or copy rates from another shop.
4. The BRD says questions should be sent to Ms. Moumita Ghosh through the Team Workspace. Answers are normally expected within one working day and are treated as requirements.
5. Record the client's answer, date answered, and any resulting requirement change beside each question when responses arrive.
6. The BRD requires every row of both the `RATE LIST` and `BOX CONTENTS` sheets to be accounted for in the loading report.

## Source documents reviewed

- `MishtiGhar-BRD-v1.0.pdf` — especially §§7–9, 11, 13–15.
- `MG_ITEM_RATE_LIST_DEC.xlsx` — `RATE LIST` and `BOX CONTENTS` sheets, as described in BRD §8. The workbook rows should be checked directly by the team before the list is finalized.
- `MishtiGhar_document_formats.pdf` — supplied counter-bill and pre-order slip formats.

**Prepared as a requirements-analysis draft. No client answers have been assumed.**
