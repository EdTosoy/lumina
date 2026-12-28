# Lumina — Project Plan

## 1. Purpose

This plan turns Lumina's product charter and learning roadmap into an actionable delivery sequence. It defines what to build, in what order, what counts as complete, and what should remain out of scope until there is evidence to justify it.

Lumina is both:
- A product-building effort: create a coherent operating platform for freelancers, independent professionals, and small service agencies.
- An engineering apprenticeship: learn the concepts by implementing, testing, operating, and explaining real software.

The product must remain the organizing purpose. Technology exercises should support the product rather than turn the repository into a collection of unrelated demonstrations.

## 2. Outcomes

### Product outcomes
1. A user can manage an organization and its client relationships.
2. Agreed client work can move into a project without unnecessary re-entry.
3. Project delivery and billable work can be connected to expenses and invoices.
4. Invoice and payment states are understandable and traceable.
5. The owner can see a trustworthy summary of business activity.
6. AI assistance can explain and prepare work using only authorized data.

### Engineering outcomes
1. A reproducible local development environment.
2. A modular, testable backend and a usable web application.
3. Explicit domain models, authorization boundaries, and data integrity rules.
4. Reliable handling of external integrations, background jobs, and failures.
5. Automated checks and repeatable deployment.
6. Operational visibility, documentation, and recovery practices.

## 3. Delivery strategy

Build a vertical slice before broadening the product. The first meaningful release should prove the client-to-cash lifecycle with a deliberately small feature set.

Use a modular monolith for the core application. Begin with local development and local dependencies. Add managed cloud services and separately deployed services only when the product reaches the stage that needs them.

Every phase follows:

**Learn the concept → complete a small exercise → implement a narrow product capability → test failure cases → document → verify from a clean run → commit.**

## 4. Initial product scope

### MVP: the first complete client-to-cash workflow

The MVP should establish the smallest useful version of the following:

- User account and one organization workspace.
- Organization membership and basic owner/member permissions.
- Client and contact records.
- Proposals with scope, line items, amount, currency, and status.
- A controlled proposal acceptance transition.
- Project creation from an accepted proposal.
- Basic project tasks and status.
- Invoice creation associated with a client and optionally a project.
- Manual payment recording initially, with a clear audit trail.
- A concise overview of active projects, invoices, and outstanding balances.

The MVP should prioritize correctness and continuity over extensive customization.

### Explicitly deferred

- Full accounting, tax, payroll, and legal document management.
- Inventory, point of sale, and physical retail operations.
- Complex agency resource planning and utilization optimization.
- Native mobile applications.
- Multi-currency accounting automation beyond explicit currency support.
- Recurring billing and advanced subscription logic until basic invoicing is sound.
- Autonomous AI actions.
- Microservices and RabbitMQ before there is a demonstrated need.
- Large marketplace, plugin, and integration ecosystems.

## 5. Phases and milestones

### Phase 0 — Repository and local foundation

**Goal:** make the project easy to understand and run before application development.

Deliverables:
- Documented repository structure and contribution conventions.
- Chosen package manager and runtime versions.
- Workspace layout decision documented.
- Formatting, linting, type-checking, and test commands.
- Environment variable example with no secrets.
- Minimal backend application and health endpoint.
- Local setup instructions verified from a clean checkout.

Exit criteria:
- A fresh local checkout can install dependencies and run the documented checks.
- The health endpoint responds.
- No secrets or machine-specific configuration are committed.

### Phase 1 — Backend foundations

**Goal:** establish the core API and engineering habits.

Deliverables:
- NestJS application using Fastify adapter.
- Clear module and dependency conventions.
- Request validation and consistent error responses.
- Unit and API test setup.
- Initial architecture decision records where useful.

Exit criteria:
- A small example domain operation is covered by tests.
- Validation and failure responses are predictable.
- The user can explain the request lifecycle and dependency injection.

### Phase 2 — Data and organization model

**Goal:** persist the first business records safely.

Deliverables:
- PostgreSQL connection and migration workflow.
- Organization, membership, and client data model.
- Constraints and indexes justified by access patterns.
- Transaction boundaries for multi-record operations.
- Tenant-scoped access patterns and tests.

Exit criteria:
- Client records persist across restarts.
- Cross-organization access tests fail safely.
- Migrations can be applied from a clean database.

### Phase 3 — Web application foundation

**Goal:** connect a simple user experience to the API.

Deliverables:
- Next.js application shell.
- Sign-in boundary placeholder or selected identity integration when ready.
- Organization and client views.
- Loading, empty, error, and success states.
- Typed API integration and basic accessibility checks.

Exit criteria:
- A user can view and manage the first client records through the UI.
- The UI does not become the source of truth for authorization.

### Phase 4 — Identity and permissions

**Goal:** establish real user and organization access control.

Deliverables:
- Select one identity provider approach (Clerk or Auth.js).
- Organization membership model.
- Server-side permission checks.
- Owner/member roles with minimal permissions.
- Authorization tests for object-level and tenant-level access.

Exit criteria:
- Protected routes and API operations require valid identity.
- A user cannot access another organization's data by changing an identifier.

