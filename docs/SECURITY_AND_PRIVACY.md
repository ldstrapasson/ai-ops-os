# Security and privacy

| Control | How it works here |
|---|---|
| **Secrets** | Credentials live only in a vault or as environment variables injected at run time. They are never written to files, logs, prompts or chat. Sensitive personal values go through a secure form, never through chat. |
| **Approval gates** | Every outbound message, payment, credential use and first-time publication is a Type 1 decision: the human approves the exact text. |
| **Least privilege by lane** | Each seat has an explicit "does not own" list; only one seat may send on a given channel. |
| **Fail closed** | Missing data parks the item; the system never guesses an answer on a form or in a message. |
| **Redaction before publishing** | A written checklist and an automated scan block any contact detail, credential, price, third-party name or activity volume. See [../REDACTION_CHECKLIST.md](../REDACTION_CHECKLIST.md). |
| **Platform safety** | Session lock, daily budget, human pace, and a hard stop on any platform warning. |
| **Audit trail** | Every decision and every run is a row in an append-only file with a fixed vocabulary. |

## Pattern: privacy triage gate (from separate private work)

Before any content reaches a cloud model, a triage step classifies it. Sensitive content stays on the device and is processed by a local model; only non-sensitive content goes to retrieval and the cloud model. Retrieval is tenant-scoped (pgvector, with row-level security in Postgres), and the model can only propose a change: a human confirms before anything is written.
