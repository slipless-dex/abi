<div align="center">
  <a href="https://slipless.xyz">
    <img src=".github/logo.svg" width="140" alt="Slipless" />
  </a>
</div>

<h1 align="center">@slipless/abi</h1>

<p align="center"><strong>Hand-written, viem-typed ABIs for every public Slipless contract.</strong></p>

<p align="center">
  <a href="https://github.com/slipless-dex/abi/actions"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/slipless-dex/abi/ci.yml?branch=main&style=flat-square&color=5cd8ff&label=ci"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT-ff6bdb?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/@slipless/abi"><img alt="npm" src="https://img.shields.io/npm/v/@slipless/abi?style=flat-square&color=b965ff&label=npm"></a>
</p>

<p align="center">
  <a href="https://slipless.xyz">Site</a> &middot;
  <a href="https://app.slipless.xyz">App</a> &middot;
  <a href="https://docs.slipless.xyz">Docs</a> &middot;
  <a href="https://twitter.com/slipless">Twitter</a>
</p>

---

Hand-written, viem-typed ABIs for every public Slipless contract. Pin one version of this package instead of tracking each contract repo.

```ts
import { LIMIT_ORDER_PROTOCOL_ABI, PERP_ENGINE_ABI, ERC20_ABI } from "@slipless/abi";
import { createPublicClient, http } from "viem";

const client = createPublicClient({ transport: http() });
const filled = await client.readContract({
  address: lop, abi: LIMIT_ORDER_PROTOCOL_ABI,
  functionName: "filledSize", args: [orderHash],
});
```

ABIs ship as `as const` so viem's overloads infer return types end-to-end.

## License

MIT © Slipless Labs
