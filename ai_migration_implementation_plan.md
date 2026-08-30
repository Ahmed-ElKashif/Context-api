# AI Consolidation → Microservice-Ready Architecture

Consolidate all scattered AI-related code into `src/features/ai/` so the folder becomes a **100% self-contained AI logic unit** — the prerequisite step before splitting it into an independent `context-ai` microservice (Phase 2 per the [strategy doc](file:///d:/El%20Kashif/Final%20Project/context-api/context_strategy_Important_readme.md)).

---

## Resolved Decisions

| Question | Decision |
|---|---|
| **Q1: Comparison CRUD stays or moves?** | ✅ Controller stays in `features/comparison/` as thin HTTP layer. AI services + data models move into `ai/comparison/`. |
| **Q2: `comparison.schema.ts`?** | ✅ Stays in `features/comparison/` — it's Zod HTTP input validation, not AI logic. |
| **Q3: Prettify controller/routes?** | ✅ Stay in `features/prettify/` — keeps `ai/` 100% self-contained AI logic with zero HTTP concerns. The core API handles HTTP, the AI folder handles intelligence. |

---

## 🔍 Current State vs Target State

### Before (scattered)
```
features/
├── ai/                    ← partial AI hub
├── comparison/            ← has DeepThinker + RAG chat (AI logic mixed with HTTP)
├── documents/
│   ├── chat/              ← has document RAG chat service (AI logic)
│   └── analysis/          ← has suggested-focus (pure DB, NOT AI)
└── prettify/              ← has AI orchestration service mixed with HTTP
```

### After (consolidated)
```
features/
├── ai/                    ← 100% self-contained AI boundary (microservice-ready)
│   ├── chat/              ← moved from documents/chat/
│   ├── comparison/        ← moved from features/comparison/ (AI parts only)
│   └── prettify/          ← enriched with orchestrator from features/prettify/
├── comparison/            ← thin HTTP controller + routes + schema (no AI logic)
├── documents/
│   ├── analysis/          ← suggested-focus stays (pure DB scoring)
│   └── actions/ai/        ← thin HTTP actions stay (delegate to ModelRegistry)
└── prettify/              ← thin HTTP controller + routes + schema (no AI logic)
```

---

## Benefits & Risk Assessment

### ✅ Benefits

| Dimension | Impact |
|---|---|
| **Architecture** | ★★★★★ — `ai/` becomes the exact extraction boundary for the Phase 2 `context-ai` microservice. |
| **Performance** | ★★★☆☆ — No immediate perf gain, but enables Phase 2 decoupling that prevents AI from starving file I/O. |
| **Security** | ★★★★☆ — All AI attack surface (prompt injection, token budget, model routing) gets a single perimeter. |
| **Developer Experience** | ★★★★★ — AI work = one folder. No hunting across 4 different feature directories. |
| **Testing** | ★★★★☆ — All AI tests run as a single suite. Mock boundaries become cleaner. |

### ⚠️ Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| **Import path breakage** | 🔴 High | `tsc --noEmit` catches 100% of broken imports. Single atomic commit. |
| **Route path regression** | 🟡 Medium | URL paths (`/api/comparison/*`, `/api/prettify/*`) are untouched — routes stay in their feature folders. |
| **Git blame noise** | 🟡 Medium | Structural move in one commit, logic changes in a separate commit. |
| **Test mock paths** | 🟡 Medium | `tsc` + `jest --bail` catches all broken mocks. |

### 🔒 What Does NOT Move

| File | Reason |
|---|---|
| [suggested-focus.service.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/analysis/suggested-focus.service.ts) | Pure MongoDB scoring. Zero LLM calls. Belongs to core API. |
| [document.model.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/document.model.ts) | Shared infrastructure — both core API and AI service need it. |
| [comparison.controller.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.controller.ts) | HTTP layer — stays outside the AI boundary. |
| [comparison.routes.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.routes.ts) | HTTP routing — stays outside the AI boundary. |
| [comparison.schema.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.schema.ts) | Zod validation — HTTP concern, not AI. |
| [prettify.controller.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/prettify/prettify.controller.ts) | HTTP layer — stays outside the AI boundary. |
| [prettify.routes.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/prettify/prettify.routes.ts) | HTTP routing — stays outside the AI boundary. |
| [prettify.schema.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/prettify/prettify.schema.ts) | Zod validation — HTTP concern, not AI. |
| `documents/actions/ai/*` (6 files) | Thin HTTP actions that delegate to `ModelRegistry`. |
| `folders/actions/ai/*` | Thin HTTP action that calls `ModelRegistry.folderProposerService`. |
| [stream-document-statuses.action.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/actions/ai/stream-document-statuses.action.ts) | SSE stream tied to Express `res` — HTTP concern. |
| [get-document-statuses.action.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/actions/ai/get-document-statuses.action.ts) | No AI involvement at all despite being in an `ai/` subfolder. |

---

## Proposed Changes

### Component 1: Move Comparison AI Logic → `ai/comparison/`

DeepThinker uses 3 LLM models with cascading fallback. Comparison chat uses dual-doc RAG + vector search + Cohere reranking. All pure AI logic.

#### [NEW] `src/features/ai/comparison/deep-thinker.service.ts`
Move from [deep-thinker.service.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/deep-thinker.service.ts).
- Update import: `../documents/document.model` → `../../documents/document.model`
- Update import: `../ai/pipeline/document-preview.service` → `../pipeline/document-preview.service`

#### [NEW] `src/features/ai/comparison/comparison.service.ts`
Move from [comparison.service.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.service.ts).
- Update import: `../documents/document.model` → `../../documents/document.model`
- Update import: `./comparison-chat.model` → stays `./comparison-chat.model` (moves together)
- Update import: `../../config/models.registry` → `../../config/models.registry` (same depth)

#### [NEW] `src/features/ai/comparison/comparison-chat.model.ts`
Move from [comparison-chat.model.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison-chat.model.ts). No import changes needed (only uses `mongoose`).

#### [NEW] `src/features/ai/comparison/comparison-record.model.ts`
Move from [comparison-record.model.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison-record.model.ts). No import changes needed (only uses `mongoose`).

#### [MODIFY] [comparison.controller.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.controller.ts)
Update imports for moved files:
```diff
-import { ComparisonRecordModel } from './comparison-record.model'
+import { ComparisonRecordModel } from '../ai/comparison/comparison-record.model'
-const { ComparisonMessageModel } = require('./comparison-chat.model')
+const { ComparisonMessageModel } = require('../ai/comparison/comparison-chat.model')
```

#### [MODIFY] [comparison.routes.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/comparison/comparison.routes.ts)
No changes needed — it imports from `./comparison.controller` which stays in place.

#### [DELETE] Original files from `features/comparison/`:
- `deep-thinker.service.ts`
- `comparison.service.ts`
- `comparison-chat.model.ts`
- `comparison-record.model.ts`

---

### Component 2: Move Document Chat Logic → `ai/chat/`

Document chat is pure RAG + LLM inference — vector search, Cohere reranking, streaming LLM response.

#### [NEW] `src/features/ai/chat/document-chat.service.ts`
Move from [document-chat.service.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/chat/document-chat.service.ts).
- Update import: `../../ai/models/chat.model` → `../models/chat.model`
- Update import: `../../../config/models.registry` → `../../../config/models.registry` (same depth)
- Update import: `../document.model` → `../../documents/document.model`

#### [MODIFY] No action file changes needed
Both [chat-with-document.action.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/actions/ai/chat-with-document.action.ts) and [get-document-chat-history.action.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/documents/actions/ai/get-document-chat-history.action.ts) already use `ModelRegistry.documentChatService` — they don't import the chat service directly.

#### [DELETE] `src/features/documents/chat/document-chat.service.ts` (moved)

---

### Component 3: Move Prettify Orchestrator → `ai/prettify/`

The `prettify.service.ts` does document classification, validation, and agent invocation — it's the prettify AI pipeline coordinator.

#### [NEW] `src/features/ai/prettify/prettify-orchestrator.service.ts`
Move and rename from [prettify.service.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/prettify/prettify.service.ts).
- Update import: `../documents/document.model` → `../../documents/document.model`
- Update import: `../ai/prettify/prettify-validator.service` → `./prettify-validator.service`
- Update import: `../ai/prettify/prettify-agent.service` → `./prettify-agent.service`
- Update import: `../ai/prettify/document-classifier` → `./document-classifier`
- Update import: `../../config/models.registry` → `../../../config/models.registry`

#### [MODIFY] [prettify.controller.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/features/prettify/prettify.controller.ts)
Update import:
```diff
-import { PrettifyService } from './prettify.service'
+import { PrettifyService } from '../ai/prettify/prettify-orchestrator.service'
```

#### [DELETE] `src/features/prettify/prettify.service.ts` (moved)

---

### Component 4: Update `models.registry.ts` Imports

#### [MODIFY] [models.registry.ts](file:///d:/El%20Kashif/Final%20Project/context-api/src/config/models.registry.ts)
```diff
-import { DeepThinkerService } from '../features/comparison/deep-thinker.service'
+import { DeepThinkerService } from '../features/ai/comparison/deep-thinker.service'
-import { DocumentChatService } from '../features/documents/chat/document-chat.service'
+import { DocumentChatService } from '../features/ai/chat/document-chat.service'
-import { ComparisonService } from '../features/comparison/comparison.service'
+import { ComparisonService } from '../features/ai/comparison/comparison.service'
```

---

### Component 5: Update Test File Imports

#### [MODIFY] `src/features/comparison/__tests__/*`
Update mock paths and imports for moved comparison services and models.

#### [MODIFY] `src/features/documents/chat/__tests__/*`
Update mock paths and imports for moved chat service.

#### [MODIFY] `src/features/prettify/__tests__/*`
Update mock paths and imports for moved prettify orchestrator.

---

### Component 6: Zero Frontend Impact

> [!IMPORTANT]
> **No API URLs change.** The `app.ts` file keeps the exact same route mountpoints:
> ```typescript
> app.use('/api/comparison', comparisonRoutes)  // ← unchanged
> app.use('/api/prettify', prettifyRoutes)       // ← unchanged
> app.use('/api/documents', documentRoutes)      // ← unchanged
> app.use('/api/ai', aiRoutes)                   // ← unchanged
> ```
> **Frontend, Mobile, and Desktop apps see zero API contract changes.**

---

## Resulting `ai/` Folder Structure

```
src/features/ai/
├── agents/                              # LLM agent services
│   ├── orchestrator.service.ts
│   ├── synthesizer.service.ts
│   ├── cognitive-load.service.ts
│   └── visual-cortex.service.ts
├── chat/                                # ← MOVED from documents/chat/
│   ├── document-chat.service.ts
│   └── __tests__/
├── comparison/                          # ← MOVED from features/comparison/ (AI parts)
│   ├── deep-thinker.service.ts
│   ├── comparison.service.ts
│   ├── comparison-chat.model.ts
│   ├── comparison-record.model.ts
│   └── __tests__/
├── models/                              # Shared Mongoose models
│   ├── chat.model.ts
│   └── token-budget.model.ts
├── organizer/                           # Folder organizer
│   ├── folder-organizer.service.ts
│   └── folder-proposer.service.ts
├── pipeline/                            # Neural Cortex
│   ├── document-pipeline.service.ts
│   ├── document-preview.service.ts
│   └── __tests__/
├── prettify/                            # Prettify engine (enriched)
│   ├── prettify-agent.service.ts
│   ├── prettify-validator.service.ts
│   ├── prettify-orchestrator.service.ts # ← MOVED from features/prettify/
│   ├── document-classifier.ts
│   ├── classifiers/
│   ├── prompts/
│   └── schemas/
├── search/                              # Vector + Semantic search
│   ├── vector.service.ts
│   └── search.service.ts
├── security/                            # Prompt guard
│   └── prompt-guard.service.ts
├── synthesis/                           # Bulk synthesis
│   └── synthesis.service.ts
├── __tests__/                           # AI test suites
├── ai.controller.ts
├── ai.events.ts
├── ai.routes.ts
├── ai.schema.ts
└── ai.service.ts                        # Backward-compat façade
```

---

## File Move Summary

| # | Action | Source | Destination |
|---|---|---|---|
| 1 | **MOVE** | `comparison/deep-thinker.service.ts` | `ai/comparison/deep-thinker.service.ts` |
| 2 | **MOVE** | `comparison/comparison.service.ts` | `ai/comparison/comparison.service.ts` |
| 3 | **MOVE** | `comparison/comparison-chat.model.ts` | `ai/comparison/comparison-chat.model.ts` |
| 4 | **MOVE** | `comparison/comparison-record.model.ts` | `ai/comparison/comparison-record.model.ts` |
| 5 | **MOVE** | `documents/chat/document-chat.service.ts` | `ai/chat/document-chat.service.ts` |
| 6 | **MOVE+RENAME** | `prettify/prettify.service.ts` | `ai/prettify/prettify-orchestrator.service.ts` |
| 7 | **UPDATE** | `config/models.registry.ts` | 3 import path changes |
| 8 | **UPDATE** | `comparison/comparison.controller.ts` | 2 import path changes |
| 9 | **UPDATE** | `prettify/prettify.controller.ts` | 1 import path change |
| 10 | **UPDATE** | `comparison/__tests__/*` | Mock path updates |
| 11 | **UPDATE** | `documents/chat/__tests__/*` | Mock path updates |
| 12 | **UPDATE** | `prettify/__tests__/*` | Mock path updates |

**Total: 6 file moves, 6+ file updates, 0 API URL changes, 0 frontend impact.**

---

## Verification Plan

### Automated Tests
```bash
# 1. TypeScript compilation — catches 100% of broken imports
npx tsc --noEmit

# 2. Full test suite — ensures no logic regression
npm test

# 3. Targeted AI test suites
npm test -- --testPathPattern="features/ai"
npm test -- --testPathPattern="features/comparison"
npm test -- --testPathPattern="features/prettify"
```

### Manual Verification
- Start dev server (`npm run dev`) and confirm all routes respond:
  - `POST /api/comparison/compare` → DeepThinker comparison
  - `POST /api/comparison/:a/:b/chat` → Comparison RAG chat stream
  - `GET /api/comparison/history` → Comparison CRUD
  - `POST /api/prettify/:documentId` → Prettify agent
  - `POST /api/documents/:id/chat` → Document RAG chat stream
  - `GET /api/ai/search?q=test` → Semantic search
  - `POST /api/ai/synthesize` → Bulk synthesis
  - `POST /api/ai/organize-folder` → Folder organizer
