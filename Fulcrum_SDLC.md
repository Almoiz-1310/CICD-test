# 📘 Fulcrum SDLC — Explained in Simple Language

> **What is this document?**
> Fulcrum's SDLC (Software Development Life Cycle) is their **engineering rulebook** — a shared agreement on *how* their engineering teams build software. It combines best practices with enforceable standards.

---

## 🏠 Table of Contents

1. [Purpose](#1-purpose)
2. [Standards Improvement Process (SIP)](#2-standards-improvement-process-sip)
3. [Policies and Procedures — Principles](#3-policies-and-procedures--principles)
4. [AI-Native Delivery Model](#4-ai-native-delivery-model)
5. [Autonomy Levels](#5-autonomy-levels)
6. [Required Evidence for AI-Authored Changes](#6-required-evidence-for-ai-authored-changes)
7. [Human Accountability & Quality Expectations](#7-human-accountability--quality-expectations)
8. [Rollout Approach](#8-rollout-approach)
9. [AI Data Transfer Policy](#9-ai-data-transfer-policy)
10. [Approved Technology](#10-approved-technology)
11. [Branch Policy](#11-branch-policy)
12. [Experiment Policy](#12-experiment-policy)
13. [Security Practices](#13-security-practices)
14. [Security Standards & Static Analysis](#14-security-standards--static-analysis)
15. [Unit Testing](#15-unit-testing)
16. [Operations Overview](#16-operations-overview)
17. [Alerting Overview](#17-alerting-overview)
18. [Disaster Recovery Rehearsal](#18-disaster-recovery-rehearsal)
19. [Incident Management](#19-incident-management)
20. [Incident Severity Levels](#20-incident-severity-levels)
21. [Ceremonies](#21-ceremonies)
22. [Releases & Product Workflows](#22-releases--product-workflows)
23. [Team Roles](#23-team-roles)
24. [Team Agreements & Ownership](#24-team-agreements--ownership)
25. [Delivery Workflows & Kanban](#25-delivery-workflows--kanban)
26. [Epic Lifecycle & Issue Types](#26-epic-lifecycle--issue-types)
27. [The Fulcrum Way — Glossary & Lifecycle](#27-the-fulcrum-way--glossary--lifecycle)

---

## 1. Purpose

### 🎯 What is this document for?

This SDLC document is Fulcrum's **primary engineering working agreement**. Think of it as the company's "how we work" manual for engineers.

It does two things:
- ✅ Provides **best practices** (guidance you should follow)
- ✅ Sets **enforceable standards** (rules you must follow)

### 🤝 Why does it exist?

> *"Provide shared process understanding within teams and enough consistency across teams that ownership transitions and collaboration are low-friction."*

In plain English: It makes sure all teams work in a similar enough way that:
- Engineers can **move between teams** without starting from scratch
- Teams can **collaborate** without confusion
- **Handoffs** (passing work from one team to another) are smooth

---

### 🤖 Direction: AI-Native Delivery

Fulcrum is making a **big shift** in how software gets built:

**Old way:** Humans write the code themselves.

**New way (AI-Native):** A specification-first model where:

| Who | Does What |
|-----|-----------|
| 👨‍💻 Humans | Define *what* to build — intent, constraints, and acceptance criteria |
| 🤖 AI Systems | *Generate* the implementation (code) and tests |
| 👨‍💻 Humans | *Evaluate* the outcomes, risk, and customer impact |

> In short: **Humans decide what and judge results. AI does the building.**

---

### 🧩 Team Flexibility

Teams are **not locked in** to doing everything exactly one way. They **must** remain free to innovate.

**BUT** — if a team wants to do something differently from the SDLC standard:
1. They must **document** it in their Team Agreement
2. It must be **approved** through the Standards Improvement Process
3. The deviation must **raise** quality and safety — not lower it

> 💡 *Think of it like a company dress code — you can express individuality, but only within approved limits.*

---

## 2. Standards Improvement Process (SIP)

### 🔄 What is SIP?

SIP is the **process for proposing and approving changes** to the SDLC standards. Anyone can suggest a change — but it must go through a structured review.

### 📝 Step-by-Step Process

```
Step 1: Write a Proposal
        ↓
Step 2: Create a new branch in the SDLC GitHub repo
        Branch name pattern: sip/title-of-your-request
        ↓
Step 3: Make your changes, commit, and open a Pull Request (PR) to main
        ↓
Step 4: Team Discussion
        (Use PR comments to ask questions, suggest edits)
        ↓
Step 5: Voting — Two conditions must BOTH be true:
        ✅ 4 peer approvals (at least 1 from a different team)
        ✅ Engineering management approval
        ↓
Step 6: Proposal Passes → Merged immediately → Goes into effect NOW
        ↓
Step 7: Change announced via SDLC Slack channel
```

### 🗳️ Voting Rules in Detail

| Condition | Requirement |
|-----------|-------------|
| Peer Approvals | Minimum **4 people** must approve |
| Cross-team | At least **1 approver must be from a different team** |
| Management | **Engineering management** must also approve |
| Both conditions met? | ✅ Proposal is **passed and merged** |

> 💡 *This prevents one team from changing rules that affect everyone without broader buy-in.*

### ⚡ Once Approved

The change **goes into effect immediately** when the PR is merged. There's no waiting period.

Changes are communicated via a **dedicated Slack channel** that posts updates at merge time.

---

## 3. Policies and Procedures — Principles

These are the **10 core engineering principles** that guide how Fulcrum builds software.

---

### 📐 Principle 1: Specification First

> *"The specification is the source of truth for behavior, constraints, and acceptance criteria."*

**Simple meaning:** Before writing a single line of code, you must have a clear, written spec (document) that defines exactly what the system should do, what its limits are, and how you know it worked correctly.

> 💡 *Like a blueprint before building a house — you plan first, build second.*

---

### 🧠 Principle 2: Human Judgment Over Manual Coding

> *"Humans are responsible for intent quality, risk analysis, and outcome evaluation."*

**Simple meaning:** Even though AI writes the code, humans are still responsible for:
- Deciding **what** to build
- Identifying **risks**
- Judging whether the **outcome is acceptable**

> 💡 *AI is the contractor. Humans are the architect and the inspector.*

---

### 🔒 Principle 3: Bounded Autonomy

> *"Automation should be pushed as far as possible within explicit safety and compliance boundaries."*

**Simple meaning:** Let AI do as much as possible — but only within clearly defined safety guardrails. You maximize automation without losing control.

> 💡 *Like a self-driving car — it can drive itself, but only on approved roads with safety systems active.*

---

### ⬅️ Principle 4: Shift Quality Left

> *"Quality gates should validate the specification and generated outcomes as early as possible."*

**Simple meaning:** Catch problems **early in the process** (during spec/planning), not at the end (during release). The earlier you find an issue, the cheaper it is to fix.

> 💡 *"Left" refers to the left side of a timeline — earlier stages.*

---

### 💥 Principle 5: Let it Fail

> *"Design for graceful degradation over brittle failure."*

**Simple meaning:** When something goes wrong, the system should **fail gracefully** — meaning it degrades slowly and safely, rather than crashing completely and suddenly.

> 💡 *Like a car running out of fuel — it slows down and stops safely, rather than exploding.*

---

### 🔧 Principle 6: Self Healing

**Simple meaning:** Systems should be able to **detect and recover from problems on their own**, without needing a human to manually restart or fix things.

> 💡 *Like a router that automatically reboots itself when it loses connection.*

---

### 👁️ Principle 7: Observable

> *"Every autonomous run should emit evidence and telemetry suitable for incident response and audit."*

**Simple meaning:** Every time AI takes an automated action, it must **leave a trail** — logs, metrics, and evidence — so that if something goes wrong, humans can investigate what happened.

> 💡 *Like a flight recorder (black box) on a plane — everything is recorded for review.*

---

### 📊 Principle 8: Measured

> *"Measure outcome quality, cycle time, defect escape, and policy adherence."*

**Simple meaning:** Track important metrics:
- **Quality** — Is the output good?
- **Cycle Time** — How long does work take?
- **Defect Escape** — How many bugs made it to production?
- **Policy Adherence** — Are teams following the rules?

> 💡 *What gets measured gets managed.*

---

### 🛠️ Principle 9: Self Service

> *"Enable teams to execute specification-first workflows without centralized gatekeeping bottlenecks."*

**Simple meaning:** Teams should be able to do their work **independently** without needing to wait for a central team or approval board to unblock them for routine tasks.

> 💡 *Like a self-checkout at a supermarket — you don't need a cashier for every transaction.*

---

### 💰 Principle 10: Shelf Cost

> *"Prefer systems with lower operational and maintenance overhead."*

**Simple meaning:** When choosing tools or systems, prefer ones that are **cheap and easy to maintain** over time — even if they seem slightly less powerful upfront.

> 💡 *"Shelf cost" = the ongoing cost of just keeping something running.*

---

### 💪 Principle 11: Empowerment

> *"Empower teams to improve standards through SIP while preserving baseline controls."*

**Simple meaning:** Teams are encouraged to **improve the rules** through the SIP process — but the core baseline controls must always remain in place.

---

## 4. AI-Native Delivery Model

### 🎯 Goal

> *"Define Fulcrum's target operating model where delivery is specification-first and implementation is increasingly autonomous."*

**Simple meaning:** Fulcrum wants AI to handle more and more of the actual coding work — but humans must always remain accountable for intent, risk, and outcomes.

---

### ⚙️ Operating Model

Fulcrum's default workflow is:

```
1. 👨‍💻 Humans write precise, testable specifications
        ↓
2. 🤖 AI agents generate implementation (code) and tests
        ↓
3. 👨‍💻 Humans evaluate outcomes, risk, and product behavior before release
```

> **Key insight:** Code is just an *execution artifact*. The **specification** is the real engineering product.

---

### 🛠️ Preferred Framework: OpenSpec

Fulcrum's preferred tool for writing specifications is **OpenSpec** because it:
- Keeps requirements as **living documentation** (always up to date)
- Enables AI agents to build and test against **explicit intent**

Teams can use alternative tools — but only if documented in a Team Agreement and approved via SIP.

---

## 5. Autonomy Levels

These are the **4 stages of how much AI can do independently**. Think of it as gears in a car — the higher the level, the more AI drives.

---

### 🟢 Level 0 — Assist (Current baseline for many teams)

> *"AI suggests edits; humans implement."*

- AI acts as a **smart assistant** — like a code autocomplete or suggestion tool
- Humans read the suggestion and **manually apply it** themselves
- Full human control at all times

> 💡 *Like spell-check — it highlights, you fix.*

---

### 🔵 Level 1 — Generate

> *"AI generates code and tests; humans curate and submit PRs."*

- AI writes the full code and tests
- A human **reviews the output**, makes edits if needed, and **submits the Pull Request**
- Human still has full review and submission authority

> 💡 *Like a ghostwriter — AI drafts, human publishes.*

---

### 🟡 Level 2 — Execute

> *"AI generates code, tests, and PRs with full evidence; humans approve merge."*

- AI writes code, tests, **and** automatically creates the Pull Request
- A human just needs to **approve the merge**
- AI does almost everything; human is the final checkpoint

> 💡 *Like a smart assistant who prepares everything and just needs your signature.*

---

### 🔴 Level 3 — Bounded Deploy *(Target State)*

> *"AI may deploy only when all required controls pass and deployment is within approved safety boundaries."*

- AI can **deploy to production autonomously** — no human needed for each deploy
- But ONLY when ALL of these conditions are met:

| Safety Boundary | Requirement |
|-----------------|-------------|
| 🔐 Branch Protection | Protected branch and PR policies still in force |
| ✅ Quality Checks | Automated quality/security checks must pass |
| 🚦 Release Guardrails | Feature flags, canary rollout, or rollback path must exist |
| 👤 Human On-Call | Human on-call ownership and escalation path must be explicit |
| 📦 Deploy Scope | Limited to pre-approved services and workload classes |

> 💡 *Like a fully autonomous airplane on autopilot — it can fly itself, but only within programmed flight paths with safety systems active and a pilot ready to take over.*

---

## 6. Required Evidence for AI-Authored Changes

Every time AI makes a change (at any autonomy level), it must include a complete evidence package.

### 📋 Required Evidence Checklist

| # | Evidence Item | Why it matters |
|---|---------------|----------------|
| 1 | **Source Specification Reference** (issue/spec ID) | Proves the change was requested and intentional |
| 2 | **Model and Toolchain Identity/Version** | Records exactly which AI made the change |
| 3 | **Prompt/Run Context Summary** | Enough detail so someone could reproduce the result |
| 4 | **Test Evidence** (unit, integration, e2e as applicable) | Proves the code was tested and works |
| 5 | **Security and Dependency Scan Outcomes** | Proves no vulnerabilities were introduced |
| 6 | **Acceptance Criteria Traceability** | Maps each requirement to its verification proof |

> 💡 *Think of this as the AI's "receipt" for every change — a complete paper trail so humans can always verify what was done and why.*

---

---

## 7. Human Accountability & Quality Expectations

### 👤 Human Accountability

Even though AI writes code, **humans are always accountable**. You cannot delegate accountability to a machine.

Humans are specifically accountable for:

| Area | What it means |
|------|---------------|
| **Specification quality & completeness** | The requirements you write must be clear, correct, and complete |
| **Business logic correctness** | You verify the logic is right and edge cases are handled |
| **Security, privacy & compliance risk** | You accept or reject the risk — AI doesn't decide this |
| **Release decision quality** | You decide whether to ship — not the AI |

> 💡 *"Code authorship may be automated. Accountability is not."* — This is the most important line in this section.

---

### 📏 Quality Expectations in an AI-Native SDLC

In the old world, quality review meant reading code **line by line**. In an AI-native world, quality review shifts to checking **outcomes** and **intent**, not just syntax.

The new quality focus areas are:

| Quality Area | Simple Meaning |
|-------------|---------------|
| **Intent alignment** | Does the code actually do what was asked? |
| **Fault tolerance under load** | Does it hold up when things get busy or dependencies fail? |
| **Security posture & misuse resistance** | Can it be hacked or abused? |
| **UX behavior on edge cases** | Does the user experience break in unusual situations? |
| **Validity of business assumptions** | Are the underlying business rules actually correct? |

> 💡 *Think of it as shifting from "is this code correct?" to "does this system do the right thing safely?"*

---

## 8. Rollout Approach

Fulcrum is **not switching everything to AI overnight**. They're rolling it out in 3 deliberate phases:

```
Phase 1: Foundation
         ↓ Set the principles, taxonomy, and evidence standards
         ↓ Everyone understands the rules before AI starts running

Phase 2: Workflow Updates
         ↓ Update roles and workflows so specification-first becomes the default
         ↓ Teams start operating in the new model

Phase 3: Bounded Autonomous Deployment
         ↓ AI can deploy autonomously within compliance-ready audit trails
         ↓ Full AI-native delivery with all safety controls in place
```

> 💡 *This phased approach means Fulcrum won't break things by moving too fast — they build trust and capability gradually.*

---

## 9. AI Data Transfer Policy

### 🎯 Goal

> *"To manage risks and promote responsible development and use of AI within our organization."*

In simple words: Make sure AI is used **safely, responsibly, and legally** — and that data isn't mishandled when passed to AI systems.

---

### 🔑 Core Principles

| Principle | Simple Meaning |
|-----------|---------------|
| **Governance** | There must be a clear oversight structure for all AI use — someone is always in charge |
| **Pre-Deployment Testing** | Test AI systems for bias, fairness, correctness, and security vulnerabilities *before* using them |
| **Content Provenance** | Track and record where AI outputs came from and how they were created |
| **Incident Disclosure** | Have a plan to identify, report, and fix AI-caused incidents |

---

### ⚙️ Implementation Rules

**Data Usage:**
- Always **anonymize PII** (Personally Identifiable Information — names, emails, etc.) before sending data to cloud AI platforms

**Data Processing:**
- Keep a detailed **registry** of all data processing activities, recording:
  - Purpose of the processing
  - Types of data being processed
  - Duration of processing
- Use only **company-approved AI frameworks** (starting with zero approved platforms, building the list carefully)

**Data Pre-processing (before using AI):**
- Clean data — remove irrelevant or corrupt data
- Normalize data — make it consistent across datasets
- Select features — minimize unnecessary data exposure
- Augment data — only in ways that don't compromise privacy

**Data Transfer (when using external AI like Gemini):**
- Use an **intermediate schema** to anonymize Fulcrum's internal data structure before sending it out
- Customers must give **explicit OPT-IN consent** for any AI inference or training involving their data
- Any external AI service used must be on the **third-party data processor list** with customer notification

---

### 🎓 Employee Training

All employees must complete **mandatory quarterly training** covering:
- AI policies and procedures
- Tools and technologies
- Relevant regulations

> 💡 *Every 3 months, everyone gets updated on AI rules — so no one can say "I didn't know."*

---

### ⚖️ Additional Considerations

| Topic | Simple Meaning |
|-------|---------------|
| **Legal and Ethical Protections** | AI use must comply with relevant laws and ethical guidelines |
| **Transparency and Explainability** | AI systems should be understandable — outputs should be explainable |
| **Human Oversight** | Humans must remain in control throughout the entire AI lifecycle |

---

## 10. Approved Technology

### 🎯 Why This Exists

To allow teams to be flexible and creative, while keeping enough consistency that engineers can work across teams without needing to learn entirely new stacks.

Technology is categorized into three groups:

---

### ✅ Approved — Use freely, no questions asked

**Programming Languages:**
- Kotlin
- JavaScript (NodeJS — server side)
- JavaScript (Browser — client side)
- JavaScript (Embedded mobile runtime — client side)
- Ruby / Rails
- Swift
- TypeScript
- Golang

**Platforms:**
- Istio
- Kubernetes
- Knative
- Tekton

---

### ⚠️ Caution — Provisionally Approved Languages

These languages are in a **trial period** — being evaluated for full approval. To use them, teams must meet certain conditions:

- Onboarding criteria must be defined (what does a new engineer need to know?)
- At least one retrospective has taken place
- At least one entire kanban team has gone through onboarding
- A reference application structure must be available

> 💡 *Think of these as "on probation" — they might get fully approved or fully rejected after evaluation.*

---

### 🚫 Prohibited — Cannot be used, must be migrated away from

If any existing code uses these, it must be **actively migrated out**:

- Algol
- Ada
- C/C++
- CoffeeScript
- Elixir
- Erlang
- Haskell
- Objective-C
- PHP
- Smalltalk

> 💡 *These are banned either because they're outdated, have poor AI tooling support, or don't fit Fulcrum's tech direction.*

---

## 11. Branch Policy

### 🌿 What is a Branch Policy?

In software development, a **branch** is a separate copy of the codebase where you work on changes without affecting the main production code. This policy sets rules for how branches should be named and managed.

---

### 📛 Branch Naming Rules

**The `main` branch:**
- Always contains **production-ready code**
- Everything here can be released at any time

**Branch name format:**
```
{issue-type}/{Jira-issue-key}-{short-description}

Example: issue/FLCRM-1234-fix-algorithm
```

**Issue types allowed:**
- `story` — a new feature or user story
- `bug` — a bug fix
- `task` — a technical task
- `spike` — research or investigation

**Important rules:**
- Pull requests go from your branch **to the default branch**
- **Long-lived branches are NOT permitted** — branches should be short and focused
- Trunk-based development is encouraged (small, frequent merges)

> 💡 *Think of `main` like the trunk of a tree — all branches branch off it and merge back quickly.*

---

### 🏷️ Tags

Code pushes are **recorded as tags** in the git repository at the point in the tree where the release was made.

> 💡 *Tags are like bookmarks in history — "this exact point was version 2.20.0"*

---

### 📱 Mobile Apps — Special Branch Rules

Mobile apps follow the same general policy but with extra rules for **explicit versioning**:

| Branch | Purpose |
|--------|---------|
| `main` | Represents the released version of the app |
| `development` | Latest changes staged for the next release — always releasable |

**Supporting Branches:**
- Feature branches, bug fixes, etc. branch off from `development`
- They merge back into `development`

**Releasing:**
1. Create a release branch off `development`
2. Add version & changelog metadata
3. Merge back into `main`
4. Tag with semantic version number

**Tag example:**
```bash
git tag -a "v2.20.0" v2.20.0
git push origin v2.20.0
```

---

## 12. Experiment Policy

### 🧪 What is an Experiment?

An experiment is a **temporary implementation** designed to test a hypothesis, gather data, or validate an idea — *before* committing to building it fully.

> 💡 *Like a science experiment — you test first, then decide if it's worth investing in.*

---

### 🔑 Key Principles for Experiments

| Principle | Simple Meaning |
|-----------|---------------|
| **Risk Mitigation** | Every experiment must have a rollback plan — feature flags, separate environments, etc. It must be safe to undo |
| **Quality Expectations** | Even experimental/POC code must meet production quality standards — no cutting corners on security or testing |
| **Team Ownership** | The team most likely to own the feature long-term should review and accept the experiment |
| **Visibility** | Tickets must be visible to the future owning team from the start — no surprises |
| **Cross-Team Involvement** | Product and design teams must be involved to ensure the experiment aligns with user needs |
| **Iterative Refinement** | Break the experiment into tickets and refine collaboratively with the owning team |
| **Flexible Flow** | The refinement process may differ from normal workflows — that's okay for experiments |
| **Decision Autonomy** | Teams can decide whether to build on the experiment or start fresh — share the decision with Architecture guild |
| **Temporary Conflicts** | Experiments may cause temporary conflicts with existing features — this is expected and not a permanent override |
| **Normal Dev Standards** | Experiments must still follow security, scalability, and monitoring standards unless explicitly justified |
| **Database Changes** | Any DB changes (tables, columns, etc.) must be reviewed and approved by the monkeys team |
| **Handoff Process** | When complete, the experiment team must hand off comprehensive documentation covering infrastructure, security, scalability, and monitoring |

---

### 📋 Before Starting — You Must Document:

| Question | You Must Answer |
|----------|----------------|
| **Purpose** | Why are we doing this? What problem are we solving? |
| **Hypothesis** | What specific assumption are we testing? |
| **Learning Objectives** | What do we hope to learn? What metrics indicate success or failure? |
| **Success Criteria** | How will we measure results? What thresholds define success? |
| **Production Deployment Rationale** | If we want to deploy to production — why? What are the benefits, risks, and rollout conditions? |

---

### 🔄 Experiment Process — 8 Steps

```
1. Initiation   → Identify need, define hypothesis, involve product & design
        ↓
2. Planning     → Break into tickets, make visible to future owning team
        ↓
3. Development  → Build with risk mitigation strategies (feature flags, etc.)
        ↓
4. Review       → Present to owning team and relevant teams for feedback
        ↓
5. Deployment   → Deploy to production using chosen risk mitigation strategy
        ↓
6. Evaluation   → Monitor and evaluate performance and impact
        ↓
7. Handoff      → Experiment team hands off to owning team with full docs
        ↓
8. Decision     → Owning team decides: enhance the experiment OR start fresh
```

---

### 👥 Responsibilities

| Team | Role |
|------|------|
| **Experiment Team** | Initial development, documentation, and handoff |
| **Owning Team** | Input during refinement, reviews experiment, makes final decisions |
| **Product Team** | Defines alignment with product goals, evaluates results |
| **Design Team** | Design input, reviews UI/UX, ensures design standard consistency |

---

## 13. Security Practices

### 🛡️ Overview

Security at Fulcrum covers 9 areas:
1. Application Threat Modeling
2. Analysis
3. Managing Dependencies
4. Security Assessments
5. API/Webhook Security
6. Secrets
7. Penetration Testing
8. Tools
9. Events & Training

---

### 🗺️ Application Threat Modeling

Threat modeling means **thinking like an attacker** — identifying all the ways a system could be compromised before building it.

Fulcrum uses these methods:
- **Data Flow Diagrams (Yourdon-DeMarco)** — map how data moves through the system
- **STRIDE** — a framework to identify: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege
- **Elevation of Privilege (Game)** — a card game that makes threat modeling fun and collaborative
- **AI-assisted delivery threat scenarios** — specifically for AI risks: prompt injection, context poisoning, unsafe tool usage, data exfiltration

> 💡 *Think of threat modeling as a "what could go wrong?" session before you build anything.*

---

### 🔍 Analysis

Security analysis frameworks used:
- **OWASP ASVS** — Application Security Verification Standard (a checklist for secure applications)
- **CVSS** — Common Vulnerability Scoring System (a scoring system for vulnerability severity)
- **AI model and agent misuse analysis** — specifically for autonomous AI workflows

---

### 📦 Managing Dependencies

Modern software uses many third-party libraries — and those libraries can have security vulnerabilities.

Fulcrum's approach:
- Automated tools scan dependencies for vulnerabilities
- Engineering teams must **periodically review** dependencies for license issues and security alerts
- Product team helps prioritize and schedule fixes in a timely manner

> 💡 *Like checking the ingredients of food you buy — even if you trust the brand, you need to know what's in it.*

---

### 🔒 Security Assessments

Third-party security assessments are done **annually** to supplement internal reviews.

**The full process:**

| Step | Action |
|------|--------|
| 1 | Review outstanding issues from the security report |
| 2 | Create a Jira epic to track remediation efforts (labeled `security`) |
| 3 | Discuss the severity of each issue using CVSS scoring |
| 4 | Discuss the potential risks each issue presents |
| 5 | Prioritize remediation alongside feature development |
| 6 | Remediate issues according to priority |

**Important notes:**
- Some risks may be **accepted** (documented and shared with engineering and product leadership)
- Critical issues may require an **off-cycle release** and may need to be **reported to clients**

> 💡 *CVE = Common Vulnerabilities and Exposures. CVSS = how severe it is on a scale. Engineers must know both.*

---

### 🤖 AI-Specific Security Controls

Because Fulcrum uses AI heavily, there are specific security rules for AI tools:

| Control | Simple Meaning |
|---------|---------------|
| **Least privilege** | AI tools get only the minimum permissions they need — nothing extra |
| **Restricted environments** | AI can only act in approved environments and repositories |
| **No secrets in prompts** | Sensitive data and secrets must never be included in AI prompts unless explicitly approved |
| **Record autonomous events** | Every autonomous AI action must be logged for incident response and audit |
| **Misuse scenarios in release readiness** | Before releasing autonomous AI features, you must test for abuse and misuse scenarios |

> 💡 *AI is treated like a powerful but potentially dangerous tool — it gets the minimum access needed, and everything it does is recorded.*

---

### 🔐 API / Webhook Security

API and webhook communications must be secured using:
- **Token hashing** — tokens are stored as hashes, not plain text
- **HMAC** — Hash-based Message Authentication Code — proves messages haven't been tampered with

---

### 🗝️ Secrets Management

Secrets (API keys, passwords, credentials) must be managed using approved tools:
- **Amazon KMS** — AWS Key Management Service
- **Mozilla SOPS** — Secrets OPerationS (encrypts secret files)
- **Hashicorp Vault** — A dedicated secrets management platform

> 💡 *Never hardcode passwords or API keys in code. Use one of these approved tools instead.*

---

### 🔓 Penetration Testing

Fulcrum conducts penetration testing (simulated hacking) to find vulnerabilities:

- **Internal** — done by Fulcrum's own security team
- **External vendors** used include:
  - BSI Appsec
  - Black Hills Infosec
  - Coalfire
  - TrustedSec

**Security Tools used:**
- **TLS Verification** — Qualys SSLLabs, sslyze, Attack Proxies

> 💡 *Penetration testing = hiring ethical hackers to break in before real hackers do.*

---

---

## 14. Security Standards & Static Analysis

### 🔍 Standards and Practices — Security Hotspots

When a security tool flags an issue, you have three options:

| Status | Meaning |
|--------|---------|
| **To Review** | The code needs to be reviewed to assess whether it poses a risk — you must provide a reason and create a Jira ticket |
| **Fixed** | The code has been modified to follow secure coding practices |
| **Safe** | The code is not at risk and doesn't need to be modified |

**Key rule:** All security issues must be **fixed or marked as safe**. Start by talking to your team and escalate to other teams as needed.

> 💡 *Think of it like a car safety inspection — every flagged item must be addressed. You can't just ignore it.*

---

### 📏 Metrics, Rules, and Upkeep Maintenance

Static analysis tools and their rules need to be **reviewed regularly**:

- Review all static analysis rules **every 6 months**
- Review current metrics AND the rules being used
- Metrics must have **clearly defined goals** with results monitored for trends — raise or lower targets as needed
- Rules should be evaluated: are they still relevant? Still useful? If not, retire them.

> 💡 *Like calibrating your instruments regularly — a rule that made sense 2 years ago might not be relevant today.*

---

### ⚠️ Static Analysis Limitations

Static analysis is valuable but **not a silver bullet**. Important limitations to understand:

| Limitation | Simple Explanation |
|------------|--------------------|
| **False Positives** | The tool may flag code as problematic when it's actually fine — not every warning is a real issue |
| **Limited Scope** | Tools analyze code without running it — some issues (like performance or usability problems) can only be found by actually executing the code |
| **False Sense of Security** | Just because the tool found no issues doesn't mean the code is bug-free — there may still be vulnerabilities |

> 💡 *Static analysis is one layer of defense, not the whole defense. Always combine it with testing and peer code review.*

---

## 15. Unit Testing

### 🧪 What is Unit Testing?

Unit Testing means **testing the smallest possible piece of code** to make sure it works correctly. Think of it as testing individual building blocks before assembling the full structure.

Benefits:
- Helps test code correctness
- Encourages good developer habits
- Reduces the chances of bugs reaching production
- Serves as living documentation

**Good unit tests must be:**

| Property | Meaning |
|----------|---------|
| **Isolated** | Removes all external dependencies — tests run independently |
| **Fast** | Must run in milliseconds — no slow network calls |
| **Reliable** | A failing test always means a bug in code — not a flaky environment |

---

### 🤔 Questions Unit Testing Forces You to Ask

Before writing a test, stop and think:
- How do I test this?
- What is the common, expected case?
- What are some unusual/edge cases? (negative tests)
- How many external dependencies do I have?
- What system failures could I reasonably encounter here?

> 💡 *"Unit testing should force you to stop and think." — Unit tests improve your thinking, not just your code.*

**Important note for AI-native SDLC:**
AI-generated tests are acceptable, but **humans remain responsible** for test quality and failure-mode coverage.

---

### ✅ Best Practices

**1. What to Test:**
- Test methods and functions (one test class per production class is a good rule of thumb)
- Use Sonar as a quality gate — it will remind you where coverage is lacking

**2. Test Structure — "Arrange, Act, Assert" (also known as "Given, When, Then"):**
```
a. Set up the test data       (Arrange / Given)
b. Call the method under test (Act / When)
c. Assert expected results    (Assert / Then)
```

**3. Test Doubles (Mocks and Stubs):**
- Unit tests are isolated from real dependencies
- Replace real dependencies with **mocks** (fake versions) and **stubs**

**4. Write Tests First (TDD — Test Driven Development):**
- Writing the test before the code forces you to think about how the class will be used
- Tests validate behavior, not just implementation
- Results in cleaner API design

**5. Adversarial Test Design:**
- Include negative paths, boundary conditions, and degraded dependency behaviors
- Verify business assumptions explicitly: ordering, permissions, idempotency, race conditions

---

### 📋 Expectations on Pull Requests

Every PR must meet these testing standards:
- ✅ All **new code** must include unit tests
- ✅ All **bug fixes** must have unit tests

If you can't or don't know how to write a unit test for something, **communicate this to your team** — don't silently skip it.

---

## 16. Operations Overview

### 🔄 DevSecOps

**DevSecOps** means Development + Security + Operations — all owned by the same engineering team.

Key principles:
- No "kicking the can" — you cannot push security or operations concerns to a later phase
- No "passing the buck" — your team owns monitoring, deployment, builds, tests, etc.
- **These things must be done FIRST, before code, not after**

> 💡 *Think of it like building a house — you don't install fire alarms as an afterthought after moving in. Safety is built in from the start.*

---

### 🛠️ Self Service

The purpose of any "ops", "architect", or "site reliability engineering" role is to:
- **Provide a platform** for the engineering team to do things themselves
- **NOT** to do routine tasks for the engineering team

> 💡 *Ops teams build the tools and platforms. Feature teams use those tools themselves. No bottlenecks.*

---

## 17. Alerting Overview

### 🔔 What is Alerting?

Alerting is how Fulcrum **gathers information about system issues** and responds to them.

> *"Knowledge is power. The more we know the more powerful we can become."*

---

### 📊 Alert Severity Levels

All alerts use a **P1–P4 priority system**:

| Level | Name | Meaning |
|-------|------|---------|
| **P1** | Critical | Severe — immediate action required |
| **P2** | High | Serious issue — needs urgent attention |
| **P3** | Moderate | Notable issue — needs timely attention |
| **P4** | Informational | FYI — no immediate action required |

These levels match the severity levels 1–4 defined in Incident Management.

All Prometheus rules **MUST** set a `severity` label: `critical`, `high`, `moderate`, or `informational`.

All Prometheus rules **MUST** also set a `team` label with one of: `creatures`, `shifters`, `monkeys`, `jalapenos`.

Each team **always has a member On-Call** responsible for addressing any raised alerts.

---

### ⚙️ Alerting Setup Rules

| Rule | Simple Meaning |
|------|---------------|
| P1, P2, P3 alerts MUST send active alerts | High-level alerts must actively notify on-call people — never hide them |
| Unacknowledged high-level alerts get escalated | If no one responds in a reasonable time, the alert escalates further |
| All alerts documented in Runbook | Every alert must have a Runbook entry with a link from the alert |

> 💡 *A Runbook is a step-by-step guide for what to do when a specific alert fires — like a firefighter's manual.*

---

### 👤 On-Call Requirements

An on-call person must:
- Have **access and knowledge** to investigate and act on alerts (runbook must be in each app repo)
- Be able to **receive high-level alerts at any time of day** — alerts must NOT be muted or hidden
- Be able to **access needed tools** within a reasonable time to address the alert
- If they have planned events (vacation, meetings), they must ask their manager/team to schedule coverage

---

### 📋 On-Call Responsibilities

During an on-call period, the team member must:
- **Acknowledge** the alert
- **Follow the Runbook** instructions to investigate
- If it qualifies as an incident, **follow the Incident Management procedure**

> 💡 *Think of on-call like being a duty doctor — when the alert fires, you're the first responder.*

---

### 📅 Annual Review

Every year, the entire alerting setup (including team configurations) must be reviewed to ensure it still meets requirements and remains relevant.

---

## 18. Disaster Recovery Rehearsal

### 💥 What is Disaster Recovery?

Disaster Recovery (DR) is Fulcrum's plan for what happens when something catastrophic goes wrong — like a data center failing or a major outage.

### 🔁 Annual DR Rehearsal

Fulcrum performs a **disaster recovery rehearsal at least once per year** on a production Fulcrum instance. The rehearsal covers some or all of:

| Exercise | Simple Meaning |
|----------|---------------|
| **Failover of application workloads** | Switch all app traffic from primary cluster to secondary cluster |
| **Failover of customer data** | Switch customer data from primary database to secondary database |
| **Confirm customer access on secondary** | Verify customers can still access the system after failover |
| **Measure and update RTO/RPO** | RTO = Recovery Time Objective (how fast can we recover?); RPO = Recovery Point Objective (how much data can we lose?) |
| **Return to normal** | Switch everything back to the normal production configuration |

> 💡 *Like a fire drill for the entire system — you practice the disaster before it happens so you're ready when it does.*

---

## 19. Incident Management

### 🚨 Key Definitions

| Term | Simple Meaning |
|------|---------------|
| **Event** | Something the monitoring system detected — happens daily. A port scan is an event. Most events do NOT require a response. |
| **Incident** | An **unplanned disruption** or degradation of service that actively affects confidentiality, integrity, or availability. Incidents DO require a response. |
| **Incident Response** | An organized approach to managing an incident — the goal is to limit damage and reduce recovery time, not just solve the problem |

---

### 📡 Monitoring

All monitoring feeds into a **single set of dashboards** focused on SLOs and SLIs:

- **Sources used:** CloudWatch, ELK Stack, Pingdom (+ planned: Prometheus, OpenTracing/OpenTelemetry, Product Usage Monitoring)
- **SLO** — Service Level Objective: our internal targets (to be defined)
- **SLI** — Service Level Indicator: the metrics we track (to be defined)
- **SLA** — Service Level Agreement: customer-facing contractual commitments (to be defined)

---

### 🔴 Andon Cords — "Stop the Line"

For P1, P2, and possibly P3 incidents, Fulcrum uses the **Andon cord concept** (borrowed from manufacturing):

> *"Stop everything and swarm the problem until it's solved."*

**Any employee** — engineering or not — can trigger the incident response process if they believe there's a serious issue.

To trigger: run this slash command in the **#triage-ops** Slack channel:
```
/grafana incident new critical "incident description goes here"
```

This is a **blame-free policy** — good faith is presumed. It's better to over-react than under-react.

---

### 👥 Incident Response Roles

**Incident Commander (IC):**
The person coordinating the entire incident response. Their duties include:
- Create the Incident in the monitoring/alerting system
- Create a dedicated Slack channel for the incident
- Create an incident meeting room
- Assign roles: Incident Responders and Customer Liaison
- Officially declare the incident over (approve final customer notification, save Slack messages, mark complete, close all rooms, create PostMortem)

**Customer Liaison:**
- Manages customer-facing updates (status page, intercom, etc.)
- Keeps customers informed without burdening the technical team

**Incident Responders:**
- Responsible for investigation and technical resolution
- The IC can pull in any person/team needed to help

---

### 📋 Incident Response Procedure — 8 Steps

For SEV-1 or SEV-2 incidents (and SEV-3 if needed):

```
1. On-call person becomes Incident Commander
        ↓
2. IC creates an Incident in the incident management tool
        ↓
3. IC creates a unique Slack Channel for the incident
        ↓
4. IC creates a meeting room for RESPONDERS ONLY (not a general room)
        ↓
5. Assign responsibilities
        ↓
6. Provide regular updates to internal channels
        ↓
7. Provide customer-facing updates (when appropriate)
        ↓
8. Create a PostMortem
```

> ⚠️ *Do NOT start a full incident response without serious consideration. Check the Severity Levels table first.*

---

### 🔺 Automated vs Human Escalation

**Automated Monitoring** triggers incidents when the system detects:
- Customer privacy/security breach
- Risk of customer data loss
- Severely degraded performance

**Human Escalation** — any employee can trigger an incident response when:
- Automated monitoring hasn't caught it
- The support team starts receiving requests indicating a system issue
- Any employee observes something that needs a coordinated response

---

### 📝 Post-Mortems

P1 and P2 incidents **must** include a post-mortem for continuous improvement and audit compliance.

**What gets automatically inherited from the incident record:**
- Responders and their roles
- Timeline entries (including Slack messages promoted from the incident channel)
- Associated alerts

**What must be manually recorded:**
- Timing elements (start, duration, resolved) — must be inspected in both records

**The 6 key post-mortem questions:**

| # | Question |
|---|----------|
| 1 | Why did it occur? |
| 2 | How was it detected? |
| 3 | How quickly was it detected? |
| 4 | How was it resolved? |
| 5 | How quickly was it resolved? |
| 6 | Follow-ups — what Jira tickets or actions will prevent this in future? |

Post-mortems must also be **exported to Confluence** since not all staff have access to the monitoring/alerting system.

---

### 🐛 Handling Non-Incidents (SEV-3, SEV-4, SEV-5)

Issues that are SEV-3 (but don't require incident response) or SEV-4/SEV-5:
- File a **Jira Bug ticket** with label `customer_support`
- Include the SEV Level and CS Impact Score
- This helps product/dev leads prioritize customer issues alongside feature work

---

### 🔎 Root Cause Analysis (RCA) Process

For SEV-3, SEV-4, and SEV-5 issues (which don't require a full post-mortem), teams **may optionally** do an RCA — a lighter, less formal version:
- Discuss what happened and how to prevent it
- Recommended especially after a **production rollback or hotfix**

---

### 📖 Incident Management Dictionary

| Term | Definition |
|------|-----------|
| **Acknowledgment** | Confirmation that an alert has been seen and an action plan is being executed |
| **Alert** | An event triggered by monitoring that follows an escalation process |
| **Escalation** | Rules for notifying a person/team — multi-step with timeouts if no acknowledgment |
| **Incident** | An issue that meets the criteria set in the Severity table |
| **Responder** | An individual who is part of the escalation process — the person who responds to the alert |
| **Severity** | Consistent grading of issues that dictates the response plan |

---

---

## 20. Incident Severity Levels

This is the **official severity table** used across all of Fulcrum's incident, alerting, and defect triage systems.

| Severity | Description | When it applies | Response Playbook |
|----------|-------------|-----------------|-------------------|
| **SEV-1** | Requires proactive customer notification and active management with the lowest possible latency | Large number of customers affected; SLA breach; data loss; customer data exposed/missing; security incident | Raise high-priority incident in tool or #triage-ops; update Status Page frequently; critical customer comms; **Post-Mortem required** |
| **SEV-2** | Critical issue affecting one or more major functional components | Severe performance impact; major functional degradation | Raise high-priority incident in tool or #triage-ops; update Status Page frequently; **Post-Mortem required** |
| **SEV-3** | Stability issues | Smaller customer impact; degradation of lesser-used functionality; failures hidden by built-in redundancy | Fast-lane prioritization by product/engineering leadership; may warrant low-priority incident notification; Status Page updated if needed; **Post-Mortem optional** |
| **SEV-4** | Minor issues | No significant customer impact; workaround exists; infrequent JS errors, Rails exceptions, etc. | Prioritized by product/engineering leadership — should be flagged |
| **SEV-5** | Cosmetic issues — not affecting usability or functionality | Visual/UI glitches that don't break anything | File an issue |

> 💡 **Key rule:** SEV-1 and SEV-2 get **mandatory** coordinated response. SEV-3 through SEV-5 are **discretionary** based on context and impact.

> 📝 *This same 5-level pattern applies to alerting, CNAPP, and defect triage — not just incidents.*

---

## 21. Ceremonies

### 🎉 What are Ceremonies?

Ceremonies are **regular structured meetings** that help teams stay aligned, improve continuously, and deliver value. As AI takes over more execution, ceremonies become more **artifact-driven** (reviewing specs, evidence, and outcomes rather than just code).

---

### 🔁 AI-Native Ceremony Review Loops

Three key review loops now exist in every ceremony:

| Loop | What it checks |
|------|---------------|
| **Specification Review** | Verify intent clarity, constraints, acceptance criteria, and non-functional requirements |
| **Risk Review** | Verify security, privacy, reliability, and compliance risks are identified and owned |
| **Outcome Review** | Verify that AI-generated outputs and production behavior match the original intent |

---

### 🌅 Daily Standup

A quick daily meeting to discuss blockers and maintain communication across the delivery team (tribe, squad, or set of squads).

**What happens:**
- Walk the board (review all in-progress work)
- Discuss impediments (what's blocking progress)
- Review **agent run failures, blocked evaluations, and escalation items** (new in AI-native SDLC)
- Other status updates, sidebars, and retro items

> 💡 *In the AI-native world, standups now include reviewing AI agent failures — not just human blockers.*

---

### 🚂 Release Train

Discovery teams meet **weekly with leadership** to review ongoing discovery and delivery work.

Purpose:
- Enrich cross-tribe communication
- Communicate progress and impediments
- Ensure priorities match organizational goals and PI plans

---

### 🔬 Prefinement

Tribe leadership and discovery teams meet to **prepare for weekly refinements**.

Focus areas:
- Resolve impediments in in-progress delivery work
- Verify epics and stories meet entry requirements for upcoming refinements
- Prioritize and adjust work to meet highest customer needs
- Check that bugs, spikes, and all other work exists, is assigned to a squad, and makes sense to everyone

**Ideas Kanban Board Review:**
- Share new or changing ideas
- Complete RICE scores on new ideas
- Review progress and priorities
- Identify needs for upcoming solution validation efforts

> 💡 *RICE = Reach, Impact, Confidence, Effort — a scoring framework to prioritize ideas objectively.*

---

### 📋 Backlog Refinement

**Weekly** meeting to review backlog items at the top of the queue to ensure they're fully understood and ready for the delivery team.

**Epic Refinement:**
- Create shared understanding of upcoming epics
- Review discovery board findings, tests, and other outputs
- Review the solution and understand goals and what needs to be done
- Decide on a strategy for breaking the work into stories

**Story/Task Review:**
- Team reviews prioritized stories, bugs, and tasks; edits them for clarity and entry criteria
- Team verifies stories/specifications have enough precision for **autonomous AI implementation and evaluation**
- Break stories into similar sizes to minimize variation in completion time

> 💡 *In AI-native, backlog refinement is critical — the better the spec, the better the AI output.*

---

### 🔄 Retrospective (Retro)

A regular **Kaizen meeting** — meaning continuous small improvement. The goal is to always be improving in some small way.

**The 5-step Kaizen loop:**

```
1. Observe  → Identify wasteful activity and things to improve ("Go and see" — look at root causes)
       ↓
2. Plan     → Create a plan to address the waste (involve everyone, even managers — "Kaizen is everybody's business")
       ↓
3. Do       → Carry out the plan
       ↓
4. Check    → Is the plan working? Should we adopt it or try something new?
       ↓
5. Act      → Adopt effective plans or discuss why ineffective plans failed → Return to step 1
```

> 💡 *Kaizen is a Japanese philosophy of continuous improvement — small changes, done consistently, lead to big improvements over time.*

---

### 📅 PI Planning (Program Increment Planning)

A larger planning session where **product, engineering, and design teams align** on a shared vision for the next set of iterations.

Goals:
- Discuss ideas and plan based on corporate strategy and business goals
- Identify cross-tribe dependencies
- Understand each other's priorities and goals
- Communicate the plan to the rest of the organization

---

## 22. Releases & Product Workflows

### 📦 Releases Overview

Feature work is broken into **MTP, MVP, and MMP releases**. Each release gets an epic in Jira. Both design and engineering epics share a single parent theme in Jira.

---

### 🔄 Continuous Delivery

Continuous delivery applies to the **entire code delivery process from Idea to GA (General Availability)**.

**Refinement & Prioritization:**
- Refine backlog items and work with product to prioritize for fastest customer value
- Do spike work early to uncover technical needs
- Prioritize API changes early so mobile teams can access functionality

**Development:**
- Code can be released to production or beta apps at any time
- Spikes and blocking work are prioritized first

**Communication:**
- Customer-facing features demonstrated in **Weekly Product Progress Demos**
- Beta release dates monitored via **Nave Monte Carlo Delivery Date graphs** and **Jira Portfolio Roadmaps**
- Testing feedback continually communicated to the team

---

### 🚀 Inter-Team Feature Workflows — The 4 Release Stages

Features progress through 4 stages from idea to full rollout:

---

#### 🔬 MTP — Minimum Testable Product

> *"Try this"* — functional in production, typically behind a feature flag

- Good enough to get customer feedback
- Smallest possible scope
- Purpose: validate concepts and foundational elements
- Identify potential early adopters
- Testing may be in customer's production environment or isolated testing environment

---

#### ⚙️ MVP — Minimum Viable Product

> *"Use this"* — usable by any org, may still be behind a feature flag

- Not yet ready for full Product Marketing Launch
- Early adopters using it in production for validation
- Potential to release individual workflows
- Business-oriented
- Production systems are refined: resource scalability, observability, and alerts are set up

---

#### 📣 MMP — Minimum Marketable Product

> Ready for **full roll-out**

- Ready for Product Marketing Launch
- Introduces new product bundles and pricing
- Enough value to drive sales plan and new customer acquisition
- Business-oriented
- MMP is complete when: all customers have the feature AND it's ready for market launch

---

#### 💝 MLP — Minimum Lovable Product

> Continued iterations to **delight customers**

- Ramp new customer sales at scale
- Accelerate existing customer adoption
- Marketable and remarkable product
- User-oriented (focus shifts from business value to user delight)

---

## 23. Team Roles

### 👥 Overview

> *"Roles are not necessarily job titles (but sometimes are). All teams may not have all roles."*

In Fulcrum's AI-native model, **human value is centered on specification quality, systems thinking, and outcome judgment** — not writing code line-by-line.

All roles:
- Collaborate on problem definition and solution evaluation
- Attend team ceremonies

---

### 🗂️ Product Manager / Product Owner (PM/PO)

**What they do:** Ultimate source of backlog priority. Expert on customers, use cases, requirements, and UX. Primarily responsible for customer and market problem discovery.

**In AI-native delivery:** Ensures problem framing and acceptance criteria are **precise enough for autonomous AI implementation**.

> 💡 *The PM/PO writes the "what" — precise enough that AI can build it correctly without guessing.*

---

### 💻 Software Engineer (SE)

**What they do:** Transform product intent into robust specifications, evaluate generated outcomes, and own quality, operations, performance, security, and design constraints.

**SEs are expected to:**
- Identify failure modes under load and degraded dependencies
- Detect security weaknesses in proposed/generated designs
- Validate edge-case UX and business-logic assumptions
- Reject outputs that are correct in code form but incorrect in system behavior

> 💡 *SEs are now specification writers and outcome evaluators — not just coders.*

---

### 🧪 Software Engineering, Test (SET)

**What they do:** Same as SE but with primary focus on **test architecture and evaluation depth**.

SET responsibilities:
- Ensure generated tests are adversarial, maintainable, and meaningful
- Drive property-based, negative, and failure-path test strategies
- Improve system testability through architecture and tooling

> 💡 *SETs make sure AI-generated tests are actually good — not just coverage-padding.*

---

### 🛠️ Site Reliability Engineer (SRE)

**What they do:** Build infrastructure (often with third-party tools) to give team members self-service access to container orchestration, monitoring, runbooks, etc.

Key responsibilities:
- **Repeatability** — ensure operational items are consistent between teams
- **No wheel reinvention** — don't rebuild things that already exist
- **Defensibility** — ensure compliance standards (SOC 2, GDPR, etc.) are followed and documented with minimum burden

> 💡 *SREs build the highway. Feature teams drive on it.*

---

### 👔 Engineering Manager (EM)

**What they do:** Defend the team. Ensure technology and debt items align with company and team goals. Uncover impediments and seek remediation. Track Kaizen (continuous improvement).

**In AI-native SDLC:** The EM is accountable for ensuring:
- Autonomous AI execution stays inside policy boundaries
- Teams invest in **specification quality** over local optimization for coding throughput

> 💡 *The EM protects the team from both external pressure and internal shortcuts.*

---

### 🤖 AI System (Delivery Agent)

**What it is:** An autonomous or semi-autonomous system that generates implementation artifacts from approved specifications.

**Critical distinction:**
> *"AI systems are execution tools, not accountable actors. Human owners must be explicit for each change."*

- AI generates — humans own
- AI cannot be accountable — humans are always responsible

---

## 24. Team Agreements & Ownership

### 📜 What are Team Agreements?

Each team creates their own team agreement — a set of helpful criteria around creating, accepting, and completing work, along with guidelines for how the team works together.

**Current teams with agreements:**
- Custom Apps and Reporting
- This is fine
- Chaos Monkeys
- Script Alert team

---

### 🏠 What Does Ownership Entail?

Code owners are generally responsible for **building, maintaining, testing, and deploying** the software.

**Key ownership rules:**

| Rule | Simple Meaning |
|------|---------------|
| Anyone can create a PR for any codebase | Open contribution — but the owning team approves and merges |
| Owning team approves and merges PRs in a timely manner | Don't let PRs rot — review and decide promptly |
| Non-mergeable PRs must be labeled as such | Be transparent about what can't be merged and why |
| Requested changes are the author's responsibility | If reviewers ask for changes, the PR author fixes them |
| Mergeability rules (approver count, quality, tests) are the owner's responsibility | Owners design and enforce branch protection rules |

> 💡 *Ownership means you can't ignore a PR on your codebase — you must engage with it, even if just to decline it.*

---

## 25. Delivery Workflows & Kanban

### 🔄 Delivery Workflows Overview

Issues are managed in **Jira** and executed using **Kanban** philosophy plus each team's agreements.

**In an AI-native workflow, every issue must maintain an evidence chain:**

```
Requirement/Specification Artifact
        ↓
Autonomous Run or Implementation Record
        ↓
Test and Security Evidence
        ↓
Human Evaluation Outcome
        ↓
Release Decision
```

> 💡 *Every piece of work must have a traceable paper trail from "what was asked" to "what was shipped."*

---

### 📊 Kanban Board

**Core principle:** Keep Work In Progress (WIP) limited. Stories should be consistently sized and move from `To Do` to `Done` in **less than one week**.

| Column | Meaning |
|--------|---------|
| **To Do** | Issues that have been refined, meet entry criteria, and are ready to be picked up. Top of column = highest priority. |
| **In Progress** | Work actively being done. In AI-native, this includes specification refinement AND autonomous execution runs. |
| **PR Review** | Needs all eyes from the team to move to Done. The person who moved it here should champion its progress. PR review must check **intent alignment and evidence verification** — not just code readability. |
| **Done** | Merged into the deployment branch — "full quality" and as good as production if not already deployed there. |

---

## 26. Epic Lifecycle & Issue Types

### 🔄 Epic Lifecycle — Jira Statuses

Epics flow through these statuses. Keeping them accurate helps manage work at the program level.

| Status | When to use it |
|--------|---------------|
| **Backlog** | Epic is ready to be refined but development hasn't started yet. Shows what's coming up next. |
| **In Development** | Epic has at least one child issue currently in-flight (on a team's Kanban board, not yet Done). Returns to Backlog if no in-flight items remain. |
| **Alpha** | Optional — available to internal or external testers while go-to-market activities are being completed for wider release. |
| **General Availability (GA)** | Most or all in-scope stories/tasks are complete, merged to main, and ideally deployed — even if some functionality is still hidden. Move remaining unstarted tasks to a future epic. |

---

### 📐 ASC 350-40 Compliance (Accounting Rule)

This is a **financial compliance requirement** for how software development costs are tracked.

**Simple meaning:** Feasibility analysis (research/discovery) and implementation work must be tracked **separately** for proper accounting.

**Rules:**
1. Feasibility analysis must be in its own dedicated epics — separate from implementation epics
2. Feasibility epics must be **completed and closed before implementation work begins**
3. Feasibility epics include all exploratory work to determine viability
4. Bugs associated with active development go **inside the implementation epic** — not tracked separately

> 💡 *This is like a company rule for the finance team — research costs and build costs must be categorized differently for financial reporting.*

Engineering management reviews items tagged `more-info-needed` weekly to refine descriptions for the AI scoring agent to process correctly.

---

### 🗂️ Issue Types

Every piece of work in Jira has an issue type. Here's what each one means:

---

#### 💡 Idea
- Found in **Jira Product Discovery**
- Can be problems, opportunities, potential solutions, or feature requests
- Captures suggestions and feedback from customers, business, or team research
- Discovery work is done using the **Discovery Template**

---

#### 📖 Story
- Represents **work for a user feature** that provides direct value to the user
- Examples: adding an undo option, adding a confirmation dialog before deletion
- How product communicates requirements to development teams
- Must be **clearly defined before development begins**
- At minimum, a story must contain: **who, what, and why**

**For specification-first delivery, stories must include:**
- Explicit constraints and out-of-scope conditions
- Acceptance criteria that are testable and measurable
- Key failure and edge-case expectations

---

#### ✅ Task
- Work that **doesn't directly deliver user value** but supports it indirectly
- Examples: setting up a GitHub repo, configuring a Jenkins pipeline

---

#### 🐛 Bug
- Represents **defects in the product** that need to be fixed
- Must include as much detail as possible: steps to reproduce, current vs expected behavior, screenshots, environment variables (environment, customer, app, etc.)
- Bugs found while testing **unmerged code** should NOT get a new bug ticket — move the original ticket back to In Progress or To Do with defects noted
- Active development bugs belong **inside the implementation epic**

---

#### 🔬 Spike
- Used for **knowledge gain and risk reduction**
- Goal: better understand a requirement and evaluate solutions
- Learnings must be documented
- Teams set a **time limit** — if more time is needed, close the spike and create a new one

---

#### 🗃️ Epic
- Represents a **set of work for a large objective**
- Container for stories, tasks, bugs, and spikes
- Epics should be **limited in scope**
- May take days to weeks but should not grow beyond the original purpose

---

### 🚀 Issue Fast Lane

Some issues are so critical they **bypass normal prioritization** entirely:

| Fast Lane Trigger | Examples |
|-------------------|---------|
| Security incident | Data breach, unauthorized access |
| System availability | Major outage affecting customers |
| Data loss | Customer data at risk or missing |

**What happens in the fast lane:**
- Treat it as **"stop the line"** — all team members focus exclusively on this
- Use the **"flag issue"** feature in Jira — this puts the issue in a swimlane at the top of the column
- All team members treat this as their **only task collectively** until shipped to production

> 💡 *The fast lane is like an ambulance lane — normal traffic must pull over. Everything else stops.*

---

---

## 27. The Fulcrum Way — Glossary & Lifecycle

### 🗺️ What is "The Fulcrum Way"?

> *"The full lifecycle of how Fulcrum's features, products, and services are instantiated and delivered."*

This is Fulcrum's **end-to-end product delivery glossary** — a shared vocabulary so everyone (product, design, engineering) uses the same language when talking about how work flows from an idea all the way to a shipped product.

---

### 👥 Discovery Team

A discovery team (also called a **product trio**) is typically made up of one representative each from:
- **Product**
- **Design**
- **Engineering**

These three roles are the minimum needed to create good digital products.

> 💡 *Fulcrum doesn't use the term "product trio" because the makeup can vary — Ops work may not need a designer but might need more architectural leadership.*

---

### 💡 Idea

Ideas are a type of issue in Jira Product Discovery — like epics and tasks, but for discovery work.

Ideas can be:
- Problems
- Opportunities
- Potential solutions
- Feature requests

They capture suggestions and feedback from customers, the business, or user research.

---

### 🔍 Discovery & Validation Workflow

**What it is:** How Fulcrum decides **what to work on now, next, and later**.

A team evaluates an idea using **design thinking** and insights from:
- Within Fulcrum (business goals, sales, marketing, engineering)
- From customers

> 💡 *This is the "should we build this?" phase — before any code is written.*

---

### 🚚 Delivery Workflow

**What it is:** How Fulcrum plans and tracks work **being done**.

A delivery team implements a solution through iterations of:
- Design
- Development
- Testing
- Deployment

> 💡 *This is the "we've decided to build it — now let's build it" phase.*

---

### 🎯 Problem Definition

An **iterative process led by the product team** to ensure the entire implementation team has a clear, shared understanding of the problem being solved.

What gets produced:
- Quantitative and qualitative insights documented and clarified
- User stories drafted
- A problem statement created

> 💡 *You can't solve a problem well if the team doesn't agree on what the problem is. Problem Definition ensures alignment before solutions are discussed.*

---

### 💰 Investment Decision

**What it is:** How Fulcrum determines whether an idea is worth solving for the business.

Key question: *Does this align with our strategic goals?*

> 💡 *Not every good idea gets built. This gate ensures Fulcrum only invests in things that move the business forward.*

---

### 🎨 Conceptualization & Testing

An **iterative process led by the design team** with input from internal and external stakeholders.

Covers the ideation, prototyping, and testing phases of design thinking.

**Key rule:** Deliverables must be kept to the **minimum fidelity necessary** to communicate the solution — e.g., wireframes, not polished designs.

> 💡 *Don't over-invest in prototypes before you know if the idea works. A sketch beats a pixel-perfect mockup at this stage.*

---

### ✅ Solution Validation

An **iterative process led by the engineering team** to validate the proposed solution before full implementation.

What happens:
- Problem and solution are socialized internally
- Existing requirements reviewed and refined into **Acceptance Criteria**
- Dependencies and risks are identified
- Team **roughly sizes** the work based on previously completed work
- Includes: proof of concepts, technical diagrams, blogs, and architectural reviews

> 💡 *Engineering gets to weigh in on feasibility and risk before committing to build. Prevents nasty surprises mid-sprint.*

---

### 📊 RICE Score

A scoring framework to **prioritize work in the delivery backlog** based on 4 factors:

| Letter | Factor | Question |
|--------|--------|----------|
| **R** | Reach | How many customers/users does this affect? |
| **I** | Impact | How much will it improve things for them? |
| **C** | Confidence | How confident are we in our estimates? |
| **E** | Effort | How much work will it take to build? |

**Formula:** `(Reach × Impact × Confidence) ÷ Effort = RICE Score`

Higher RICE score = higher priority.

> 💡 *RICE removes gut-feel prioritization and replaces it with a consistent, data-driven scoring method.*

---

### 📝 Delivery Backlog

A **constantly evolving set of work** that is ready for a team to begin development on.

Items in the delivery backlog have been:
- Validated and refined
- Prioritized (often using RICE scores)
- Ready to be picked up by the delivery team

---

### 📈 Business Case

For solutions with a **large enough level of effort**, a business case must be made.

A business case includes:
- Potential revenue gains
- Cost and timeline estimates
- Any other assessments necessary to consider the worthiness of the work

> 💡 *Big investments need justification. A business case ensures large-scope work is explicitly evaluated before committing.*

---

### 🅿️ Parking Lot

Ideas that get **deprioritized at any point** during the Discovery and Validation phase are moved to the Parking Lot for future consideration.

> 💡 *The Parking Lot is not a trash bin — it's a waiting room. Good ideas that don't fit now are kept for later.*

---

### 📄 Product Requirements Document (PRD)

A PRD is an **artifact** used in the product delivery process to communicate what capabilities must be included in a product release.

The PRD:
- Contains everything that must be included for the release to be considered complete
- Serves as a guide for subsequent documents in the release process
- May hint at potential implementations to illustrate use cases
- Does **NOT** dictate a specific implementation — that's the engineering team's job

> 💡 *The PRD is the "what and why." Engineering decides the "how."*

---

### 👤 User Story

A **short description of a feature or functionality**, told from the perspective of the user/persona.

**Standard format:**
```
As a [persona],
I want [functionality]
so that I can [achieve this benefit or get this value].
```

> 💡 *User stories keep the focus on the user — not on technical implementation details.*

---

### 💭 Solution Could/Should Include

**Input on solutions or ideas** on how to solve a problem.

This section in a story/ticket captures suggestions from the team — not binding requirements, but valuable direction for how to approach the problem.

---

### ✔️ Acceptance Criteria

**Requirements that must be met** for a story to be considered complete and accepted by the customer or stakeholder.

- Typically collaboratively defined by **product, design, and engineering**
- Written to meet the goals of the user story
- Must be testable and measurable (in AI-native delivery)

> 💡 *Acceptance Criteria = the definition of "done." If it meets the criteria, the story is complete. If not, it's not.*

---

### 🧑 Persona

A **specific type of user** who interacts with Fulcrum in some way.

Personas are used to:
- Write user stories from a realistic user perspective
- Ensure features are built for real people with real needs

> 💡 *Instead of building for "a user," you build for "Maria, a field data collector who works offline in rural areas."*

---

### 📐 Specification-First Delivery

> *"An operating model where behavior, constraints, and acceptance criteria are defined in structured specifications before implementation."*

**Simple meaning:** Write the spec first. Build second. Check the result against the spec.

- Implementation can be produced by **humans OR AI systems**
- Correctness is always evaluated against the **specification intent** — not just whether the code compiles

> 💡 *The specification is the single source of truth. AI builds from it. Humans verify against it.*

---

### 🤖 AI Delivery Agent

> *"An autonomous or semi-autonomous system that generates implementation artifacts (code, tests, configuration, documentation) from provided specifications and constraints."*

**Simple meaning:** An AI system that takes a spec and produces code, tests, configs, and docs.

> 💡 *The AI Delivery Agent is a tool — not a decision-maker. Humans provide the spec; AI generates the output; humans evaluate the result.*

---

### 🔍 Provenance Evidence

> *"Metadata and artifacts required to trace how a change was produced, including source specification, model/tool versions, run details, and verification outcomes."*

**Simple meaning:** A complete **paper trail** for every AI-generated change, proving:
- What spec it came from
- Which AI model/version produced it
- What the run context was
- What verification was done

> 💡 *Like a factory batch record — you can trace every product back to its exact origin.*

---

### 🎚️ Autonomy Level

> *"A policy-defined boundary for what actions an AI system may take without additional approvals."*

Examples of autonomy level actions:
- Suggest changes (Level 0)
- Create PRs (Level 2)
- Deploy within bounded controls (Level 3)

> 💡 *Autonomy Level answers: "How much can the AI do on its own before a human must check?"*

---

### 🚀 Bounded Autonomous Deploy

> *"A controlled deployment mode where autonomous systems can deploy only when all required quality, security, and release guardrails pass and scope constraints are satisfied."*

**Simple meaning:** AI can press the deploy button — but ONLY when every single safety check has passed AND the deployment is within approved scope.

> 💡 *"Bounded" = the AI has freedom to deploy, but only inside a clearly defined safety box.*

---

### 🧪 Outcome Evaluation

> *"Human review activity focused on whether generated behavior meets business intent, resilience, security, and UX expectations, rather than only whether the code compiles."*

**Simple meaning:** After AI generates code, humans don't just check if the code runs — they check if it **does the right thing** for customers.

The evaluation asks:
- Does it meet the business intent?
- Is it resilient under load and failure?
- Is it secure?
- Does the UX behave correctly on edge cases?

> 💡 *"Does it compile?" is the wrong question. "Does it do what we actually needed?" is the right one.*

---

## 🧠 The Big Picture — Full Summary

```
┌──────────────────────────────────────────────────────────────┐
│               FULCRUM SDLC — COMPLETE SUMMARY                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  GOAL: Build software faster using AI, safely & responsibly  │
│                                                              │
│  THE FULCRUM WAY — Full Lifecycle:                           │
│  Idea → Discovery & Validation → Investment Decision         │
│       → Conceptualization → Solution Validation              │
│       → Delivery Backlog → Build (MTP→MVP→MMP→MLP)           │
│       → Outcome Evaluation → Shipped                         │
│                                                              │
│  HOW AI FITS IN:                                             │
│  1. Humans write precise specs (Specification-First)         │
│  2. AI Delivery Agent generates code, tests, configs, docs   │
│  3. Humans do Outcome Evaluation — not just "does it compile"│
│  4. Provenance Evidence trails every AI-made change          │
│  5. Autonomy Level defines how much AI can do without asking │
│  6. Bounded Autonomous Deploy = AI deploys only inside gates │
│                                                              │
│  KEY POLICIES:                                               │
│  • AI Data Transfer: Anonymize PII, get consent, log it all  │
│  • Approved Tech: Kotlin/JS/Ruby/Go/Swift/TypeScript         │
│  • Branch Policy: Short-lived branches, trunk-based dev      │
│  • Experiments: Test first, document everything, hand off    │
│  • Security: Threat model, scan deps, pen test annually      │
│  • Unit Testing: Isolated, fast, reliable — humans own it    │
│  • Alerting: P1-P4 system, always have on-call, Runbooks     │
│  • Incidents: Andon cord, IC leads, post-mortem required     │
│  • DR Rehearsal: Annual failover test on production          │
│                                                              │
│  PRODUCT DELIVERY STAGES:                                    │
│  • MTP: "Try this" — smallest scope, behind feature flag     │
│  • MVP: "Use this" — usable, early adopters, refined infra   │
│  • MMP: "Buy this" — full marketing launch, all customers    │
│  • MLP: "Love this" — delight iterations, scale adoption     │
│                                                              │
│  TEAM ROLES (AI-Native):                                     │
│  • PM/PO: Writes precise specs for AI to build from          │
│  • SE: Evaluates AI output, owns quality & security          │
│  • SET: Ensures AI-generated tests are adversarial & valid   │
│  • SRE: Builds self-service infrastructure platforms         │
│  • EM: Keeps AI execution inside policy boundaries           │
│  • AI Agent: Execution tool only — humans own all changes    │
│                                                              │
│  SEVERITY LADDER:                                            │
│  SEV-1: Critical + data loss → Mandatory IR + post-mortem    │
│  SEV-2: Major degradation → Mandatory IR + post-mortem       │
│  SEV-3: Stability issues → Fast-lane, optional post-mortem   │
│  SEV-4: Minor issues → Flag and prioritize                   │
│  SEV-5: Cosmetic → File an issue                             │
│                                                              │
│  AUTONOMY LADDER:                                            │
│  Level 0: AI suggests → Human does                           │
│  Level 1: AI builds → Human submits                          │
│  Level 2: AI submits → Human approves                        │
│  Level 3: AI deploys → Within all safety boundaries          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

*Document based on Fulcrum SDLC screenshots — simplified for general understanding.*
