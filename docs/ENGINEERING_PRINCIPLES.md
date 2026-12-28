# Lumina — Engineering Principles

These principles guide technical decisions. They are constraints and decision aids, not a mandate to use every technology listed in the README.

## 1. Start with a modular monolith

Keep the core business application in one deployable backend initially. Organize code around explicit business capabilities and keep dependencies between modules deliberate.

Do not split services to imitate large-scale architecture. A separate service is justified by a real boundary, operational need, or independently evolving workload.

## 2. Make domain behavior explicit

Represent business concepts and state transitions clearly. Avoid hiding important rules in controllers, UI components, ORM callbacks, or external-provider assumptions.

A proposal acceptance, project creation, invoice issuance, and payment reconciliation should each have defined preconditions and outcomes.

## 3. Protect tenant boundaries everywhere

Organization-scoped data must be authorized on the server. Every query and command involving tenant-owned resources must enforce the caller's access. Test attempts to access another organization's records.

Authentication identifies the caller; authorization decides what the caller may do.

## 4. Treat money and time carefully

- Use decimal-safe representations for monetary values; never rely on binary floating-point arithmetic for financial calculations.
- Store an explicit currency with monetary amounts.
- Define rounding behavior and calculation rules.
- Store timestamps consistently and present them in the user's intended timezone.
- Keep invoice, payment, refund, and balance semantics explicit.

## 5. Design for retries and partial failure

External APIs, webhooks, queues, and networks can fail or deliver duplicate events. Use idempotency keys or equivalent deduplication, bounded retries, clear failure states, and reconciliation paths.

A successful browser redirect is not proof of a successful payment. A webhook handler must verify authenticity and safely handle re-delivery.

## 6. Keep AI inside the authorization model

AI tools must call application services that enforce normal permissions. Do not give a model direct unrestricted database access or treat model-generated arguments as trusted.

Separate read-only capabilities from write capabilities. Require appropriate human approval for consequential actions. Distinguish source data from generated interpretation.

## 7. Prefer boring, observable technology

Choose tools that the team can understand, test, operate, and replace. Add infrastructure only when it solves a demonstrated problem.

Logs should help explain failures without leaking secrets or unnecessary personal data. Important background work and integration events should be traceable.

## 8. Test behavior at the right boundaries

Use focused unit tests for domain rules, integration tests for persistence and external boundaries, and end-to-end tests for critical user journeys.

Prioritize tests for:
- Tenant isolation and permissions.
- State transitions and validation.
- Monetary calculations.
- Duplicate webhooks and retries.
- Partial failure and recovery.
- AI tool authorization and confirmation.

## 9. Keep the development loop reproducible

A new checkout should have documented prerequisites and commands. Configuration belongs in version control when safe; secrets and machine-specific state do not.

Formatting, linting, type-checking, tests, and builds should have predictable commands and be automated in CI when appropriate.

## 10. Make trade-offs visible

For decisions that materially affect architecture, security, data, or operations, record:
- Context and problem.
- Decision.
- Alternatives considered.
- Consequences and follow-up conditions.

Prefer a small Architecture Decision Record over relying on memory or unexplained conventions.
