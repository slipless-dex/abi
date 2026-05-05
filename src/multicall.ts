/**
 * Multicall3 ABI. Used by every Slipless data fetcher to batch up to 1000
 * read calls into a single RPC roundtrip.
 */
export const MULTICALL3_ABI = [
  {
    type: "function", name: "aggregate3", stateMutability: "payable",
    inputs: [{
      name: "calls", type: "tuple[]",
      components: [
        { name: "target", type: "address" },
        { name: "allowFailure", type: "bool" },
        { name: "callData", type: "bytes" },
      ],
    }],
    outputs: [{
      name: "returnData", type: "tuple[]",
      components: [
        { name: "success", type: "bool" },
        { name: "returnData", type: "bytes" },
      ],
    }],
  },
  {
    type: "function", name: "getBlockNumber", stateMutability: "view",
    inputs: [], outputs: [{ type: "uint256" }],
  },
  {
    type: "function", name: "getEthBalance", stateMutability: "view",
    inputs: [{ name: "addr", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
] as const;

/** Mainnet/most chains: 0xcA11bde05977b3631167028862bE2a173976CA11 */
export const MULTICALL3_ADDRESS = "0xcA11bde05977b3631167028862bE2a173976CA11" as const;
