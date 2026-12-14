# Knowledge capture: from a decision to an automated step

Operational knowledge moves through four stages. Each stage is a file, so nothing lives only in someone's head or in chat history.

```mermaid
flowchart LR
    A["Decision or incident<br/>(chat, run log)"] --> B["Lessons log entry<br/>(per seat)"]
    B --> C["Locked rule file<br/>(one source of truth)"]
    C --> D["Code gate + regression test<br/>(stable CLI)"]
    D --> E["Automated step<br/>in every run"]
```

| Stage | Count today | Example |
|---|---|---|
| Lessons logs | 12 department logs + a central log (668 lines) | "Job descriptions contain words like restricted; check warnings on page chrome only" |
| Locked rule files | 283 (incl. department cards) | Platform pace and warnings; decision rights; product gate |
| Code gates with tests | 29-module stable CLI, 10 regression test files, 53-check harness | Warning-stop detector, dedupe key, title/domain gate |

## Rules that keep it clean
- One source of truth per topic; a superseded rule keeps a banner pointing to its replacement.
- A copy-only backup with a manifest before any rule edit.
- One-off scripts that proved useful are consolidated into the stable CLI with a test, so the next run does not re-invent them.
