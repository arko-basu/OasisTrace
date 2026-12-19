# What a single farm total misses

**Question.** Can an orchard manager spot an unusual distribution of water when the meter total looks exactly right?

## Test design

The eight zones in [sample.csv](sample.csv) have a combined reference volume of 9,600 L. The test starts each zone at its third reference reading. All runs last 60 minutes. One zone gets an increase and another gets an equal decrease. The 8 possible high zones and 7 remaining low zones give 56 different assignments at each of seven sizes. These are constructed inputs. None came from an actual farm.

The comparison rule that looks only at the total raises an alarm if today's total differs from the expected total by any amount. It cannot see offsetting changes. The zone-level rule uses each zone's own historical rate. This is a deliberately difficult scenario for the total-only rule, and it says nothing about how frequently these events occur.

## Results for all 392 cases

| Change in each affected zone | Both zones found | One found | Neither found | Total-only alerts |
| ---: | ---: | ---: | ---: | ---: |
| 60 L | 0 | 0 | 56 | 0 |
| 120 L | 0 | 0 | 56 | 0 |
| 150 L | 0 | 14 | 42 | 0 |
| 180 L | 6 | 30 | 20 | 0 |
| 210 L | 42 | 14 | 0 | 0 |
| 240 L | 56 | 0 | 0 | 0 |
| 360 L | 56 | 0 | 0 | 0 |

For changes of 240 L or 360 L the map found both zones in every assignment. For changes of 120 L it missed every pair. The default threshold requires a change greater than 15% on these stable reference readings. A 180 L change equals exactly 15% of 1,200 L, so that particular zone stays inside the alert band.

## What a grower could verify

In the sample, P06 rises from 20 to 26 L/min. A repeat reading of 600 L in 30 minutes corresponds to 20 L/min again. That would remove 360 L of excess at the original one-hour duration in that zone. P03 would need 360 L more to return to baseline. The combined volume could therefore remain unchanged. A repeat of 300 L in 30 minutes in P06 triggers a low-flow warning and receives zero conservation credit.

These checks demonstrate where to inspect. An independent inspection and matched meter readings would be needed to measure a repair's environmental benefit.

## Reproduce

Run `node checks.cjs` and `node scenarios.cjs` with Node 18 or later. The scripts load the same engine used by the browser. [Try the separate volunteer exercise](https://arko-basu.github.io/OasisTrace/#test) to compare a table and a map. The automated checks below do not measure human performance.

### Automated check log

```text
PASS unchanged 9,600 L totals hide 360 L in both directions
PASS high flow at P06 and low flow at P03
PASS longer and shorter watering schedules with identical rates
PASS a single historical outlier does not change two matching baselines
PASS changes at exactly 15% stay in band
PASS a variable history broadens the threshold
PASS zero flow is flagged even with a noisy baseline
PASS duration-normalised recheck and residual excess
PASS no credit for starving a zone or rechecking an originally low one
PASS invalid durations and negative volumes rejected
PASS round trip with CSV and tab-delimited rows
PASS blank cells, duplicate zones, invalid codes and too many rows rejected
PASS all 56 assignments of equal and opposite changes with the same farm total
PASS stress test with 56 mixed-duration cases and bounded variation
PASS known limitation, a 10% shift is missed at the 15% floor
PASS Flagged zones have visible direction labels and signed differences
16 checks passed. Synthetic cases only.
Injected offset in L | Both found | Only one found | Neither found | Total-only alarms
60 | 0 | 0 | 56 | 0
120 | 0 | 0 | 56 | 0
150 | 0 | 14 | 42 | 0
180 | 6 | 30 | 20 | 0
210 | 42 | 14 | 0 | 0
240 | 56 | 0 | 0 | 0
360 | 56 | 0 | 0 | 0
392 simulated comparisons and three recheck assertions passed.
```
