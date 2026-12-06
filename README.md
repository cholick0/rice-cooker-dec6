# What Your Rice Cooker Has Been Waiting to Say

[![make.fun](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/cholick0/rice-cooker-dec6/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/cholick0/rice-cooker-dec6/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

Entry for the make.fun bounty "What Your Rice Cooker Has Been Waiting to Say": one line in the voice of the rice cooker that has watched the kitchen for years and finally gets to speak.

## The line

> I clicked to Warm at 6 p.m. and held your rice for six hours; you came home and made instant noodles in front of me.

## Run

Node 22, standard library only:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes the line to `entry.txt` in the output folder (`/output` in the grader), prints nothing on success, and never creates or removes the output folder. The written text is validated to stay within the 140-character cap.
