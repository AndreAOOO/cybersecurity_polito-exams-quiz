# One quiz — Embedded OS and Information System Security

A static study site for both subjects in one place. It needs no paid service, application server, or database.

## Project files

- `index.html`, `styles.css`, `app.js`: quiz interface and behavior.
- `data/Embedded_OS_Architectures_2026-27_Part_1_1_questions.txt`: EOS question bank; not changed in this update.
- `data/information_system_security_questions.txt`: ISS question bank with AI-generated answer annotations for closed questions and a disclaimer.
- `data/solutions.js`: model answers and explanations for open questions and selected closed questions.
- `data/rationales.js`: English, option-by-option explanations for every closed question.
- `data/generated_questions.js`: five new AI-generated 10-question exam sessions for each subject, with answer keys, option rationales, and source-page links.
- `data/references.js`: ISS source-page references used by the answer panels.
- `data/eos_references.js`: EOS source-page references used by the answer panels.
- `data/references/eos/`: copies of the EOS course slides linked by week and PDF page.
- `data/references/`: copies of the three ISS PDFs, opened at the cited page in a new tab.
- `.github/workflows/deploy.yml`: automatic GitHub Pages deployment from the `main` branch.

Choose a subject from the sidebar, then filter by exam session and question type. You can set the session length or review only flagged questions. Progress, notes, and answers stay in this browser and are not sent to a server.

Practice is the default mode. Timed Exam is an optional mode with a 30, 60, or 90 minute timer and feedback shown at the end. EOS answer keys come from the supplied quiz. The ISS answer annotations and model answers in `data/solutions.js` are AI-generated and have not been verified by the instructor. For both subjects, the answer panel links to relevant pages in the supplied course PDFs; these links support study but do not turn generated answers into an official key.

At the bottom of the **Exam session** menu, select **All AI-generated questions** or one of the six **AI generated** exams. Each subject has 60 original practice questions split into six sessions of 10. Exam 6 is an extra format: EOS has worked scheduling and concurrency exercises; ISS mixes closed questions with open responses. Open responses include an ideal answer and explanation. Generated questions link to the relevant course PDF pages. The answer choices are padded to the same character length within each question. These are AI-generated study materials, not official exam questions or instructor-verified solutions.


