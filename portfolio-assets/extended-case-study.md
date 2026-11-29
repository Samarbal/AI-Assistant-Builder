# AI Assistant Builder

## Project overview

AI Assistant Builder is a full-stack application for configuring customer-service assistants around business documents. It combines an owner workspace, document processing, retrieval-augmented generation (RAG), a testing playground, publishing, and a website widget. Public chat is currently restricted to approved demo testers.

## Business problem

Businesses often keep answers to recurring customer questions across policy documents and guides. Finding and maintaining those answers takes time, while a generic chatbot can respond with unsupported information. This project explores a way to make approved business knowledge available through a configurable assistant.

## Proposed solution

An owner configures an assistant, uploads PDF or DOCX files, prepares the extracted text for semantic search, and tests questions in a private playground. The backend retrieves relevant chunks and asks a language model to answer from that evidence. If sufficient evidence is unavailable, the configured fallback is used. Owners can publish a version and obtain an embed snippet; visitor chat remains gated for approved demo use.

## Key features

- Owner authentication and assistant configuration, including behavior and appearance settings.
- Private knowledge-file upload, status, temporary download and removal; up to five current files of 10 MB each.
- Document extraction and explicit, bounded knowledge preparation.
- Playground answers with source citations and a configured fallback.
- Published snapshots, embed code, a cross-origin iframe widget and owner conversation history.
- Responsive owner interface and handling for session expiry and failed requests.

## Technical architecture

The React interface calls authenticated FastAPI endpoints. The backend extracts document text, creates token-aware chunks, generates embeddings, and stores versioned chunks in PostgreSQL using pgvector. At question time, the backend embeds the query, retrieves eligible chunks and sends selected evidence to the generation provider. It checks citation membership and source excerpts; this does not prove that every generated claim is factually supported. The published widget communicates through public endpoints gated by a demo access code.

## Technology stack

React, TypeScript, Vite, FastAPI, Python, SQLAlchemy, Alembic, Supabase Auth and Storage, PostgreSQL with pgvector, OpenAI embeddings, Groq generation, Vitest, pytest and Playwright.

## Technical challenges and solutions

- **Separating owners and their data:** authentication provides owner identity; application authorization and database row-level security enforce access boundaries.
- **Processing documents safely:** file limits, extraction states and explicit preparation make document readiness visible; failed files can be removed and replaced.
- **Constraining generated responses:** retrieval supplies source evidence, structured output and citation validation limit accepted references, and a fallback handles insufficient evidence. These controls do not guarantee correctness.
- **Embedding on other websites:** a cross-origin iframe and restricted public endpoints isolate widget state; the current implementation requires a demo access code.

## Verified results

Local frontend tests: 73 component tests and 11 focused browser tests passed using controlled responses. Lint and production build passed; the build reported a bundle-size warning. The backend suite rerun reported 458 passed, 39 skipped and one setup error; the affected test passed when run separately. These checks do not establish live end-to-end performance or commercial outcomes. Screenshots show the actual frontend with simulated responses, including the example answer.

## Potential business applications

Customer-service FAQs, product information, shipping and returns policies, and internal knowledge demonstrations are plausible applications. These are examples, not documented customer deployments.

## Current limitations

Public chat is demo-gated, and a live end-to-end run was not performed in this audit. The screenshots use controlled responses, not uploaded documents processed by a live model. Provider credentials, database setup, prepared indexes and deployment configuration are required for real operation. Scanned-only PDFs and OCR are unsupported. Citation validation cannot guarantee factual accuracy. The repository contains older status documentation that conflicts with newer code, so deployment readiness requires a fresh review.