### Phase 5 — Client, proposal, and project workflow

**Goal:** deliver the first connected business workflow.

Deliverables:
- Client profiles and contact history.
- Proposal editor and proposal status transitions.
- Accepted proposal to project conversion.
- Project milestones/tasks and basic progress.
- Activity history for important transitions.

Exit criteria:
- An accepted proposal can create a project exactly once.
- Invalid transitions are rejected.
- The client, proposal, and project remain connected and traceable.

### Phase 6 — Invoices and payment records

**Goal:** make the financial workflow reliable before automating payment collection.

Deliverables:
- Invoice and line-item model.
- Explicit currency and decimal-safe amount handling.
- Invoice status transitions.
- Manual payment recording and reconciliation.
- Financial activity history.

Exit criteria:
- Totals, balances, and status transitions are covered by tests.
- Payment records cannot be accidentally applied twice.
- An invoice's state can be traced to its underlying records.

### Phase 7 — Payment provider and background processing

**Goal:** integrate external payment activity safely.

Deliverables:
- Stripe test-mode integration.
- Verified webhook endpoint.
- Idempotent event processing.
- BullMQ jobs for notifications or deferred work.
- Resend transactional email integration.
- Retry and failure visibility.

Exit criteria:
- Browser redirects are never treated as proof of payment.
- Duplicate webhook delivery does not duplicate financial effects.
- Failed jobs can be inspected and safely retried.

### Phase 8 — Business intelligence and AI assistance

**Goal:** help users understand their business without compromising trust.

Deliverables:
- Dashboard metrics with documented definitions.
- Read-only AI tools for authorized business records.
- Summaries and draft generation with source context.
- Evaluation cases for factuality and permission boundaries.
- Human confirmation for any future consequential write action.

Exit criteria:
- Dashboard metrics reconcile with underlying records.
- AI distinguishes recorded facts from estimates.
- AI cannot retrieve data outside the caller's permissions.
- AI does not execute consequential actions without explicit confirmation.

### Phase 9 — Infrastructure and deployment

**Goal:** deploy a repeatable version of the application.

Deliverables:
- Dockerized application and local dependency setup.
- AWS environment design and deployment.
- Terraform-managed infrastructure.
- Secure secrets and configuration handling.
- Database backup and restore plan.

Exit criteria:
- A documented deployment can be repeated.
- Infrastructure changes are reviewable before application.
- Recovery procedures are documented and tested.

### Phase 10 — Production readiness

**Goal:** make the product observable, maintainable, and safe to evolve.

Deliverables:
- CI pipeline for formatting, linting, type checks, tests, and builds.
- Sentry error monitoring.
- PostHog product analytics with privacy-conscious event design.
- Structured logs and useful operational metrics.
- Security review and dependency update process.
- Performance baseline and operational runbook.

Exit criteria:
- Critical workflows have automated coverage.
- Errors can be investigated without exposing secrets.
- Backup restoration and rollback procedures are understood.
- Release notes describe material behavior changes.

## 6. Work management

Organize work as:
- **Milestone:** a meaningful product or engineering outcome.
- **Epic:** a cohesive capability within a milestone.
- **Issue:** a small, reviewable unit of work.
- **Task:** an implementation or verification step within an issue.

Each issue should include:
- User or engineering problem.
- Expected behavior and acceptance criteria.
- Out-of-scope notes where ambiguity is likely.
- Relevant data, authorization, and failure considerations.
- Test expectations.
- Documentation impact.

Avoid creating a large speculative backlog. Add detailed issues as the current milestone approaches.

## 7. Quality gates

Before a feature is considered complete:
- Acceptance criteria are met.
- Relevant unit, integration, and end-to-end tests pass.
- Validation and failure paths are covered.
- Authorization is enforced on the server.
- Financial behavior uses safe numeric and currency semantics where relevant.
- Logs do not expose secrets or unnecessary personal information.
- Documentation matches actual behavior.
- The change is verified locally and committed coherently.

## 8. Risks and responses

| Risk | Response |
|---|---|
| Scope expands into a generic ERP | Keep the service-business client-to-cash workflow as the product boundary. |
| Too many technologies slow delivery | Introduce each tool only at the milestone where its purpose is real. |
| AI produces unsupported business claims | Ground answers in authorized records and distinguish facts from estimates. |
| Financial records become inconsistent | Use explicit state transitions, transactions, idempotency, and reconciliation. |
| Tenant data leaks | Enforce server-side organization scoping and test cross-tenant access. |
| Learning becomes passive | Require exercises and independent attempts before guided implementation. |
| Cloud complexity arrives too early | Prove the application locally before progressively introducing AWS. |
| MVP becomes too broad | Ship one complete workflow before expanding module depth. |

## 9. Immediate next step

Start with Phase 0 only. Establish the local repository structure, runtime and package manager, workspace decision, baseline checks, environment conventions, and a minimal health endpoint. Do not scaffold every future service or module in advance.

The first implementation milestone is complete when a clean checkout can be installed, checked, tested, and started using documented commands.
