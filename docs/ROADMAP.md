# Lumina — Learning and Delivery Roadmap

This roadmap combines product delivery with deliberate engineering study. Each stage should result in working, tested software and a clear explanation of the concepts learned.

## Delivery principles

- Build one coherent workflow at a time.
- Keep the first architecture a modular monolith.
- Do not adopt a technology until its purpose in the product is clear.
- Keep learning exercises smaller than product features.
- Use tests to make behavior and domain rules explicit.
- Do not skip security, data integrity, or operational concerns until the end.

## Stage 0 — Repository and development foundation

**Outcome:** a reproducible local project foundation, clear documentation, and a minimal development workflow.

Study and establish:
- Repository conventions and project documentation.
- TypeScript and Node.js runtime/tooling.
- Package manager and workspace decision.
- Formatting, linting, type-checking, and test commands.
- Environment variable conventions and secret handling.
- A minimal application entry point and health check.

Do not build product modules before the repository structure and development loop are understood.

## Stage 1 — Backend foundations

**Outcome:** a small, testable NestJS API with explicit modules and HTTP behavior.

Study:
- TypeScript types, interfaces, generics, narrowing, and async behavior.
- Node.js runtime, modules, errors, and event loop fundamentals.
- HTTP methods, status codes, headers, validation, and error responses.
- NestJS modules, controllers, providers, dependency injection, and lifecycle.
- Fastify as the HTTP adapter and its implications.
- Unit and API-level testing.

Exercises should cover functions, data modeling, validation, error handling, and service behavior before the same concepts are applied to Lumina.

## Stage 2 — Persistence and domain modeling

**Outcome:** durable client and organization records with tested business rules.

Study:
- Relational modeling and normalization.
- SQL queries, joins, indexes, and constraints.
- PostgreSQL transactions and isolation basics.
- Migrations and seed data.
- Repository/data-access boundaries.
- Redis use cases, expiration, and cache invalidation.

Begin with organizations, memberships, and clients. Design tenant ownership and authorization checks deliberately.

## Stage 3 — Web application foundation

**Outcome:** a usable application shell connected to the backend.

Study:
- Next.js routing and rendering model.
- Server and client components.
- Forms, validation, loading, and error states.
- API contracts and typed client integration.
- Accessibility and responsive interaction patterns.

Create the dashboard shell and client views only after the API and data model are understandable.

## Stage 4 — Identity and authorization

**Outcome:** secure sign-in and organization-scoped access.

Study:
- Authentication versus authorization.
- Sessions, tokens, and identity boundaries.
- Organizations, memberships, roles, and permissions.
- Server-side authorization and object-level access checks.
- Clerk and Auth.js trade-offs; select one production approach.
- Security testing for cross-tenant access.

Never treat a hidden UI control as an authorization boundary.

## Stage 5 — Core business workflows

**Outcome:** a connected client-to-project-to-invoice journey.

Build incrementally:
- Client and contact management.
- Proposals, line items, scope, and approval state.
- Project creation from accepted work.
- Tasks, milestones, and time entries.
- Expenses and billable costs.
- Invoice creation and status transitions.

Study domain modeling, state transitions, validation, transactions, audit history, and integration testing.

## Stage 6 — Payments and external integrations

**Outcome:** payment records reliably associated with invoices.

Study and implement:
- Stripe test-mode checkout/payment flow.
- Webhook signature verification.
- Idempotency and duplicate event handling.
- Payment status reconciliation.
- Refund and partial-payment modeling where required.
- Transactional email through Resend.

Never trust a browser redirect as proof that a payment succeeded.

## Stage 7 — Background work and reliable operations

**Outcome:** predictable notifications and asynchronous processing.

Study:
- Redis and BullMQ queues.
- Retries, backoff, dead-letter/error handling, and idempotent jobs.
- Scheduled work and notification preferences.
- Event contracts and outbox-style reliability where justified.
- RabbitMQ concepts and the criteria for introducing a message broker.

Use BullMQ for application jobs first. Add RabbitMQ only when the system has a concrete need for independent event consumers or service-level messaging.

## Stage 8 — AI assistance

**Outcome:** an assistant that can answer grounded questions and prepare useful work safely.

Study:
- Python and FastAPI service fundamentals.
- LLM API integration and structured outputs.
- Tool/function calling and schema validation.
- Retrieval from authorized business records.
- LangChain and LangGraph only where their abstractions help.
- Evaluation, prompt-injection boundaries, logging, cost, and latency.
- Human confirmation and auditability for consequential actions.

Start with read-only, narrowly scoped tools. Add write actions only with explicit permission checks and confirmation.

## Stage 9 — Cloud and infrastructure

**Outcome:** a repeatable deployment to AWS.

Study:
- Docker images, containers, networking, and compose-based local dependencies.
- AWS IAM, VPC, public/private subnets, routing, security groups, and NAT.
- Compute, storage, managed databases, secrets, and observability.
- Terraform state, modules, plans, and safe changes.
- Deployment environments, backups, and recovery.

Introduce cloud resources in response to application needs, not as a large up-front platform exercise.

## Stage 10 — Production readiness

**Outcome:** a system that can be deployed, observed, secured, and maintained.

Study and implement:
- CI checks and automated test execution.
- Deployment and rollback practices.
- Sentry error tracking and PostHog product analytics.
- Structured logs, metrics, and tracing fundamentals.
- Rate limiting, secure headers, dependency updates, and threat modeling.
- Database backup and restore verification.
- Performance testing and cost awareness.
- Operational runbooks and release notes.

## Completion standard for every stage

A stage is complete when:
- The user can explain the core concepts in their own words.
- Exercises and application tests pass.
- The feature works locally from a clean setup.
- Important failure paths have been considered.
- Documentation reflects the actual implementation.
- The work is committed in a coherent, reviewable change.

## Learning loop

**Explain → Exercise → Attempt → Test → Hint → Review → Apply to Lumina → Verify → Commit.**

Do not skip the learner's attempt. Prefer a hint or a focused question over providing a complete implementation.
