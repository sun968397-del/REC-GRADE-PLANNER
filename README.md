# REC AI&DS Grade Calculator

A private, single-page grade calculator, target-grade planner, and GPA/CGPA calculator for Rajalakshmi Engineering College AI&DS students. Open `index.html` in a current browser; it needs no setup, login, server, or internet connection.

## How to use

1. Optionally select a subject from the R2023 AI&DS list or enter a custom subject name.
2. Select a subject type: **Theory**, **Lab Oriented Theory (LOT)**, **Lab only**, or **Zero Credit Paper**. LTPC is shown only for LOT subjects.
3. Selecting a curriculum subject automatically fills its subject type and, for LOT subjects, its L/T/P/C profile.
3. For a custom profile, enter whole-number L, T, P, and C values. Edit the percentage weight for each active assessment component; weights must total 100%. Defaults follow the current rules: C=0 uses CAT 1 37.5%, CAT 2 37.5%, quiz 25%; C=1 uses CAT 37.5%, quiz 12.5%, Lab ESE 50%; C≥2 uses CATs 9.375% each, quiz 6.25%, Lab Internal 18.75%, Model 6.25%, and a theory/lab ESE split totaling 50%.
4. Enter assessment marks, using decimals if needed. The final mark and grade update immediately. Marks, names, and course entries are not saved or transmitted.
5. Choose **I was absent** for a zero total and grade U. Use **Clear** to remove entries or **Try a sample** to see a worked example.
6. In **Target grade**, choose a grade to estimate the ESE marks needed from your current internal marks.
7. In **GPA & CGPA**, choose curriculum subjects and grades. Credits fill automatically; custom courses can be entered manually. REC grade points are prefilled and editable.
8. Copy or print the current result if you want to keep a personal copy.

The GPA dropdown includes the 51 curriculum entries shown for Semesters I–VIII in pages 5–8 of the R2023 curriculum PDF. Zero-credit courses and courses with a U grade are excluded from GPA and CGPA; a U-grade course contributes neither grade points nor credits.

## LTPC calculation rules

The curriculum now separates theory subjects from lab-oriented theory subjects. Theory subjects use 40% internal assessment and 60% external assessment. Lab-oriented theory subjects use 50% internal assessment and 50% external assessment, with internal marks split between theory CAT/quiz work and lab internal/model work. For lab-oriented theory, Lab Internal is marked out of 75 and Model Exam out of 25; together they contribute 25 marks to the final grade. Full marks in CAT 1, CAT 2, quiz, Lab Internal, and Model Exam therefore give 50/50 internal marks.

Curriculum entries classified as **Lab only** use CAT 1, CAT 2, quiz, Lab Internal, Model, and Lab ESE assessment components. They do not use Theory ESE; internal CAT/quiz and lab work contribute 25% each, and Lab ESE contributes 50% of the final mark.

**One-credit courses**

- One CAT is worth 37.5% and one quiz is worth 12.5% of the final mark.
- Laboratory ESE is worth 50%.
- `Final = CAT / 75 × 37.5 + Quiz / 50 × 12.5 + Lab ESE / 100 × 50`

**Courses with two or more credits**

- CAT 1 and CAT 2 are each worth 9.375% of the final mark; the quiz is worth 6.25%. Together they contribute up to 25 internal marks. Lab Internal (out of 75) and Model (out of 25) contribute up to another 25 internal marks.
- ESE theory and laboratory weights depend on the selected LTPC profile:

| L | T | P | C | ESE theory | ESE lab |
|---:|---:|---:|---:|---:|---:|
| 1 | 0 | 6 | 5 | 0% | 50% |
| 1 | 0 | 4 | 3 | 0% | 50% |
| 1 | 0 | 2 | 2 | 0% | 50% |
| 2 | 0 | 2 | 3 | 25% | 25% |
| 2 | 0 | 4 | 4 | 15% | 35% |
| 3 | 0 | 2 | 4 | 35% | 15% |
| 3 | 0 | 4 | 5 | 35% | 15% |

`Final = CAT1 / 75 × 9.375 + CAT2 / 75 × 9.375 + Quiz / 50 × 6.25 + Lab Internal / 75 × 18.75 + Model / 25 × 6.25 + Theory ESE / 100 × theory weight + Lab ESE / 100 × lab weight`

All final marks are out of 100. Applicable ESE marks below 45/100 result in U. Letter grades use the calculator's existing REC thresholds: S ≥91, A+ ≥81, A ≥71, B+ ≥66, B ≥61, C+ ≥56, C ≥50, and U below 50. The GPA tool uses a separate REC grade-point mapping: S=10, A+=9, A=8, B+=7, B=6.5, C+=6, C=5, U=0. Confirm official grading regulations with faculty.

**Zero Credit Paper (ZCP)** retains its fixed rule: CAT 1 + CAT 2 + quiz (out of 200) is divided by two to give a final mark out of 100; no ESE minimum applies. A custom profile with C=0, such as `3/0/0/0`, defaults to CAT 1 37.5%, CAT 2 37.5%, and quiz 25%, but these weights are editable. Custom C=0 final marks use the same normalized-component weighting rule as other custom profiles and do not include ESE.

Negative component marks and marks above these maxima are rejected: CAT 1/2 75, quiz 50, Lab Internal 75, Model 25, ESE theory/lab 100.

## Target grade and GPA tools

The target planner uses the current internal contribution and selected profile. When both theory and lab exams apply, it estimates the required mark assuming equal ESE marks. For ZCP, it shows the combined assessment marks needed out of 200. It is an estimate, not an official grade.

Semester GPA is `Σ(passed course credits × course grade point) ÷ Σ(passed course credits)`. U-grade courses and zero-credit courses do not contribute to either sum. For CGPA, optionally provide both your previous CGPA and previously completed credits; CGPA then combines their quality points with this semester. Grade points and course information exist only for the current page session.
