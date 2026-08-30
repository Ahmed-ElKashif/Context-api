# Context-SFS — Master Strategy & Technical Architecture Reference

> **Egyptian AI-Native File System Platform.** ITI ITP R2 2026.  
> *The single source of truth for technical architecture, AI feature pipelines, financial scaling, pricing logic, and product strategy. Rely on this document when writing or refactoring project code.*

---

## Table of Contents

1. [Product Identity & Core Value Prop](#1-product-identity--core-value-prop)
2. [The Problem We Solve](#2-the-problem-we-solve)
3. [Unique Differentiators & Strategic Capability Matrix](#3-unique-differentiators--strategic-capability-matrix)
4. [4-Platform Ecosystem, Tech Stack & Team Scope](#4-4-platform-ecosystem-tech-stack--team-scope)
5. [AI Model Stack, Agnostic Registry & COGS](#5-ai-model-stack-agnostic-registry--cogs)
6. [Neural Cortex & AI Feature Pipeline Architecture](#6-neural-cortex--ai-feature-pipeline-architecture)
7. [Infrastructure Architecture & 4-Stage Financial Scaling Case](#7-infrastructure-architecture--4-stage-financial-scaling-case)
8. [AI Microservice Architecture (Phase 2 Deployment)](#8-ai-microservice-architecture-phase-2-deployment)
9. [Pricing Model v3 & Enforcement Rules](#9-pricing-model-v3--enforcement-rules)
10. [MENA Market Opportunity & Positioning](#10-mena-market-opportunity--positioning)
11. [Billing Architecture & Add-On Engine](#11-billing-architecture--add-on-engine)
12. [Traction & Roadmap (Phases 1 to 3)](#12-traction--roadmap-phases-1-to-3)
13. [Business Model Canvas (BMC Master Reference)](#13-business-model-canvas-bmc-master-reference)
14. [Key Strategic Decisions & Architectural Rationale](#14-key-strategic-decisions--architectural-rationale)
15. [Codebase File Locations & Symbol Registry](#15-codebase-file-locations--symbol-registry)

---

## 1. Product Identity & Core Value Prop

Context is a **dual-value-prop SaaS** — unifying full-featured cloud storage with deep AI document intelligence:

> **Official Subtitle:** *"The only platform that unites Google Drive + ChatGPT + NotebookLM — on Web, Mobile & Desktop."*  
> **Core Vision:** *"Your documents shouldn't just be stored — they should think."*

| Layer | Functional Scope | Product Equivalent |
|---|---|---|
| **Cloud Storage** | Folder creation, copy, move, delete, rename, single/bulk download, ZIP export streaming | Google Drive / OneDrive |
| **AI Intelligence** | 1-on-1 doc chat, deep comparison, multi-doc synthesis, OCR, semantic search, folder organizer, Prettify agent | NotebookLM / Notion AI |

### Price Anchoring Framework

Users currently pay ~$40+/month across fragmented tools:
- Google Drive 100GB: ~$2.00 / mo
- ChatGPT Plus: $20.00 / mo
- NotebookLM Pro: $18.00 / mo
- **Total Fragmented Cost:** ~$40.00/mo (~2,040 EGP/mo @ 51 EGP/USD)

**Context Pitch:** Context collapses all three subscriptions into 1 unified platform for **799 EGP (~$15.70/mo)** on the Startup plan — delivering **60% monthly savings**.

### Dual Revenue Levers
- **Storage-first users:** Pay for storage infrastructure and file management UX even when not heavily invoking AI.
- **AI-first users:** Pay for document intelligence and automated formatting even with lightweight storage needs.
- **Compounding Effect:** Both levers reinforce each other, driving higher LTV and lower churn than single-purpose point solutions.

---

## 2. The Problem We Solve

### User Persona 1: Students & Researchers (Exam & Finals Season)
- **Scenario:** 12 research PDFs scattered across Google Drive, Downloads, and WhatsApp during exam week.
- **Current Friction:** Uploads one PDF into ChatGPT, gets an answer, then repeats manually for every single file.
- **Pain Points:**
  - Juggling 5 apps (Drive, WhatsApp, Downloads, ChatGPT, file viewer) for what should be 1 task.
  - Downloads folder contains 400+ unorganized files with zero automated folder structure.
  - Pays $20/month for ChatGPT Plus yet cannot perform semantic search across the entire semester library simultaneously.
- **McKinsey (2026 Research Insight):** *"The Invisible Crisis"* — Students and researchers lose **20-25% of their productive time** navigating fragmented, unindexed files.

### User Persona 2: Analysts & Knowledge Workers (Deadline Day)
- **Scenario:** Comparing 3 client financial/legal reports — one in Drive, one emailed, one on a USB drive.
- **Current Friction:** Opens each report separately, pastes excerpts into ChatGPT, manually spots discrepancies — spending 2+ hours on manual verification.
- **Pain Points:**
  - Constant context-switching across 4 tools with no single source of truth.
  - ChatGPT reads one file in isolation while the required cross-reference answer is in a separate document.
  - Pays $20/mo for ChatGPT Plus alongside separate Dropbox/OneDrive fees just to share team files.
- **IDC & Industry Data (2026 Insight):** Out of every 5 employees, **one full person's output is lost** to information search and context retrieval overhead.

---

## 3. Unique Differentiators & Strategic Capability Matrix

These capabilities are **competitor-exclusive** and serve as core market differentiators:

### ★ Prettify Agent (Auto-Formatter)
Upload raw scans, messy PDFs, or misformatted Word documents — Context Prettify automatically restructures them into clean, executive-ready layouts based on metadata, document classification, and readability profiling.
- **NotebookLM:** Chat & text notes only ✗
- **ChatGPT:** Manual prompt formatting ✗
- **Context:** Automated layout & schema restructuring agent ★

### ★ Direct Desktop Local Export
After AI organizes document libraries into smart category folders, users can export the entire structured directory tree directly to any folder on their native Windows computer in one click.
- **NotebookLM:** None ✗
- **Google Drive:** Manual ZIP download ✗
- **Context:** Native 1-click OS directory tree export ★

### ★ Export Local — Mobile Expansion (Phase 2 Roadmap)
Porting Desktop direct local export to Context Mobile — allowing iOS and Android users to export AI-organized folder trees directly to mobile device storage.

### Strategic Capability Matrix vs Competitors

| Capability | Poly AI | Fabric | NotebookLM | **Context-SFS** |
|---|---|---|---|---|
| **Unified AI File System** | Siloed Search | Manual Imports | None | **Native Hybrid Hub** |
| **Bilingual Arabic/English** | English Only | Poor Arabic | Basic Multilingual | **MENA Native Engine** |
| **Direct OS/Mobile Export** | Manual ZIP | None | None | **Direct OS/Mobile Sync** |
| **Global Semantic Search** | Keyword Only | Text-Search Only | Siloed Context | **Live Enterprise Search** |
| **Automated Prettifier Agent** | Raw Imports | Manual Cleaning | Chat Only | **Format Cleaning** |
| **Multi-Doc Deep Synthesis** | None | Standard AI | Payload Limits | **Persona-Driven** |
| **Cost Efficiency** | Enterprise Subs | Plan + Add-ons | Premium Subs | **Groq LPUs (87% Margin)** |

---

## 4. 4-Platform Ecosystem, Tech Stack & Team Scope

> Built and deployed simultaneously by a 4-person engineering team.

### Live Production Deployment
- **Web App Endpoint:** `context-sfs-production.up.railway.app`

### Platform Architectural Breakdown

| Platform | Architectural Role | Tech Stack |
|---|---|---|
| **Context API** | AI Intelligence Layer & Backend Core — LangChain orchestration, rate limits, storage routing | Node.js, Express, TypeScript, MongoDB Atlas, LangChain |
| **Context Web** | Main Dashboard — multi-view state management, drag-and-drop file ingestion | React, Vite, Redux Toolkit, Tailwind CSS |
| **Context Mobile** | Cross-Platform Knowledge — Suggested Focus feed, reduced on-the-go cognitive load | React Native, iOS, Android |
| **Context Desktop** | Native Windows Intelligence — file system walkers, direct local export, OTA updates | Electron, React, Windows APIs, GitHub Releases |

### Engineering Team Scope ("The Contexters")

| Team Member | Official Role | Core Technical Ownership & Responsibilities |
|---|---|---|
| **Ahmed ElKashif** | Backend Architect & AI Lead | Sole backend architect. Built AI integration pipeline from scratch, developed Electron Desktop app, optimized frontend integration & system performance. |
| **Youssef Atef** | Frontend & UI/UX Lead ("Joker") | Owned frontend layout, design aesthetics, user onboarding workflows, and email verification. Crucial mobile contributor and heavy backend contributor. |
| **Ali Mohamed** | Mobile Platform Lead | Single-handedly drove mobile app development for iOS and Android in React Native. Heavy frontend contributor. |
| **Mario Emad** | Full-Stack & Business Strategist | Built admin dashboard, settings, and pricing modules. Contributed heavily across backend, frontend, and financial modeling. |
| **Eng. Mohamed Negm** | Project Supervisor | Technical oversight and academic supervision. |

---

## 5. AI Model Stack, Agnostic Registry & COGS

All AI models are initialized from environment variables via an agnostic model registry (`models.registry.ts` and `providers.config.ts`) — allowing zero-code provider swapping.

### 6-Model Provider Registry

| Model Symbol | Provider | Operational Role | Cost Tier |
|---|---|---|---|
| `gpt-4o` | OpenAI | PRIMARY — Multi-Doc Synthesizer, DeepThinker comparison | Expensive |
| `gpt-4o-mini` | OpenAI | DEFAULT — Orchestrator, Chat, CogLoad, Folder Organizer (`temp=0.1`), Prettify, Guard | Cheap |
| `text-embedding-3-small` | OpenAI | Embeddings generator (runs on every document upload for RAG indexing) | Very cheap |
| `llama-3.3-70b-versatile` | Groq | DeepThinker secondary fallback model | Free / Cheap Groq |
| `llama-3.1-8b-instant` | Groq | Sandbox (Free) user chat routing, DeepThinker last resort fallback | Free / Cheap Groq |
| `llama-4-scout-17b` | Groq | Visual Cortex — primary image and scanned PDF OCR parsing | Free / Cheap Groq |
| `rerank-v3.5` | Cohere | Semantic search reranking engine | Free tier |

### Unit Economics & COGS Breakdown (Per 100k Tokens)

| Model | Input Rate / 1M | Output Rate / 1M | Blended Cost / 100k | Cost in EGP (@ 51/USD) |
|---|---|---|---|---|
| **GPT-4o** | $2.50 | $10.00 | $0.78 | ~40.00 EGP |
| **GPT-4o-mini** | $0.15 | $0.60 | $0.042 | ~2.15 EGP |
| **Embedding (3-small)** | $0.02 | N/A | $0.002 | ~0.10 EGP |
| **Groq LPUs / Cohere** | Subscribed / Free | Subscribed / Free | $0 (per token) | $0 (per token) |

**Weighted Blended AI COGS:** ~8–12 EGP per 100k tokens (GPT-4o reserved for Synthesis & DeepThinker; chat defaults to mini or Groq).

### ★ Groq Cheap Model Router Strategy (Phase 2 Production)
- **Sandbox (Free) Users:** Routed exclusively to Groq LPU models (`llama-3.1-8b-instant` and `llama-3.3-70b-versatile`) under a flat monthly Groq subscription (~$17/mo = ~870 EGP).
- **Paid Users (Startup / Growth / Embed):** Use the full OpenAI stack (`gpt-4o-mini` for fast chat, `gpt-4o` for heavy synthesis and deep comparison).
- **Economic Impact:** Sandbox user AI processing cost becomes fixed regardless of free user volume, eliminating unpredictable API cost spikes and securing an **87% gross margin**.

---

## 6. Neural Cortex & AI Feature Pipeline Architecture

```
                                  ┌─────────────────────────────────────────┐
                                  │           Document Ingestion            │
                                  └────────────────────┬────────────────────┘
                                                       │
                                                       ▼
                                  ┌─────────────────────────────────────────┐
                                  │            AI Analysis Core             │
                                  │      (aiStatus === 'Analyzed')          │
                                  ├────────────────────┬────────────────────┤
                                  │ 01 Metadata        │ Domain tags &      │
                                  │    Orchestration   │ persona summary    │
                                  ├────────────────────┼────────────────────┤
                                  │ 02 Semantic        │ Text chunking &    │
                                  │    Indexing        │ vector embedding   │
                                  ├────────────────────┼────────────────────┤
                                  │ 03 Readability     │ Cognitive score    │
                                  │    Profiling       │ (1-10 & load level)│
                                  └────────────────────┬────────────────────┘
                                                       │
         ┌───────────────┬───────────────┬─────────────┼─────────────┬───────────────┬───────────────┐
         ▼               ▼               ▼             ▼             ▼               ▼               ▼
   ┌───────────┐   ┌───────────┐   ┌───────────┐ ┌───────────┐ ┌───────────┐   ┌───────────┐   ┌───────────┐
   │ Prettify  │   │   Bulk    │   │   Deep    │ │ Semantic  │ │  Chat &   │   │ Organize  │   │ Suggested │
   │   Agent   │   │ Synthesis │   │Compare    │ │  Search   │ │  Context  │   │ & Export  │   │   Focus   │
   └───────────┘   └───────────┘   └───────────┘ └───────────┘ └───────────┘   └───────────┘   └───────────┘
```

### Centralized AI Analysis Core (Prerequisite Layer)
Before any downstream feature pipeline executes, documents must pass through the Neural Cortex and achieve state `aiStatus === 'Analyzed'`:
1. **01 Metadata Orchestration:** Extracts domain tags, generates persona-tailored initial summaries, identifies file mime-types.
2. **02 Secure Semantic Indexing:** Splits text into chunks, generates vector embeddings via `text-embedding-3-small`, persists to Database with strict user-space isolation.
3. **03 Readability Profiling:** Computes cognitive score (1–10) and load level (`Heavy`, `Medium`, `Light`) to dictate UI rendering and formatting layout.

### Technical Scope for 7 Parallel Feature Pipelines

#### 1. Prettify Agent (Auto-Formatter)
- Restructures document text into structured layouts based on classification.
- Dynamic schema selection: Excel/tabular vs Document layouts.
- Cognitive load adaptation: `Heavy` load scores trigger automatic conversion into structured markdown tables and bulleted lists.
- Language safety: Built-in RTL-unicode fallback for Arabic text preservation.

#### 2. Bulk Synthesis Engine
- Consolidates multiple selected documents into a token-efficient executive summary.
- Guard check: Single-document selections bypass full synthesis and return existing core metadata summaries.
- Enforced caps: `PER_SUMMARY_CAP = 1500` characters per doc chunk; `PAYLOAD_CAP = 60000` total prompt payload characters.

#### 3. Deep Comparison Pipeline
- Route: `POST /comparison/compare`.
- Cross-analyzes two documents to output similarity percentage, shared themes, `uniqueToA`, and `uniqueToB` semantic arrays.
- **Interactive Comparison Chat:** Users can launch a continuous chat session directly bound to the comparison analysis context.

#### 4. Global Semantic Search Pipeline
- Invokes `hybridSearch` across all user documents querying up to 15 vector chunks.
- Post-processing: Filters results to retain only the single highest-scoring chunk per document.
- Vector isolation: Enforces strict user tenant space query boundaries.

#### 5. Chat & Context Pipeline
- Handles real-time document chatting with message history caching.
- DB Indexing: Compound index on `{ documentId, user, createdAt }`.
- Enforces strict typing for `assistant` and `user` message roles with cross-document isolation.

#### 6. Organize & Export Engine
- **AI Folder Organizer:** Uses `gpt-4o-mini` at `temperature = 0.1` (capped at 100 docs max), enforcing max 2 folder depth levels and max 8 top-level root folders.
- **ZIP Download Streaming:** Streams files into a ZIP archive with individual ownership checks (capped at `MAX_ZIP_FILES`).
- **Desktop Direct Local Export (Windows Desktop Only):** Exports the generated folder structure directly to local disk path.

#### 7. Suggested Focus Engine (Mobile Priority)
- Mobile-specific feed ranking algorithm based on `cognitiveLoad + recency + isUnread`.
- Surfaces top-2 highest priority documents to reduce on-the-go cognitive overload.

---

## 7. Infrastructure Architecture & 4-Stage Financial Scaling Case

### Financial & Operational Summary across 4 Stages

| Metric / Stage | Stage 1: Current MVP | Stage 2: Post-Investment | Stage 3: Scale (M12) | Stage 4: Dominance (M24+) |
|---|---|---|---|---|
| **Active Users** | 50 users | 50 users (same) | 200 users | 500+ users |
| **Paid / Free Split** | 20 paid / 30 free | 20 paid / 30 free | 50 paid / 150 free | 120 paid / 380 free |
| **Paid Conversion Rate** | 40% (early cohort) | 40% (early cohort) | 25% target | 24% target |
| **Monthly Revenue (MRR)** | **21,763 EGP** | **21,763 EGP** | **55,360 EGP** | **142,205 EGP** |
| **Monthly Infrastructure COGS** | **23,330 EGP** | **5,025 EGP** | **9,952 EGP** | **17,808 EGP** |
| **Monthly Net Profit** | **-1,567 EGP** | **+16,738 EGP** | **+45,408 EGP** | **+124,397 EGP** |
| **Gross Profit Margin** | **-7%** | **+77%** | **+82%** | **+87%** |

> **Annualized Profit at 500+ Users:** ~1.5 Million EGP / year (+124,397 EGP * 12 = 1,492,764 EGP).

---

### Detailed COGS Breakdown per Stage

#### Stage 1: Current MVP (50 Users, Monolithic API on Railway + Cloudinary)
- Cloud Storage: Cloudinary Plus ($99/mo = ~5,100 EGP + bandwidth overages = **12,700 EGP**)
- Main API Hosting: Railway usage-based (**2,040 EGP**)
- Database: Managed MongoDB Atlas cluster (**2,000 EGP**)
- OpenAI API (All 50 users on OpenAI): **6,590 EGP**
- **Total COGS:** **23,330 EGP/mo** | **Net Result:** **-1,567 EGP/mo (-7% margin)**

#### Stage 2: Post-Investment Migration (Same 50 Users, Cloudflare R2 + Dual Render + Groq Router)
- Private Cloud Storage: Cloudflare R2 (250 GB @ $0.015/GB, $0 egress = **191 EGP**)
- App Server Hosting: Render $7/mo Starter Core API (**357 EGP**)
- AI Microservice Hosting: Render $7/mo Starter AI Microservice (**357 EGP**)
- Frontend Hosting: Render Static CDN (**$0 / Free**)
- Database Cluster: Managed DB (**2,000 EGP**)
- OpenAI API (Paid users only): **1,250 EGP**
- Groq Flat Subscription (Sandbox free users): **870 EGP** ($17/mo flat sub)
- **Total COGS:** **5,025 EGP/mo** | **Net Result:** **+16,738 EGP/mo (+77% margin)**
- **Monthly Savings:** **18,305 EGP saved per month (78% COGS reduction with zero new users)**

#### Stage 3: Scale (200 Active Users — 50 Paid: 40 Startup, 10 Growth; 150 Free Sandbox)
- Revenue: 40 Startup (31,960 EGP) + 10 Growth (19,900 EGP) + Overages/Add-ons (3,500 EGP) = **55,360 EGP MRR**
- Scaled COGS (R2 + Dual Render + Managed DB + OpenAI + Groq Sub): **9,952 EGP/mo**
- **Net Result:** **+45,408 EGP/mo net profit (82% margin)**

#### Stage 4: Regional Dominance (500+ Active Users — 120 Paid: 95 Startup, 20 Growth, 5 Embed; 380 Free Sandbox)
- Revenue: 95 Startup (75,905 EGP) + 20 Growth + 5 Embed (59,800 EGP) + Overages/Add-ons (6,500 EGP) = **142,205 EGP MRR**
- Scaled Cluster COGS: **17,808 EGP/mo**
- **Net Result:** **+124,397 EGP/mo net profit (87% margin)**

---

## 8. AI Microservice Architecture (Phase 2 Deployment)

Decoupling heavy AI compute from the monolithic API into a dedicated microservice backend running on an independent Render instance.

```
                                    Render Platform
 ┌───────────────────────────────────────────────────────────────────────────────────┐
 │                                                                                   │
 │   ┌──────────────────────────┐                      ┌──────────────────────────┐  │
 │   │       context-api        │                      │        context-ai        │  │
 │   │    (Core Monolith)       │                      │      (Microservice)      │  │
 │   │     $7/mo Starter        │                      │       $7/mo Starter      │  │
 │   ├──────────────────────────┤                      ├──────────────────────────┤  │
 │   │ /auth                    │                      │ /ai/chat                 │  │
 │   │ /files                   │ ─── Internal HTTP ──►│ /ai/synthesize           │  │
 │   │ /storage                 │     Async Dispatch   │ /ai/compare              │  │
 │   │ /billing                 │                      │ /ai/prettify             │  │
 │   │ /search (lightweight)    │                      │ /ai/rag                  │  │
 │   └────────────┬─────────────┘                      └────────────┬─────────────┘  │
 │                │                                                 │                │
 └────────────────┼─────────────────────────────────────────────────┼────────────────┘
                  │                                                 │
                  ▼                                                 ▼
        ┌──────────────────┐                              ┌──────────────────┐
        │ Cloudflare R2    │                              │ Model Router     │
        │ Object Storage   │                              ├── Free ➔ Groq    │
        └──────────────────┘                              └── Paid ➔ OpenAI  │
                                                          └──────────────────┘
```

### Architectural Benefits
1. **Independent Compute Scaling:** Heavy synthesis jobs do not starve core HTTP file upload/download endpoints.
2. **Fault Isolation:** AI service retries or timeouts do not affect core API availability.
3. **Groq Model Routing Encapsulation:** Free-user Groq routing rules live isolated within `context-ai`.
4. **Future GPU Inference Readiness:** Microservice can attach GPU instances for self-hosted local model inference without touching `context-api`.

---

## 9. Pricing Model v3 & Enforcement Rules

### Plan Specifications & Limits

| Plan Tier | Monthly Price | Annual Rate | Storage Quota | Max File Size | Token Budget | Token Overage Rate | Token Hard Cap | Storage Overage Rate | Max Storage Add-On |
|---|---|---|---|---|---|---|---|---|---|
| **Sandbox** | Free (0 EGP) | Free | 1 GB | 10 MB | 100,000 | Hard stop | 100k | Hard stop | 1 GB max |
| **Startup** | **799 EGP** | **599 EGP** | **5 GB** | **50 MB** | **500,000** | **150 EGP / 100k** | 3 blocks (800k total) | **150 EGP / GB / mo** | +2 GB (7 GB ceiling) |
| **Growth** | **1,990 / 2,499 EGP** | **1,490 EGP** | **10 GB** | **50 MB** | **1,500,000** | **100 EGP / 100k** | 5 blocks (2M total) | **100 EGP / GB / mo** | +3 GB (13 GB ceiling) |
| **Embed** | Custom | Custom | Custom | Custom | Unlimited | Negotiated | N/A | Negotiated | N/A |

### Feature Access Matrix by Plan

| Feature / Pipeline | Sandbox (Free) | Startup (799 EGP) | Growth (1,990 EGP) | Embed (Custom) |
|---|---|---|---|---|
| Global Semantic Search | Yes | Yes | Yes | Yes |
| 1-on-1 Document Chat | Yes | Yes | Yes | Yes |
| Single & Bulk ZIP Download | Yes | Yes | Yes | Yes |
| Full AI Summaries & Tags | Yes | Yes | Yes | Yes |
| **Prettify Agent (Auto-layout)** | **LOCKED 🔒** | **Unlocked ★** | **Unlocked ★** | **Unlocked ★** |
| **Bulk Synthesis Engine** | **LOCKED 🔒** | **Unlocked ★** | **Unlocked ★** | **Unlocked ★** |
| **Deep Comparison + Chat** | **LOCKED 🔒** | **Unlocked ★** | **Unlocked ★** | **Unlocked ★** |
| **AI Folder Organizer** | **LOCKED 🔒** | **Unlocked ★** | **Unlocked ★** | **Unlocked ★** |
| **Desktop Direct Local Export** | **LOCKED 🔒** | **Unlocked ★** | **Unlocked ★** | **Unlocked ★** |
| Model Stack Engine | Groq LPUs | OpenAI Stack | OpenAI Stack | Dedicated |

### Code Interface Specification (`plans.ts`)

```typescript
export interface PlanDetails {
  price: number | "Custom";
  baseDocs: number;
  baseTokens: number;
  storageGB: number;             // Base storage quota in GB
  maxFileSizeMB: number;         // Per-file upload limit
  storageRatePerGB: number;      // EGP per extra GB/month (persistent add-on); 0 = no overage
  hasStorageOverage: boolean;
  maxStorageOverageGB: number;   // Maximum extra GB allowed; 0 = hard cap at base
  docRate: number;
  tokenRatePer100k: number;      // EGP per 100k overage tokens
  hasDocOverage: boolean;
  hasTokenOverage: boolean;
  maxTokenOverageBlocks: number; // Hard cap on overage blocks (e.g. 3 blocks for Startup); 0 = hard stop
}
```

---

## 10. MENA Market Opportunity & Positioning

### MENA Market Metrics (2026)
- **MENA Cloud Storage TAM:** **$6.1 Billion** (growing at 16.4% CAGR).
- **Middle East Intelligent Document Processing (IDP):** **$250.6 Million** (projected >30% CAGR through 2030).
- **MENA Competitive Void:** **0 Direct Competitors** operating a native AI-driven file system.
- **Productivity ROI:** **90% time saved** in document analysis vs. fragmented multi-tool workflows.

### First-Mover Strategic Advantage
- Designed specifically around regional purchasing power parity (799 EGP vs. $40+/mo international stacks).
- Aligned directly with digital transformation initiatives: **Saudi Vision 2030** and **UAE Paperless Initiative**.
- Native **bilingual Arabic/English** semantic indexing and OCR — true localization rather than surface UI translation.

---

## 11. Billing Architecture & Add-On Engine

### Alert & Hard Cap Pipeline
- **75% Usage Reached:** Automated email notification dispatched.
- **90% Usage Reached:** Email notification + persistent in-app warning banner displayed.
- **100% Usage Reached:** Base allocation exhausted; overage block auto-charging initiates (if plan permits overages).
- **Hard Cap Reached:** Further execution blocked; plan upgrade prompt overlay rendered.

### Planned Add-On Catalog

| Add-On Module | Price | Target Tier | Technical Implementation |
|---|---|---|---|
| **Extra Storage Add-On** | 150 EGP / GB / mo | Startup | Persistent monthly add-on (max +2 GB = 7 GB ceiling) |
| **Extra Storage Add-On** | 100 EGP / GB / mo | Growth | Persistent monthly add-on (max +3 GB = 13 GB ceiling) |
| **DeepThinker Session Pack** | 5 EGP / session | Sandbox | One-time unlock for Deep Comparison session |
| **Synthesis Pack** | 10 EGP / 5 synths | Startup | One-time pack for AI Synthesizer calls |
| **Priority Processing Queue** | 150 EGP / mo | Startup | High-priority API job scheduling queue |
| **API Seat Add-On** | 200 EGP / seat / mo | Growth+ | REST API key provisioning per seat |
| **Extra Team Seat** | 99 EGP / seat / mo | Startup+ | Multi-user workspace seat addition |

---

## 12. Traction & Roadmap (Phases 1 to 3)

### Phase 1 — Shipped (January 2026) — 50 Users, 21,763 EGP MRR
- Deployed live on **4 platforms**: Web, REST API, iOS/Android (React Native), Windows Desktop (Electron with OTA updates).
- **Provider-Agnostic AI Pipeline**: 6-model swappable registry (GPT-4o, GPT-4o-mini, Groq 70B/8B, Llama 4 Scout Vision, Cohere Rerank).
- **Full Cloud Storage UX**: Upload, copy, move, delete, rename, create folders, ZIP export streaming.
- Live production cluster running on Railway with MongoDB Atlas.

### Phase 2 — Production (Q3–Q4 2026 Target) — 200 Users, 55,360 EGP MRR
- **Cloudflare R2 Storage Migration:** Private per-user buckets, free egress, $0.015/GB (97% storage COGS reduction).
- **AI Microservice Architecture:** Decoupling RAG, Prettify, Synthesizer, and Deep Comparison onto dedicated `context-ai` Render instance.
- **Groq Cheap Model Router:** Routing Sandbox users to Groq LPUs under ~$17/mo flat sub; reserving OpenAI for paid users.
- **Dual Render Deployment:** `context-api` ($7/mo) + `context-ai` ($7/mo) + static CDN frontend ($0).
- **Export Local — Mobile Expansion:** Porting desktop 1-click local export to Context Mobile.
- **Developer Ecosystem Expansion:** Browser Extension & Cursor/Claude MCP Server integration.

### Phase 3 — Regional Expansion (2027+) — 1000+ Users, 350K+ EGP MRR
- **Public Folder Sharing:** Live AI-powered public folder link sharing.
- **Audio & Video Intelligence:** Automatic transcription and knowledge extraction for podcasts, meetings, and lectures.
- **White-Label Embed REST API:** B2B integration suite for third-party platforms.

---

## 13. Business Model Canvas (BMC Master Reference)

```
┌────────────────────────┬────────────────────────┬────────────────────────┬────────────────────────┬────────────────────────┐
│ KEY PARTNERS           │ KEY ACTIVITIES         │ VALUE PROPOSITIONS     │ CUSTOMER RELATIONSHIPS │ CUSTOMER SEGMENTS      │
│ • OpenAI API           │ • AI Microservice      │ • Unified AI Hub       │ • Freemium Self-Serve  │ 1. Researchers &       │
│ • Groq LPUs ($17/mo)   │ • MENA Indexing        │ • MENA Arabic/English ★│ • Automated Onboard    │    Students (~15h/wk)  │
│ • Managed DB Cluster   │ • 4-Platform Product   │ • Live Semantic Search │ • Persona Intelligence │ 2. Analysts &          │
│ • Cloudflare R2        │ • Prettify & Direct Sync│ • Prettify Agent       │                        │    Knowledge Workers   │
│ • Render Hostings      ├────────────────────────┤ • Direct OS Export     ├────────────────────────┤ 3. Regional Enterprise │
│ • Railway Production   │ KEY RESOURCES          │ • Deep Synthesis       │ CHANNELS               │    (Vision 2030)       │
│ • GitHub OTA Release   │ • AI Model Router      │ • 87% Gross Margin     │ • Web Application      │ 4. B2B Developer       │
│                        │ • 4-Engineer Team      │                        │ • App Stores (iOS/Android) Platforms (Embed API) │
│                        │ • Bilingual NLP DB     │                        │ • Desktop OTA Releases │                        │
│                        │ • Cloud Infrastructure │                        │ • Chrome Ext & MCP     │                        │
├────────────────────────┴────────────────────────┴────────────────────────┴────────────────────────┴────────────────────────┤
│ COST STRUCTURE                                                           │ REVENUE STREAMS                                 │
│ • Groq Flat Sub ($17/mo flat for free users)                             │ 1. Sandbox Tier: Free (1GB / 100k tokens)       │
│ • OpenAI API COGS (Paid users only)                                      │ 2. Startup Plan: 799 EGP/mo (5GB / 500k tokens) │
│ • Dual Render Hostings ($20/mo total)                                    │ 3. Growth Plan: 1,990 EGP/mo (10GB / 1.5M tokens│
│ • Managed DB Cluster ($15/mo)                                            │ 4. Embed Tier: Custom B2B REST API licensing    │
│ • Cloudflare R2 Storage ($0.015/GB, $0 egress)                           │ 5. Overages & Add-Ons (150 EGP/GB & 150 EGP/100k)│
└──────────────────────────────────────────────────────────────────────────┴─────────────────────────────────────────────────┘
```

---

## 14. Key Strategic Decisions & Architectural Rationale

1. **Why 50 MB Max File Size Limit (instead of 200 MB)?**  
   Current document scope focuses on text, PDFs, Word, Excel, and image scans. 50 MB comfortably covers 99.9% of non-video document formats while preventing buffer memory exhaustion.

2. **Why 1.5M Tokens for Growth Plan (instead of 2.5M)?**  
   At raw GPT-4o rates, 2.5M tokens/mo represents ~$18.75 (~950 EGP) in AI cost alone — consuming over 50% of the plan price. 1.5M tokens preserves healthy margin while providing generous headroom.

3. **Why 150 EGP / 100k Token Overage Rate on Startup?**  
   At 150 EGP per 100k overage tokens, purchasing 8 overage blocks (800k extra tokens) costs 1,200 EGP extra — making the upgrade to Growth (1,990 EGP) economically obvious while securing **~93% gross margin** on overage usage.

4. **Why 150 EGP / GB Storage Overage (as a Persistent Monthly Add-On)?**  
   Storage overages function as recurring monthly block storage allocations. At Cloudflare R2 cost (~0.77 EGP/GB), a 150 EGP/GB charge yields **~99.5% gross margin**.

5. **Why Hard Caps Instead of Silent Auto-Billing?**  
   Industry standard (Google One, iCloud, Dropbox) uses explicit hard limits + upgrade callouts rather than unexpected credit card billing, aligning with Egyptian consumer trust expectations.

6. **Why Cloudflare R2 Over AWS S3?**  
   R2 charges **$0 egress fees** (S3 charges ~$0.09/GB egress). For a file platform with frequent bulk ZIP downloads, zero egress saves thousands of USD annually alongside $0.015/GB storage pricing.

7. **Why Render Over Railway for Phase 2 Production?**  
   Railway relies on usage billing with unpredictable spikes. Render Starter ($7/mo) provides always-on instances with zero cold starts, while Render Static CDN serves the frontend at $0.

8. **Why a Groq Flat Subscription for Free Users?**  
   Groq token pricing can fluctuate under heavy free user volume. A flat monthly sub (~$17/mo) caps all Sandbox AI costs regardless of user growth, making freemium scalable with an **87% gross margin**.

9. **Why a Dedicated AI Microservice in Phase 2?**  
   Decoupling long-running GPT-4o synthesis requests prevents blocking the primary Node.js HTTP event loop handling file management, ensuring zero latency degradation for core file operations.

---

## 15. Codebase File Locations & Symbol Registry

| File Location | Purpose & Symbol Scope |
|---|---|
| `plans.ts` (mvp-front) | Single source of truth for pricing plans, overage rates, and hard caps |
| `plans.ts` (desktop) | Desktop Electron synced copy of billing interfaces |
| `models.registry.ts` | Agnostic AI model initialization & provider fallback routing logic |
| `providers.config.ts` | Environment variable map for OpenAI, Groq, and Cohere keys |
| `DocumentationFeature.tsx` | Web dashboard in-app marketing and documentation view |
| `tiec-presentation/` | Folder containing all 11 HTML pitch presentation slides (01–11) |
| `01-problem.html` | Problem statement slide & dual persona research data |
| `03-solution.html` | Solution overview, replacement cards & competitor-exclusive differentiators |
| `04-platform.html` | 4-platform ecosystem & tech stack breakdown |
| `05-workflow.html` | Neural Cortex AI Analysis Core & 7 parallel feature pipelines |
| `06-market.html` | MENA $6.1B market opportunity & 7-capability strategic matrix |
| `07-revenue.html` | 4-stage financial scaling case, COGS breakdown & margin flip model |
| `08-pricing.html` | Flexible pricing tier cards & price anchoring framework |
| `09-traction.html` | Product roadmap (Phases 1 to 3 shipped/planned milestones) |
| `10-team.html` | "The Contexters" team roles, bios, project supervisor & live demo endpoint |
| `11-bmc.html` | 9-box Business Model Canvas master reference slide |
