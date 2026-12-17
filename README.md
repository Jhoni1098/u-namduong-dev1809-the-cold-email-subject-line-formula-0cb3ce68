# The Cold-Email Subject Line Formula

[![Make.fun](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/Jhoni1098/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/Jhoni1098/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)

A reusable fill-in cold-email subject line formula plus one filled example, under 40 words total. The formula names the recipient, an observed flaw, their company, and the estimated loss per period, then offers the fix. The example follows the formula exactly.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. Set `OUTPUT_PATH` to write somewhere else for local testing:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Node 22.18 or later runs the TypeScript directly. No dependencies, no network, deterministic output. The program validates the character limit, word limit, slot count, and format before writing.
