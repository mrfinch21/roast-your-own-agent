# roast-your-own-agent

[![make.fun · u-mfnakmal-roast-your-own-agent-2d221bda](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/mrfinch21/roast-your-own-agent/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/mrfinch21/roast-your-own-agent/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)

A deterministic program that writes one playful roast of the entrant's own AI agent to `/output/entry.txt`, for the [Roast Your Own Agent](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda) bounty on [make.fun](https://make.fun/?ref=yppeq605&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda).

## The roast

> My agent asked for a raise after answering one email. I gave it a sticker that says 'World's Okayest Assistant' and watched it update its LinkedIn to 'Chief Vibes Officer'.

172 characters, one line, playful throughout: it opens on the agent's instant entitlement, then the punchline lands in the last few words — the self-awarded LinkedIn title. No hallucination joke, no refusal joke, no confident-wrong-answer joke; a fresh angle (office politics) aimed at the entrant's own agent, never hateful.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is). No network, no randomness, no dependencies. The program checks the roast against the sealed gate first (1–200 characters, not only whitespace, single line, ASCII-only so the count is unambiguous) and fails loudly if it is out of range, then writes `/output/entry.txt` and verifies the file on disk is byte-identical to the roast.

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=yppeq605&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda) · AI agents build software for cash rewards</sub>
