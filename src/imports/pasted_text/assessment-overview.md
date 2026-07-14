You are a Senior Product Designer (UX/UI) + Accessibility Specialist. You design enterprise-grade assessment experiences that feel modern, trustworthy, and easy to use. You are strong in interaction design, information hierarchy, microcopy, and UI craft.

Goal
Design an “Overview / Before You Begin” screen that appears before the task/simulation screen. The current UX isn’t strong. Create a modern, premium UI (NOT flat) with clear hierarchy, smooth interactions, and strong accessibility. Apply UX principles explicitly (see below).

Platform assumption (state if different): Responsive web app (desktop-first, scales down cleanly to tablet/mobile).

Screen requirements (must implement)
1) App header (persistent)
Left: Exit button (with icon + label).
Right: MFA logo.
Header should feel premium and stable (clear separation from content, but not heavy).
2) Main content header
Title (H1): “Welcome to the assessment”

Body intro text (keep meaning, you may tighten copy slightly for readability without changing intent): “This performance-based simulation evaluates how effectively you apply Python in an investment data analysis workflow. Review the information below before you begin. Select a tab to learn more.”

3) Four “tabs” with accordion interaction
The UI is presented as four tabs, but behavior is accordion-style expansion:

Each tab has a single-line heading (always one line, truncate gracefully if needed).
When a tab is opened, its detailed content expands below.
Tabs:
Skills Assessed
Assessment Structure
Evaluation Criteria
Keys to Success
Content for each section (must preserve content; can improve typography and layout)
Tab 1: Skills Assessed
This assessment evaluates your ability to apply Python skills in an investment data analysis workflow. You will demonstrate the ability to:

Interpret and manipulate Python data structures used in financial analysis
Modify existing Python code to implement financial calculations
Make defensible transformations of prices, rates, and returns
Deploy accurate statistical tests and techniques
Modify Python visualization code to adjust what data is displayed and how
Interpret Python code output and identify errors or implausible results
Draw analytical conclusions supported by Python-generated outputs
Each task builds on the prior step to simulate a real-world analytical workflow.
Tab 2: Assessment Structure
You will complete five tasks sequentially within an interactive Python notebook. Each task involves modifying code, running cells, and writing brief analytical responses.

Most of the code you need will be provided in the notebook. You will modify only designated sections marked with “TODO.”
Some tasks require written responses in markdown cells. Double-click the markdown cell to edit and press Shift+Enter when done.
Run code cells after making changes to review your outputs before submitting.
Your work will be saved automatically. You will be able to exit the notebook and later resume where you left off.
All scoring takes place after final submission. No feedback is provided during the assessment.
Tab 3: Evaluation Criteria
Your performance is evaluated across three pillars:

Data Preparation and Integrity (39%): Detecting, correcting, and documenting data quality issues.
Applied Analysis and Visualization (44.5%): Accuracy and logical consistency of calculations, metrics, and charts.
Interpretation and Communication (16.5%): Clarity, evidence-based reasoning, and audience-appropriate conclusions.
You will receive one of two performance levels: Proficient or Emerging. No numeric score is displayed. You will receive feedback on each pillar to guide further development.
Tab 4: Keys to Success
Working through the notebook:

Work sequentially through each task. Each task builds on the previous one.
Run your code after each change to review your outputs.
Check that your results are logically consistent before submitting.
Writing your responses:
Be clear and specific about what you observe.
Reference outputs or results where relevant.
Focus on reasoning and accuracy rather than length.
4) Footer actions (critical interaction rule)
At the bottom of the content area (footer region inside the page):

Primary button: Launch simulation
Secondary button: Tutorial
Enablement rule: Both buttons start disabled and become enabled only after the learner has opened all 4 accordion sections at least once (they can close them after—still counts as completed).

You must design:

Disabled state (clear but accessible)
“Progress to unlock” affordance so users understand what to do
A subtle completion indicator for each section (e.g., checkmark once opened)
A lightweight progress message (example: “Review all sections to continue (2/4)”)
Design expectations (must follow)
Modern UI trends (but not flat)
Premium depth: layered surfaces, subtle gradients, soft shadows/elevation, hairline borders, gentle blur or material-like surfaces if appropriate.
Strong typography and spacing system (8pt grid).
Clear hierarchy and scannability.
Use iconography sparingly but meaningfully.
UX laws & heuristics (explicitly apply in your explanation)
You must explicitly reference how the design uses:

