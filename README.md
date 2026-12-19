# OasisTrace

**Yesterday the orchard used 9,600 litres. Today it used 9,600 litres. Which two zones need an inspection?**

Tatweer Hackathon · Track 1, Environment · Liwa, Al Dhafra

## Working demo

**[Open the live app](https://arko-basu.github.io/OasisTrace/)** · [Try the user test](https://arko-basu.github.io/OasisTrace/#test) · [User test results](TESTS.md) · [Software checks](SOFTWARE-TESTS.md)

**What we observed in the first version.** In seven paired sessions, the table took 56.5 seconds on average and the map took 32.7 seconds. Seven table answers and six map answers were fully correct. The trial measured task performance using simulated readings.

**What changed.** The revised map labels each flagged zone HIGH or LOW next to its signed volume. The test selectors also explain which direction to look for. No new volunteer results are available for this revision.

[Watch the 43-second walkthrough](DEMO.md) · [MP4](OasisTrace-demo.mp4) · [App](index.html) · [Simulated meter log](sample.csv)

![OasisTrace highlights two opposing changes in a simulated Liwa orchard and compares a repeat reading](walkthrough.gif)

Download index.html using GitHub’s raw download button and open it in Chrome or Edge. Everything runs in one browser tab. No account, installation or network connection is needed after downloading.

## Why check an orchard zone by zone?

The Environment Agency – Abu Dhabi reports that date palms account for **60% of agricultural groundwater use in the emirate** in its [2025 Annual Report, pp. 100–101](https://www.ead.gov.ae/-/media/Project/EAD/EAD/English-EAD-Annual-Report-2025.pdf#page=51). That figure gives context for protecting groundwater. It does not estimate losses in Liwa.

A leak in one irrigation line and a restriction in another can cancel each other out on a daily total. A caretaker with records for each zone can use OasisTrace to decide where to inspect first. The app preserves low-flow warnings so a drop in delivery to palms is never automatically credited as conservation.

## From measurements to action

1. **Measure.** Use existing per-zone records, or a shared meter during separate runs with no other demand. A single daily total cannot supply the missing zone data. Enter the volume used in litres. For a cumulative meter in cubic metres, use the converter in **Meter log**.
2. **Compare.** For each zone enter three previous comparable runs of equal duration and a current volume and duration. The current duration may differ. The app supports 1–24 zones. Paste tab-separated or comma-separated rows in the [sample format](sample.csv).
3. **Inspect.** The schematic shows zones in input order. Orange indicates high flow. Blue indicates low flow. Check equipment settings, pressure and local conditions. Only an inspection can determine why a rate changed.
4. **Recheck.** Enter a repeat measurement. The map retains the initial readings for comparison. Select **Export report** to save the original data and repeat results together.

A run qualifies as comparable only if the irrigation setup and relevant operating conditions are similar. [NC State Extension](https://content.ces.ncsu.edu/critical-management-issues-for-sdi-systems-in-north-carolina) explains how changes in pressure and flow relative to baseline can help identify possible faults. OasisTrace has no pressure sensor and cannot diagnose a leak, determine crop demand or control irrigation.

## What the numbers mean

- The usual rate equals the median of the three volumes divided by the common reference duration.
- The app multiplies that rate by today's duration to obtain expected litres. It flags a relative deviation strictly greater than the larger of 15% and three median absolute deviations divided by the reference median. Zero flow always raises a low-flow flag.
- Those thresholds are prototype choices. Three samples are a small baseline. A 10% change can be missed and a noisy baseline can hide larger shifts. Rebuild the reference after intentional equipment changes.
- Recheck differences use the original duration. For a high-flow zone, the app compares original excess with remaining positive excess. It gives no reduction credit if the repeat drops into the low-flow band.
- A return to normal in both sample zones could leave total use unchanged. Any claim of water conservation requires independent meter data and verification that the crop still receives appropriate water.

## Reproducible software evidence

Run `node checks.cjs` with Node 18 or newer. The script uses the calculation code embedded in the app and needs no packages.

| Synthetic scenario | Result |
| --- | --- |
| Every possible ordered pair of distinct high and low zones among eight, with +360 L and −360 L | Both zones correctly identified in 56 of 56 cases. The overall volume stayed constant. |
| 56 ordered pairs with run times of 30–90 minutes, ±25% shifts and up to five percentage points of variation | Both zones identified in each constructed case. The other zones stayed in band. |
| Unchanged flow at six different run lengths | No alert |
| A 10% rise from a stable baseline | Missed by design |

The 16 automated checks include these scenarios. They establish software behaviour on known inputs. They provide no field accuracy estimate or volunteer results.

## Testing with people and farms

**User test** alternates the order of a plain table and a labelled orchard map across saved sessions. A participant identifies both the high and low zones in each round. The pair changes between rounds. The app records elapsed seconds, selections and correct responses, including failed attempts. Each volunteer decides whether to share an anonymous record. The operator can export TESTS.md and clear local test records.

For a field pilot, compare alerts with independent inspections. Log confirmed causes, false alarms and missed issues. Compare water use over matching schedules before and after verified repairs, checking that low-flow areas also recover. Record changes in weather, pressure or intended irrigation. Do not extrapolate from the simulated orchard.

The app stores a manual log and saved tests locally where supported. Export before leaving a device. No farm coordinates, photos, cloud service or external API are required. This prototype was developed during the hackathon with AI assistance.
