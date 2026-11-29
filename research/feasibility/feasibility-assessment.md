# Feasibility assessment

Assessment date: 2026-11-04. Scope: three students, approximately six calendar months, research isolated from the current application, no production changes or paid provider calls. Estimates are **person-weeks**, not elapsed weeks. Assume each student can contribute about 10 focused engineering hours/week after coursework, meetings, annotation, and writing; 26 weeks yield roughly 780 focused team-hours (about 19.5 conventional 40-hour person-weeks). Actual capacity must be confirmed. Model/hardware and data permissions remain unknown.

| Capability | Reuse | Required isolated work | Complexity / dependencies | Main technical risks | Evaluation and estimated effort |
| --- | --- | --- | --- | --- | --- |
| Corpus ingestion and Arabic extraction | `document_worker.py:extract`, `extraction.py:extract_text`, `KnowledgeService` workflow, text/hash metadata. | Build a research-only import/manifest path; annotate extraction defects; optionally add OCR only if scope demands it. Preserve document/page provenance for gold spans. | Medium; text-native licensed Arabic documents, parser environment. | RTL ordering, tables, scanned pages, licensing and sensitive content. | Character/word extraction audit on sampled pages; error taxonomy. **2–3 person-weeks** without OCR; OCR adds **2–4**. |
| Arabic chunking | `DeterministicChunker`, `SourceText`, stable offsets, tokenizer fingerprinting and tests. | Implement research-only segmentation variant(s), span mapping, and ablations; keep baseline intact. | Medium; reliable source offsets and a chosen segmentation policy. | Normalization changes citations; sentence boundaries are ambiguous; unequal chunk counts alter retrieval. | Span integrity tests plus retrieval recall under fixed model; **2–3 person-weeks**. |
| Multilingual embeddings/retrieval | `EmbeddingProvider` abstraction, manifest/version idea, exact cosine SQL, `calibration.py`. | Choose an accessible model, build separate index, tune thresholds only on development data, run lexical/vector baselines if time. | Medium-high; local compute, model license, comparable dimension/index format. | Model mismatch, token limits, Arabic dialect shift, latency; current schema is fixed at 768. | Recall@5/MRR, answerability calibration, latency; **2–3 person-weeks**. |
| Document roles and secure retrieval | Existing owner/assistant boundaries, RLS patterns, draft/public snapshot versioning. | Define trusted principal/policy, build a role-aware research retrieval service with authorization before ranking/limit; test policy changes and all evidence outputs. | High; role semantics and threat model must be agreed. | Leakage through top-k post-filter, cache/log/citation paths, stale grants, covert answer leakage. | Authorized recall@5 and unauthorized exposure rate, adversarial role matrix; **3–4 person-weeks**. |
| Evidence-based verification | Evidence/citation structures, structured answer envelope, fallback path, negative test showing semantic gap. | Claim-level Arabic annotation, independent verifier, abstention/correction policy, inspectable verdict trace. | High; good labelled claims and permitted verifier model. | Same-model bias, false support from superficial quotes, unsupported numbers/negation, over-abstention. | Claim support precision/recall, unsupported-claim rate, selective answer accuracy; **3–4 person-weeks**. |
| Reproducible evaluation and report | Lockfiles, synthetic fixtures, local integration tests, calibration output. | Versioned dataset/splits, blinded labels, run manifests, paired comparisons, confidence intervals, cost/latency accounting, threat tests. | Medium; annotation time and data rights. | Leakage between tuning/test sets, small samples, non-deterministic generation, evaluator disagreement. | Rerun from locked manifest, inter-annotator agreement, paired bootstrap or exact tests as appropriate; **2–3 person-weeks**. |

Ranges total **14–20 person-weeks** before OCR. With the 19.5 person-week focused capacity assumption, a 20-week realization has no contingency; the team should cap the first study at text-native documents and one Arabic segmentation method, one multilingual embedding candidate, one role policy, and one verifier. Schedule a decision after a small data/compute pilot; reduce scope if the pilot fails. This is an estimate, not a commitment.

## Six-month staging and ownership proposal

| Time | Research output | Lead, with cross-review |
| --- | --- | --- |
| Weeks 1–3 | Reviewed research intent/threat model, corpus rights, 5-document pilot, compute feasibility, evaluation protocol | All three |
| Weeks 4–8 | Frozen baseline runner, source extraction audit, Arabic chunking and embedding candidate pilot | Student A ingestion/chunking; B retrieval; C annotations |
| Weeks 9–13 | Role policy model, pre-ranking authorization implementation, security tests, role-labelled corpus | Student B lead; A and C adversarial review |
| Weeks 14–18 | Claim verifier, Arabic support labels, abstention behavior and negative controls | Student C lead; A/B review |
| Weeks 19–22 | Paired evaluations, ablations, error analysis, robustness reruns | All three |
| Weeks 23–26 | Thesis, artifact cleanup, reproducibility package, demo, limitations | All three |

## Decision

**Conditionally feasible, with sufficient engineering and experimental depth for three students.** Depth comes from measurable Arabic retrieval design, authorization at the retrieval boundary, and semantic verification with negative controls, plus reproducible comparison. The existing code is a useful baseline and source of boundary patterns, but its SaaS workflow alone is not the research contribution. A defensible project needs explicit gold evidence/policies, held-out cases, ablations, and a reported failure analysis. The role-aware and verifier stages should remain in a separate experimental runtime; the current application's five-file limit and provider-fixed schema should not be silently changed to fit the study.

## Gates and assumptions needing human review

- Confirm available GPUs/CPU and allowed model licenses before choosing embeddings, generator, or verifier. The existing OpenAI/Groq adapters are useful interface examples but would incur paid/network calls if used normally; this proposal assumes local or explicitly free access.
- Confirm corpus rights and whether scanned PDFs are in scope. OCR materially changes effort.
- Approve role semantics and expected authorization timing before security design. The application's owner UUID is not a substitute for research roles.
- Fix a maximum annotation budget and minimum held-out count after a pilot. No performance result or statistical power is claimed in advance.
- Approve a separate research intent before implementation, consistent with `AGENTS.md`; this audit itself does not approve or start implementation.
