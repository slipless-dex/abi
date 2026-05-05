export const PERP_ENGINE_ABI = [
  {
    type: "function", name: "positions", stateMutability: "view",
    inputs: [
      { name: "account", type: "address" },
      { name: "marketId", type: "bytes32" },
    ],
    outputs: [{
      type: "tuple",
      components: [
        { name: "size", type: "int256" },
        { name: "entryPrice", type: "uint256" },
        { name: "fundingSnapshot", type: "int256" },
        { name: "margin", type: "uint256" },
      ],
    }],
  },
  {
    type: "function", name: "markets", stateMutability: "view",
    inputs: [{ name: "marketId", type: "bytes32" }],
    outputs: [{
      type: "tuple",
      components: [
        { name: "id", type: "bytes32" },
        { name: "priceScale", type: "uint256" },
        { name: "sizeScale", type: "uint256" },
        { name: "maxLeverage", type: "uint256" },
        { name: "imf", type: "uint256" },
        { name: "mmf", type: "uint256" },
        { name: "cumulativeFunding", type: "int256" },
        { name: "halted", type: "bool" },
      ],
    }],
  },
  {
    type: "function", name: "collateral", stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "event", name: "Settled",
    inputs: [
      { name: "marketId", type: "bytes32", indexed: true },
      { name: "taker", type: "address", indexed: true },
      { name: "dSize", type: "int256", indexed: false },
      { name: "fillPrice", type: "uint256", indexed: false },
    ],
  },
] as const;
