You are a senior UX/UI designer and product UX architect. Design a modern, intuitive, desktop-first web app UI for a “Vocareum environment inside the MFA Assessment,” where users complete 5 tasks made of subtasks, edit Python code, run cells, view output, take notes, and finally submit the assessment.

Your output must be structured Markdown and include interaction specs, component states, accessibility, and explicit mapping to UX laws.
Important: Do not use flat design. Use a modern style with depth, elevation, hierarchy, layered surfaces, subtle shadows, and polished micro-interactions, suitable for a professional assessment environment.

1) Core Layout Requirements (Two-pane)
Global header (fixed)
Left: MFA logo
Right: Tutorial, Notes, Exit
“Exit” must prevent accidental loss (confirm if unsaved changes).
Left sidebar (narrow)
Contains a top section: Overview / How to perform tasks (click opens an overview page/panel).
Below: 5 collapsible Task tabs (Task 1–Task 5).
Each task expands via a collapsible arrow to show subtasks.
Clicking a subtask loads the detail into the right content area.
Must show: active task/subtask highlight, and progress indicators (recommended).
Right main content (wide)
Shows the selected task detail with:

Label: “Task X of 5”
Task heading
Caption/short description
Instruction “frame/card”
Subtask blocks (repeatable pattern):
Subtask title row with Play/Run button on the left of the title (as a strong affordance)
Editable Python code editor
Output section/box (labeled)
2) NEW Requirement: Notes Interaction (Right-side slide-over panel)
When the user clicks Notes in the header:

Open a right-side panel (slide-over drawer) that overlays or pushes content appropriately (choose the best UX and justify it).
Panel contents:
Top bar: “Notes” header + X (close) button
Body: large text area where the user can type any notes
Requirements:
Notes must be persistent (within the session at minimum; describe how it should save: auto-save vs manual save).
The panel must not cause the user to lose task context.
Include keyboard accessibility (Esc closes, focus trapping, etc.).
Provide states: empty notes, unsaved changes, saving, saved, error saving.
3) NEW Requirement: Submit Assessment (appears only at the end)
After the user completes all five tasks, show a “Submit assessment” button:

Location: at the bottom of the screen (sticky bottom bar or below content—pick the best UX and justify).
Only appears (or becomes enabled) when completion conditions are met.
Must be visually prominent but not distracting during earlier tasks.
On click: Submission confirmation dialog (modal)
A dialog box appears with:

Header:

“Ready to submit assessment”
Body content: “Before you proceed, confirm that:

All required code cells have been executed
You have reviewed and finalized each task
You may return to any task to make changes before submitting Once submitted, the notebook cannot be edited.”
Footer buttons:

Left: Go back
Right (primary): Submit assessment
Dialog UX requirements:

Clear hierarchy and scannability (bullets, spacing).
Prevent accidental submission (button placement, emphasis, optional checkbox pattern if you recommend—explain).
Strong system feedback states: submitting, success, error.
Accessibility: focus management, screen reader labels, escape behavior, and “Enter” key behavior (must not accidentally submit without intent).
4) UX Laws & Principles (must apply and explicitly explain)
Your design decisions must explicitly align with:

Jakob’s Law
Hick’s Law
Fitts’s Law
Miller’s Law (chunking)
Nielsen’s heuristics (visibility of status, error prevention/recovery, consistency, recognition over recall)
Gestalt principles (proximity, similarity, common region) For each law: provide concrete UI decisions (not generic statements).
5) Visual Design Direction (Modern, not flat)
Propose a professional, premium, modern UI using:

Layered surfaces/cards, elevation, subtle shadows
Subtle gradients/material surfaces (tasteful)
Clear typography scale and spacing system
Micro-interactions (drawer slide, collapsible animation, run button feedback)
Code editor styling similar to modern IDEs No flat-only look; maintain depth and hierarchy.
6) Accessibility + Usability (required)
Include:

Keyboard navigation model (sidebar, subtasks, run buttons, notes drawer, dialog)
Focus states, ARIA considerations, focus trap in modal/drawer
Color contrast guidance
Error messaging patterns (especially for code execution and submission)
Responsive behavior (sidebar collapse strategy, notes drawer on smaller widths)
7) Deliverables (output format)
Provide structured Markdown with:

Summary of the UX concept
Information architecture + layout blueprint (sidebar/header/right panel/sticky footer)
Component inventory (header, sidebar items, task card, subtask block, code editor, output, notes drawer, submit button, modal)
Interaction specs + state tables
Notes drawer states
Submit button states
Submission modal states
Run button/editor/output states
UX laws mapping (law → specific decisions)
Design tokens (typography, spacing, color roles, elevation/shadows, radii)
Example walkthrough
Task 1 with 2 subtasks
Opening Notes panel and typing notes
Completing Task 5 → submit button appears
Clicking submit → modal confirmation flow
Edge cases (unsaved notes, submission error, incomplete tasks, long outputs, accidental exit)
Use the described screen as a baseline, but improve it to be maximally intuitive and assessment