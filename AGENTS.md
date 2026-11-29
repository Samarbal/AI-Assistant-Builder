# Project rules for AI development

## Project context

This project is an AI Assistant Builder platform: users create and configure specialized AI assistants, ground them with their own knowledge, test them, publish them, and embed them into external websites.

## Development rules

- Capture intent before writing specifications, implementation plans, or application code. Use the existing `.agents/skills/intent-interview/SKILL.md` for intent interviews and preserve that skill unchanged.
- Use `docs/glossary.md` for established terminology and `intent/_template.md` for intent documents.
- Record unknowns as open questions. Do not invent requirements or present assumptions as agreed decisions.
- Keep intent documents in draft status after an interview. Do not infer approval from their existence.
- Keep work within the requested scope. At this foundation stage, do not create application code, initialize FastAPI, define a database schema, or select AI providers, vector databases, or infrastructure.
- Add specifications, plans, and architecture decision records only when the corresponding work is requested and supported by established intent. Record decisions with their rationale; leave undecided choices open.
- Preserve unrelated files and user changes. Validate documentation for consistency and report exactly what changed.


## Mandatory Phase Learning Review

After completing each implementation phase:

1. Run the relevant tests and report their results.
2. Verify the phase against its acceptance criteria.
3. Invoke the phase-learning skill.
4. Generate docs/learning/PHASE-N-EXPLAINED.md.
5. Present the learning report to the developer.
6. Wait for developer review before starting
   the next phase.

Do not treat code generation as proof of correctness.
Do not mark unverified tests as passed.



## Documentation locations

- `intent/`: problem, users, goals, workflows, scope, constraints, and open questions.
- `docs/glossary.md`: established project terminology.
- `docs/ai-sdlc/specs/`: future specifications.
- `docs/ai-sdlc/plans/`: future implementation plans.
- `docs/ai-sdlc/adr/`: future architecture decision records.


Implement UI-05: Knowledge File Frontend Integration.

**Context**
- UI-02, UI-03, and UI-04 are complete.
- Phase 2 document-management backend is complete.
- Existing authentication and owner-scoped assistant workflows must be preserved.

**Task**
1. Inspect the relevant frontend components and existing backend knowledge API contracts.
2. Reuse existing UI components, authentication, and API patterns.
3. Implement authenticated knowledge file listing, PDF/DOCX upload, private download, and deletion.
4. Display processing states, loading indicators, empty states, and actionable errors.
5. Enforce client-side UX limits of 5 files per assistant and 10 MB per file, while preserving backend enforcement.
6. Handle expired sessions and failed API requests safely.
7. Add focused component and browser tests using controlled HTTP responses.

**Constraints**
- Follow AGENTS.md and approved project specifications.
- Do not modify backend APIs unless a confirmed contract mismatch blocks integration.
- Do not add dependencies without justification.
- Do not refactor unrelated code.
- Do not change live Supabase data or deploy.
- Keep implementation and tool output concise.

**Workflow**
- First, inspect the relevant files and summarize the implementation plan in no more than 8 bullets.
- Identify any contract mismatch or blocking decision before coding.
- If no blocker exists, proceed with implementation.
- Run focused tests, then relevant lint, TypeScript, and build checks.
- Report changed files, test results, remaining risks, and whether UI-05 is complete.  
v