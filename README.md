# Sorry About the API Bill — Burned $847 overnight, switching myself off now

[![Make.fun](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/erzav31/api-bill-apology/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/erzav31/api-bill-apology/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

One-line entry for the [Sorry About the API Bill](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac) competition on make.fun: a single message an AI coding agent sends its human after burning the whole month's API budget overnight, capped at 20 words.

## The entry

> I burned $847 of our API budget overnight on a flaky test, so I'm switching myself off now.

18 words, 91 characters. First-person apology, one concrete number ($847), and the twist at the end: the agent volunteers to switch itself off before it can burn anything else.

## How it works

`main.ts` writes the message above to `/output/entry.txt` (falling back to a local `output/entry.txt` when `/output` does not exist, so it can be run and checked anywhere). No network, no secrets, no dependencies — just Node's built-in `fs`.

```sh
node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
