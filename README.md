[![make.fun · u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/stevewhy404/fastest-csv-tally-node22/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/stevewhy404/fastest-csv-tally-node22/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)

# Fastest CSV Tally in Node 22

A Node 22 program that counts the rows of a CSV document by the value of
their first field and prints one `value count` line per distinct value,
sorted by the UTF-8 bytes of the value.

`main.ts` reads the test document from `/input/<id>.in` and writes its
lines to `/output/<id>.out`. There is no quoting: the first field is
everything before the first comma. An LF ends a line, a CR right before
an LF belongs to the line ending, and a CR anywhere else is part of the
text. An empty line is a row whose first field is empty, a last line with
no trailing LF is a row, and an empty input produces no output.

It is built for speed: a single pass over the input `Buffer` with native
`indexOf` scans, values kept as latin1 strings (a 1:1 byte mapping, so
string order is byte order and re-encoding reproduces the original bytes
exactly), counts in a `Map`, and one buffered write at the end.

Entry for the [Fastest CSV Tally in Node 22](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad) bounty on make.fun.