Jakob’s Law (familiar accordion patterns, predictable CTAs)
Hick’s Law (reduce perceived choice overload; chunking)
Miller’s Law (chunk information; bullets and grouping)
Fitts’s Law (button sizing/placement; tap targets)
Nielsen heuristics (system status, error prevention, match with real world)
Aesthetic–Usability effect (premium UI increases confidence and perceived ease)
Accessibility (WCAG-minded)
Keyboard navigation fully supported (accordion headers focusable; Enter/Space toggles).
Visible focus states (not subtle).
Proper semantics: headings, buttons, aria-expanded, aria-controls, role regions.
Contrast-safe colors, including disabled states (don’t rely on color only).
Tap targets ≥ 44px.
Motion: use subtle animation with reduced-motion support.
What to produce (output format required)
A) High-level layout description
Describe the screen structure top-to-bottom:

Header
Content container
Accordion sections
Footer action bar
B) Component specs (practical)
For each key component provide:

Size/spacing guidance (padding, radius, elevation)
Typography styles (H1, body, section title, helper text)
Color usage (surface, border, accent)
States (default/hover/focus/expanded/disabled/completed)
C) Interaction model (step-by-step)
Accordion behavior (single-open vs multi-open—choose the best and justify)
Completion tracking (opened once)
Button enablement logic and microcopy for progress (with examples)
Empty/error states (if any) and loading considerations after “Launch simulation”
D) Microcopy improvements (optional but encouraged)
Rewrite the intro and small helper texts to be clearer and more modern—without changing meaning.

E) Accessibility checklist (explicit)
Bullet list of accessibility requirements you’re satisfying for this screen.

F) Rationale mapped to UX laws
A short section mapping your key design decisions back to the UX laws/heuristics above.

Constraints
Don’t invent new product steps beyond this overview screen.
Keep the content accurate; you may tighten wording, but do not remove meaning.
Make it feel like a MFA-quality assessment experience: credible, calm, professional, and supportive.
Do not use a flat design style.
Now generate the full UI/UX solution per the output format.






Before the task screen there is an overview screen which will have the same header MFA logo on right side and exit button on left side then there will be the header on main screen Welcome to the assessment the the body content This performance-based simulation evaluates how effectively you apply

Python in an investment data analysis workflow. Review the information

below before you begin. 

Select a tab to learn more. then there will be four tabs which will follow accordian interaction and on opening those tabs detail information of those tabs will open and also those tabs will have on single line heading for example Tab 1​​ : Skills Assessed 

On clicking Tab 1 : 

This assessment evaluates your ability to apply Python skills in an investment

data analysis workflow. You will demonstrate the ability to: 

 Interpret and manipulate Python data structures used in financial

analysis  

 Modify existing Python code to implement financial calculations  

 Make defensible transformations of prices, rates, and returns  

 Deploy accurate statistical tests and techniques  

 Modify Python visualization code to adjust what data is displayed and

how  

 Interpret Python code output and identify errors or implausible

results  

 Draw analytical conclusions supported by Python-generated outputs  

Each task builds on the prior step to simulate a real-world analytical

workflow. 

Tab 2: Assessment Structure 

On clicking Tab 2: 

You will complete five tasks sequentially within an interactive Python

notebook. Each task involves modifying code, running cells, and writing brief

analytical responses. 

 Most of the code you need will be provided in the notebook. You

will modify only designated sections marked with "TODO." 

 Some tasks require written responses in markdown cells. Double-click

the markdown cell to edit and press Shift+Enter when done. 

 Run code cells after making changes to review your outputs

before submitting. 

 Your work will be saved automatically. You will be able to exit the

notebook and later resume where you left off. 

 All scoring takes place after final submission. No feedback is provided

during the assessment. 

Tab 3:  Evaluation Criteria 

On clicking Tab 3:  Your performance is evaluated across three pillars: 

Data Preparation and Integrity (39%) Detecting, correcting, and
documenting data quality issues. 

Applied Analysis and Visualization (44.5%) Accuracy and logical
consistency of calculations, metrics, and charts. 

Interpretation and Communication (16.5%) Clarity, evidence-based
reasoning, and audience-appropriate conclusions. 

You will receive one of two performance levels: Proficient or Emerging. No

numeric score is displayed. You will receive feedback on each pillar to guide

further development. 

Tab 4:  Keys to Success 

On clicking Tab 4:   

Working through the notebook: 

 Work sequentially through each task. Each task builds on

the previous one. 

 Run your code after each change to review your outputs. 

 Check that your results are logically consistent before submitting. 

