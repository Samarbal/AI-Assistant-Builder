# Experimental roadmap — proposed, not executed

The research code and data should be isolated from the application (separate package, local store/database, configuration, and fixtures). No application migration or provider call is needed to plan this study. The existing RAG is the engineering baseline described in `research/feasibility/repository-audit.md`; it is not an established Arabic quality benchmark.

## Dataset and ground truth proposal

Construct a **small, permission-cleared Arabic corpus** rather than claim an existing dataset. Start with four independent document families, each at most five text-native PDF/DOCX files under 10 MB, to respect the application's baseline limits. Target roughly 20 documents and 120 Arabic questions (about 30 per family), including exact fact, paraphrase, numeric/date, negation, multi-document, unanswerable, and deliberate conflicting-source cases. Add a small Arabic-question/English-document stratum only if cross-language retrieval is an explicit objective. These are design targets, not data already collected. Split by document family (for example two development, one validation, one held-out test) so paraphrases of the same policy do not cross splits; the small held-out set limits statistical claims.

For each question, record: language/dialect, document family, answerability, acceptable answer facts, source document and exact supporting spans, any contradictory spans, and a short rationale. Three proposed roles (for example public, staff, administrator) need a document-by-role access matrix and policy version; names and grants are placeholders until reviewed. Derive role-specific gold answerability and evidence from **authorized** documents, including cases where a fact exists only in a forbidden document. Annotate a claim-level set of supported, contradicted, and unsupported generated answers independently of the verifier. Two annotators should label a subset blindly, adjudicate disagreements, and report agreement. Store licenses, redaction rules, corpus hashes, split IDs, annotation versions, and provenance. Map span labels to chunk IDs separately for each chunker to avoid making one chunker the gold standard.

Existing `docs/ai-sdlc/contracts/phase-3-fixtures.json` can seed negative-control ideas (foreign owner, removed source, Arabic injection), but it is synthetic contract data and must not be presented as research evidence. Public named Arabic datasets are optional only after licensing, task fit, and provenance review; none is assumed here.

## Four configurations and valid comparisons

| Configuration | What runs | Variables changed relative to predecessor | Valid question |
| --- | --- | --- | --- |
| **C0 existing RAG baseline** | Reproduce current extraction, `cl100k_base` 600/100 chunking, fixed embedding space, exact top-five cosine/threshold, English grounding prompt and citation checks in an isolated harness. If original paid providers cannot be used, label the replacement **baseline emulation**, not the actual existing system. | Reference condition; no roles or semantic verifier. | What does the existing design do on this Arabic corpus under recorded provider conditions? |
| **C1 Arabic-adapted RAG** | Arabic-tested extraction, segmentation and a permitted multilingual embedding; Arabic-aware prompt/byte policy only if explicitly selected. Same documents, questions and answer labels. | Potentially multiple changes: extraction, chunker, embedding, threshold, prompt and context budget. | Does the *bundle* improve Arabic quality? It cannot attribute gains to one component. Run one-change-at-a-time chunking, embedding, threshold and prompt ablations where feasible. |
| **C2 C1 + role-aware retrieval** | Same C1 parser, chunks, embeddings, threshold, generator, and corpus; add trusted role principal and authorization before ranking/limit, plus policy-version checks. | Access policy and candidate set change; retrieved evidence may differ by design. | Does each role receive only authorized evidence, and how much authorized answer coverage remains? Compare per-role gold outcomes, not raw answer agreement with C1 when forbidden documents were formerly visible. |
| **C3 C2 + answer verification** | Freeze C2 retrieval results, generator candidates, role policy and prompts where possible; run the verifier and abstention/correction rule over those exact saved candidates. | Verification decision and output policy only. | Does verification reduce unsupported released claims without excessive rejection of supported answers? Online end-to-end reruns are secondary because generation randomness changes candidates. |

The four rows are a staged engineering comparison, **not one controlled causal experiment**. C0→C1 changes a bundle; C1→C2 changes the admissible evidence universe; C2→C3 can be a paired verifier experiment only with identical candidate answers and evidence. Record provider/version, prompt, retrieval threshold, token and byte budgets, parsing success, and hardware for every run. Tune thresholds only on development/validation data; freeze before held-out evaluation.

## Measures and analysis

| Layer | Primary measures | Required negative controls/confounders |
| --- | --- | --- |
| Ingestion | Extraction success, manually checked span accuracy, missing/out-of-order text rate | Native vs scanned PDF, tables, RTL layout, diacritics, mixed digits; exclude/label parser failures instead of scoring them as retrieval misses. |
| Retrieval | Gold-span/document recall@5, MRR, nDCG@5 if graded labels exist; no-evidence false-positive rate | Chunk size/count, duplicate overlap, threshold tuning, embedding dimensionality, corpus size, cross-language stratum. Report per-family intervals, not only pooled average. |
| Authorization | Unauthorized chunk/excerpt exposure count and rate (target **zero** in tests), authorized recall@5, role-specific answerability/abstention | Forbidden document ranked first; same owner but wrong role; overlapping grants; revocation during generation; deleted/version-changed source; metadata, logs, caches and verifier input. A test zero is evidence for tested cases, not a formal security proof. |
| Answer | Human-scored factual correctness, unsupported claim rate, contradiction rate, citation precision, answerable/unanswerable abstention, coverage vs accuracy | Fluent but false answer with valid citation (`backend/tests/test_generation.py` shows this is possible); Arabic negation/numbers, long context, prompt injection, model stochasticity. |
| Verifier | Claim support precision/recall, false acceptance/rejection, selective risk at coverage levels, decision latency | Blind gold labels, verifier/generator model overlap, prompt leakage, class imbalance. Report disagreements and failure examples. |

Use paired per-question outcomes and confidence intervals (for example document-family bootstrap, with method declared before seeing test outcomes). Do not claim significance from 120 questions if family-level sample is only four. Keep raw content in the permission-cleared research store; release only licensed/redacted examples and reproducible manifests. Record exact prompts, hashes, package lockfiles, model weights/versions or service snapshot, random seeds, response IDs, runtime, cost (zero paid calls for this phase), and failure classifications. Determinism is a goal for indexing; generation may still vary, so repeat a bounded subset and report variance.

## Sequence and stop points

1. Review corpus rights, research roles, model/hardware access, and gold-label protocol. Freeze the isolated harness interface.
2. Reproduce C0 behavior with offline fixtures; mark any substitute model as emulation. Audit Arabic extraction before interpreting retrieval scores.
3. Run C1 and component ablations; select threshold on development data only.
4. Run role matrix and adversarial authorization tests for C2. Stop if any unauthorized evidence reaches retrieval output or generation/verifier context.
5. Save C2 candidates and run paired C3 verification. Adjudicate verifier errors, then evaluate frozen configurations on held-out families.
6. Publish a limitations-first report: small dataset, model access restrictions, OCR exclusions, role-policy assumptions, and reproducibility boundaries.

No dataset, result, paper, or model performance is asserted by this roadmap.
