# Measuring operator productivity

The question is not "how much did the agents do" but "how much human time does each outcome cost, and is that falling".

## Metrics

| Metric | How it is computed | Current value |
|---|---|---|
| Automation rate | Decisions resolved by rules with no human time / all decisions | 91% (16,481 / 18,021) |
| Human-touch rate | Items parked for a human / all decisions | 1.3% (229 / 18,021) |
| Hours removed (estimate) | Sum over tasks of volume x manual minutes / 60 | ~440 h in ~16 weeks (~28 h/week) |
| Run reliability | Runs by result code in the run log | 2,958 runs logged since mid-October |
| Lane ROI decision | Wedge metric versus target, reviewed weekly | Outreach lane shut down at a reply rate under 3% |

## Baseline formula

Annual hours = tasks per month x minutes each x 12 / 60. Measured before a seat is built, re-measured after it runs.

## Daily and weekly cadence
- **Daily:** one scoreboard line per lane; unknown values print as "unknown", never a guess.
- **Weekly:** retro, lessons promoted into rules, scale / adjust / shut down by the wedge metric.
- **On incident:** a short blameless root-cause note, a code fix with a regression test.

Detailed derivations: [METRICS.md](METRICS.md).
