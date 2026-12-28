# Lumina

**Run your independent business with clarity.**

Lumina is an AI-enabled business operating platform for freelancers, independent professionals, consultants, and small agencies. It brings the essential work of running a client-based business into one coherent system: relationships, proposals, delivery, time and expenses, invoicing, payments, and business insight.

Lumina is the 2027 flagship engineering project: a real product to build progressively while learning how to design, implement, operate, and evolve dependable software systems.

## Project documents

- [Product charter](docs/PRODUCT_CHARTER.md) — product purpose, audience, boundaries, and core workflow.
- [Project plan](docs/PROJECT_PLAN.md) — delivery phases, milestones, scope, and completion criteria.
- [Business plan](docs/BUSINESS_PLAN.md) — customer hypotheses, positioning, revenue model, go-to-market, and validation gates.
- [Learning and delivery roadmap](docs/ROADMAP.md) — progressive engineering learning and product stages.
- [Engineering principles](docs/ENGINEERING_PRINCIPLES.md) — architecture, security, reliability, and quality principles.

## The purpose

Independent professionals often run their business across disconnected tools and manual processes. Client information lives in one place, project work in another, proposals and invoices in documents, payments in a provider dashboard, and business performance in spreadsheets.

Lumina aims to connect that lifecycle.

From the first meaningful conversation with a prospective client to the final payment and a clear view of the work's business outcome, Lumina should help its users understand what is happening, know what needs attention, and act with confidence.

The product should reduce operational fragmentation without turning into an oversized, complicated enterprise suite.

## Who Lumina serves

- Freelancers and independent developers
- Consultants and other independent professionals
- Designers and creative practitioners
- Small software, design, and boutique service agencies

The initial product is intentionally focused on service businesses with client relationships and project-based work. It is not intended to be a universal ERP or a point-of-sale system for every kind of physical business.

## The product lifecycle

1. **Attract and understand clients** — maintain client records, contacts, leads, notes, and relationship history.
2. **Agree on the work** — prepare proposals, define scope and deliverables, and record approvals.
3. **Deliver the work** — organize projects, milestones, tasks, files, deadlines, and time.
4. **Understand the economics** — record expenses and billable work, prepare invoices, and track outstanding balances.
5. **Get paid** — connect payment activity to the correct business records and keep an auditable history.
6. **Learn from the business** — understand revenue, receivables, project and client profitability, workload, and operational health.
7. **Work with greater leverage** — use AI and automation to summarize, find, draft, explain, and coordinate routine work.

These capabilities will be delivered incrementally. The lifecycle is the product direction, not a promise that every module exists in the first release.

## Product identity

Lumina should feel like a calm, capable workspace for running a serious independent business.

- **Clear, not cluttered.** Show the information and next actions that matter.
- **Connected, not fragmented.** A client, proposal, project, invoice, and payment should form one understandable history.
- **Professional, not corporate-heavy.** Give small businesses strong operational tools without enterprise-suite complexity.
- **Helpful, not controlling.** Make work easier while keeping people in charge of consequential decisions.
- **Trustworthy by design.** Financial records, permissions, and activity history must be treated as core product concerns.

The name *Lumina* evokes light and clarity: helping people see the state of their business and what deserves attention.

## Product philosophy

1. **Solve a real workflow before adding a feature.** Every capability must serve a clear user need and fit the end-to-end business lifecycle.
2. **Prefer coherence over feature count.** A small number of connected workflows is more valuable than a large collection of disconnected screens.
3. **Make the important state visible.** Users should be able to understand ownership, status, amounts, due dates, and next steps.
4. **Treat trust as functionality.** Authorization, data isolation, auditability, validation, and safe failure behavior are product requirements.
5. **Keep humans accountable.** AI may assist with analysis and preparation; it must not silently make consequential financial or contractual decisions.
6. **Use automation deliberately.** Automate predictable, reversible work; require appropriate confirmation for consequential actions.
7. **Build for change, not hypothetical scale.** Start with a well-structured modular monolith and introduce distributed components only when a real requirement justifies them.
8. **Ship in learning-sized increments.** Each phase should produce working software, tests, and a clearer understanding of the system.

