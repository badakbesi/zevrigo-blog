---
judul: Tokenomics
ringkasan: Mining supply, the block reward formula, the tail reward, and Zevrigo's genesis allocation.
---
Zevrigo's supply parameters are part of the consensus rules — every node independently verifies the coin count at every block. No party can issue coins outside these rules.

## Parameters

| Parameter | Value |
|---|---|
| Unit | 1 ZVRG = 10^18 quanta (`u128`, no floating point) |
| Mining supply (`S`) | 100,000,000 ZVRG |
| Genesis allocation (`G`) | 10,000,000 ZVRG (`S` / 10), a single output at block 0, outside `S` |
| Decay constant (`D`) | 2,274,842 |
| Tail reward (`T`) | 2 ZVRG per block, forever |
| Slow start | the first 10,080 blocks (about 14 days) |
| Coinbase maturity | 100 blocks (also applies to `G`) |
| Transaction fees | 100% to the miner, with no burning |

## Block reward formula

With `M` = total mined before the block being computed (`G` is not counted):

```
base(M) = max((S − M) / D, T)     // integer division, rounded down
```

For height `1 ≤ h < 10,080`: `subsidy = base(M) × h / 10,080`. For `h ≥ 10,080`: `subsidy = base(M)`. The first full block reward is about 43.96 ZVRG, decreasing smoothly with every block — there is no sudden *halving*.

## Supply schedule

| End of year | Mined | Total circulating (with `G`) |
|---|---|---|
| 1 | 10.71 million | 20.71 million |
| 2 | 20.45 million | 30.45 million |
| 5 | 43.75 million | 53.75 million |
| 10 | 68.43 million | 78.43 million |
| 20 | 90.06 million | 100.06 million |
| 50 | 107.66 million | 117.66 million |

Half of `S` is mined in about 6 years. The tail reward begins at block 7,034,557 (around year 27).

## Why there's a tail reward

Once `(S − M) / D` drops to 2 ZVRG, every block still issues exactly 2 ZVRG forever — miners stay paid, so the chain's security doesn't depend on transaction fees alone. As a result, the total supply has no hard cap, but the increase stays constant (525,600 ZVRG/year), so its percentage keeps shrinking (about 0.4% by year 50).

## Genesis allocation

`G` is a single output to the creator's key at block 0. Consensus does **not** automatically lock `G` — it can be spent starting at block 100 (ordinary coinbase maturity). All early funding (pre-seed, seed, private sale, genesis contributors, liquidity, operations, creator's share) is drawn from `G`, with a lock schedule **enforced via time-locked type-1 outputs** on chain, not just a promise:

1. The immediately liquid portion → an ordinary type-0 output.
2. Each vesting stage → a type-1 output with a specific `lock_height`.
3. Nodes reject any transaction that spends a locked output before `lock_height` is reached.

Anyone can check the amount and unlock height of every locked output directly on chain via `scan_utxos` — see [RPC API](/docs/rpc-api/). The split between recipient categories for mainnet has not been decided; the eight pockets used on the demo network are just an example to try out the mechanism.

## What's absent

- There is no pre-allocated coin besides `G`. The public gets ZVRG by mining permissionlessly.
- There is no set price for demo network coins.
- Crypto asset offerings to investors in Indonesia are supervised by OJK; any form of agreement is reviewed by legal counsel first.
