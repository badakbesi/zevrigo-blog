---
judul: Zevrigo tokenomics summary v0.1
ringkasan: A 100 million ZVRG mining supply that tapers smoothly with every block, a 2 ZVRG tail reward forever, and a 10 million ZVRG genesis allocation split with on-chain time locks.
---
Zevrigo's supply parameters were set on 7 November 2026 and are part of the consensus rules. That means every node independently verifies the coin count at every block. No party can issue coins outside these rules.

## Parameters

| Parameter | Value |
|---|---|
| Unit | 1 ZVRG = 10^18 quanta, counted as an integer |
| Block time | 120 seconds, 262,800 blocks per year |
| Mining supply | 100,000,000 ZVRG |
| Genesis allocation | 10,000,000 ZVRG at block 0, outside the mining supply |
| Tail reward | 2 ZVRG per block, forever |
| Slow start | the first 10,080 blocks (about 14 days) |
| Block reward maturity | 100 blocks |
| Transaction fees | entirely to the miner, with no burning |

## Block reward

The base reward is computed from the remaining mining supply: `(100,000,000 ZVRG − already mined) / 2,274,842`, rounded down. The reward is never smaller than 2 ZVRG.

During the first 10,080 blocks, the reward ramps up gradually from nearly zero to full. The goal is to keep early miners from earning too much while the network is still quiet. The first full block reward is about 43.96 ZVRG, then decreases slightly with every block. There is no sudden *halving*.

## Supply schedule

| End of year | Mined | Total with genesis allocation |
|---|---|---|
| 1 | 10.71 million | 20.71 million |
| 2 | 20.45 million | 30.45 million |
| 5 | 43.75 million | 53.75 million |
| 10 | 68.43 million | 78.43 million |
| 20 | 90.06 million | 100.06 million |
| 50 | 107.66 million | 117.66 million |

Half of the mining supply is issued in about 6 years. The tail reward begins at block 7,034,557, around year 27.

## Why there's a tail reward

Once the mining supply is nearly exhausted, every block still issues exactly 2 ZVRG. This keeps miners paid, so the chain's security doesn't depend on transaction fees alone. As a result, the total supply has no hard cap. The increase stays at 525,600 ZVRG per year, so its percentage keeps shrinking, to about 0.4% by year 50.

## Genesis allocation

The 10,000,000 ZVRG genesis allocation is a single output at block 0. This is the source for pockets intended for early funding, liquidity, operations, and the creator's share. The split between categories for mainnet **has not been decided**. The eight pockets on the demo network are only an example.

The lock schedule for recipients is enforced by existing consensus rules, not a promise:

1. Any immediately liquid portion is sent as an ordinary output.
2. Each vesting stage is sent as a locked output (type 1) with its own unlock height.
3. Nodes reject any transaction that spends a locked output before its height is reached.

Once sent, those coins belong to the recipient and cannot be clawed back. Anyone can check the amount and unlock height of every locked output on the chain.

On the demo network, one month is planned to be sped up to 30 blocks, so vesting schedules can be tried out within a few hours. This feature is being worked on.

## What's absent

- There is no pre-allocated coin besides the genesis allocation. The public gets ZVRG by mining permissionlessly.
- There is no set price. Coins on the demo network have no value and are not sold.
- Crypto asset offerings in Indonesia are supervised by OJK. Any form of agreement will be reviewed by legal counsel first.

Full details are in the `docs/reference/tokenomik-v0.1.md` document in the [Zevrigo repository](https://github.com/badakbesi/zevrigo).