## AI's role

AI is an assistant within the product, not the product itself. It should help users:

- Ask questions about business information they are authorized to access.
- Summarize clients, projects, activity, and business performance.
- Draft proposals and routine communications for review.
- Identify overdue work, unpaid invoices, unusual changes, and items needing attention.
- Coordinate approved workflows through explicit, permission-checked tools.

AI responses must distinguish recorded facts from estimates or projections, respect the current user's permissions, and avoid inventing business data. Any consequential action—especially involving money, contracts, or external communication—must follow explicit authorization and confirmation rules.

## Initial technical direction

The architecture is a learning and product decision that will evolve with evidence.

- **Web application:** Next.js
- **Core application/API:** TypeScript, NestJS, with Fastify as the HTTP adapter
- **Primary data store:** PostgreSQL
- **Cache and job infrastructure:** Redis
- **AI service:** Python and FastAPI, introduced when the AI boundary is justified
- **AI capabilities:** OpenAI APIs; LangChain and LangGraph where they solve concrete orchestration needs
- **Authentication:** evaluate Clerk and Auth.js; choose one production identity system
- **Payments:** Stripe, initially in test mode
- **Email:** Resend
- **Background jobs:** BullMQ
- **Messaging:** RabbitMQ only when independent consumers or service boundaries warrant it
- **Delivery and operations:** Docker, AWS, Terraform, CI/CD, Sentry, and PostHog introduced progressively

Start as a modular monolith. Keep business domains explicit and boundaries testable. Do not introduce microservices, queues, frameworks, or infrastructure merely to include them on a technology checklist.

## Learning and delivery method

Lumina is built through a progressive, exercise-led cycle:

1. Understand the concept and the problem it solves.
2. Complete a focused exercise.
3. Run tests and inspect behavior.
4. Attempt the implementation independently.
5. Use hints before looking at a full explanation.
6. Review the code, trade-offs, and failure cases.
7. Apply the concept to a real Lumina feature.
8. Verify, document, and commit a coherent increment.

The learner writes and runs the code locally. Guidance should be incremental and should not replace the learner's implementation with a complete solution.

## Roadmap

1. Foundations — repository, development environment, TypeScript, Node.js, NestJS, HTTP, and testing.
2. Data — PostgreSQL, relational modeling, migrations, transactions, and Redis fundamentals.
3. Web experience — Next.js application shell, dashboard, and API integration.
4. Identity and access — authentication, organizations, membership, roles, and authorization.
5. Core workflows — clients, proposals, projects, tasks, time, expenses, and invoices.
6. Payments — Stripe test integration, webhooks, idempotency, and payment records.
7. Reliable operations — background jobs, notifications, retries, and event-driven workflows where justified.
8. AI capabilities — authorized tools, retrieval from business data, structured outputs, and controlled workflows.
9. Infrastructure — containers, AWS networking and services, Terraform, and deployment.
10. Production readiness — CI/CD, observability, security, performance, backups, and operational documentation.

The roadmap is a sequence of learning and delivery themes, not a rigid deadline or a requirement to adopt every listed technology.

## Non-goals

- Becoming a generic ERP for every industry.
- Replacing full accounting, tax, payroll, or legal systems.
- Building a social network or generic task manager.
- Adding AI features that do not improve a real workflow.
- Starting with microservices or premature multi-region/distributed architecture.
- Allowing AI to independently issue refunds, alter contracts, send binding proposals, or move money.

## Working agreements

- Keep the first implementation small, understandable, and testable.
- Document decisions when they affect architecture, security, or product behavior.
- Prefer explicit domain rules over implicit framework behavior.
- Treat money with decimal-safe representations and clear currency semantics.
- Design organization and tenant boundaries early; verify authorization at the server.
- Make external integrations resilient to duplicate events, retries, and partial failure.
- Keep secrets out of source control.
- Every feature should have acceptance criteria and meaningful tests.

## Status

**Stage:** Project foundation  
**Implementation:** Not started  
**Next milestone:** Establish the local repository structure and development workflow before building application features.

---

Lumina is built to make independent work easier to run—and to make the software behind it worth understanding.
