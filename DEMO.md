# The 9,600-litre puzzle

**[Open the live app](https://arko-basu.github.io/OasisTrace/)** · [Try the user test](https://arko-basu.github.io/OasisTrace/#test) · [User test results](TESTS.md) · [Software checks](SOFTWARE-TESTS.md)

**Original test.** In seven paired sessions, the table took 56.5 seconds on average and the map took 32.7 seconds. Seven table answers and six map answers were fully correct. The trial measured task performance using simulated readings.

**Two changes. One unchanged farm total.** This 43-second recording uses screenshots of the working app and simulated measurements.

**Try the update.** Look for HIGH +360 L and LOW −360 L in the sample. Both labels remain visible without relying on colour. The recording below shows the original interface.

![OasisTrace shows the two flagged zones, their opposite deviations, and a simulated repeat measurement](walkthrough.gif)

[Open the MP4](OasisTrace-demo.mp4) · [App source and download](index.html) · [Sample data](sample.csv) · [Method and checks](README.md)

## Try the demo

1. Download index.html using GitHub's raw download button. Open it in a browser. If a prior log is visible, select **Try sample**.
2. The eight zones add up to 9,600 L. **P06** is 360 L high, from 20 to 26 L/min. **P03** is 360 L low, from 24 to 18 L/min. Select each to review the possible causes.
3. Select **P06 → Simulate a recheck**. Enter **600 L in 30 min**. Select **Compare flow**. The new rate is 20 L/min, equivalent to 360 L less excess during the original hour. This is a hypothetical change in one zone. Restoring delivery to P03 could offset it.
4. Try a repeat of **300 L in 30 min** instead. The new flow is too low. The app gives no conservation credit for a shortfall.
5. **Export report** saves the original and repeat readings. **Meter log → Fill with sample** opens an editable example. **User test** measures how quickly a volunteer can identify both changes.

## What would a real test prove?

An orchard manager could compare the findings with an independent inspection. A volunteer can test whether the map makes a problem easier to spot. Only verified measurements after a real repair can support a field impact claim.