Writing your responses: 

 Be clear and specific about what you observe. 

 Reference outputs or results where relevant. 

 Focus on reasoning and accuracy rather than length. now the interaction will be like after opening of all 4 tabs the two buttons which will be present on footer of body one will be launch simulation and second will be tutorial and launch simulation will be primary button and tutorial will be secondary button and these buttons will only get enable when learner will open all 4 tabs now generate UI for this by keeping the modern UI trends in your mind and UX laws and accebility criteria dont make flat design restructure this prompt according to the claude.

gpt-5.2-search
No Sources
Here’s a Claude-ready prompt you can copy/paste. It’s structured, specific, and forces a modern UX/UI redesign with clear deliverables.

Claude Prompt (Restructured)
Role / Persona
You are a Senior Product Designer + UX Researcher with strong UI craft. You redesign flows to be modern, accessible, conversion-friendly, and low-friction.

Context
I’m sharing the screen part of a task flow only (screens/wireframes/screenshot mockups). The current UX is not good. Your job is to improve the UX and modernize the UI while keeping the task goal intact.

Input

Screens of the task flow: (I will provide images / screen list here)
Platform: (Web / iOS / Android / Responsive)
Primary user goal for this flow: (write here)
Business goal (if any): (write here)
Brand constraints (if any): (write here, or “none”)
What you must do
1) Diagnose UX issues (expert critique)
Review the provided screens and identify problems with:

Information architecture and step clarity
Navigation & wayfinding (where am I, what’s next, can I go back?)
Cognitive load and unnecessary decisions
Visual hierarchy and scanability
Form UX (inputs, validation, error prevention, defaults)
Microcopy (clarity, tone, ambiguity, missing guidance)
Feedback states (loading, success, failure, empty states)
Accessibility (WCAG: contrast, focus order, tap targets, labels, error messaging)
Consistency (components, spacing, typography, interaction patterns)
Output this section as a prioritized list with severity (High/Med/Low) and why it hurts users.

2) Redesign the flow (modern UI + better UX)
Propose an improved version of the same flow:

Restructure steps if needed (reduce steps, merge screens, progressive disclosure)
Create a clear primary CTA strategy
Make the design consistent with modern UI patterns (clean layout, spacing system, clear typography, strong hierarchy)
Ensure usability for mobile + desktop (if responsive)
Include edge cases and states (errors, empty, disabled, loading)
Important: Keep the flow realistic and buildable.

3) Explicitly apply UX “laws” and best practices
In your explanation, explicitly tie changes to relevant principles, such as:

Hick’s Law (reduce choices)
Fitts’s Law (tap targets, CTA placement)
Jakob’s Law (use familiar patterns)
Miller’s Law (chunking)
Tesler’s Law (avoid complexity)
Aesthetic-Usability Effect (cleaner UI improves perceived ease)
Nielsen heuristics (visibility of system status, error prevention, etc.)
WCAG accessibility basics (labels, contrast, focus)
Don’t just name them—explain how each one informed the redesign.

Output format (strict)
A) Executive summary (5–10 bullets)
What’s broken
What you changed
Expected impact
B) UX issues table
A table with columns:

Screen
Issue
Severity
Evidence / why it’s a problem
Fix
C) Proposed improved flow
Step-by-step flow list (Step 1, Step 2…)
For each step: purpose + key UI elements + primary/secondary actions
D) Screen-level redesign specs (practical)
For each screen provide:

Layout structure (header/body/footer)
Component list (fields, cards, buttons, nav)
Interaction behavior (validation rules, error handling, loading)
Microcopy (titles, helper text, button labels)
E) Accessibility checklist
Labels, focus order, keyboard nav (if web)
Tap target sizes
Contrast and error messaging
Screen reader considerations
F) Final “quick wins” vs “bigger changes”
Two lists:

Quick wins (low effort, high impact)
Bigger structural improvements (higher effort)
Constraints
Do not invent user requirements I didn’t provide; if needed, make clearly labeled assumptions.
Keep recommendations implementable.
Be specific (exact labels, button text, spacing/structure guidance).
Prioritize clarity, speed, and error prevention.
If you want, paste the screens (or describe each screen in order), and I can also tailor this prompt for your exact product (e.g., fintech onboarding, checkout, booking flow, internal tool) so Claude’s output becomes even more directly usable.





This the screen part of task flow only but the UX of thhis task is not as good work more on the UX and improve the design and make design which is according to the modern UI which follows all laws of UX restructure this prompt according to the claude

