/**
 * Mirror of @slipless/limit-order-protocol/ts/src/abi.ts. We duplicate
 * here so that consumers don't have to depend on the contract repo just
 * to call the protocol — @slipless/abi is the single read-side anchor.
 */

export const ORDER_STRUCT_ABI = [
  { name: "trader", type: "address" },
  { name: "marketId", type: "bytes32" },
  { name: "price", type: "uint256" },
  { name: "size", type: "uint256" },
  { name: "triggerPrice", type: "uint256" },
  { name: "expiry", type: "uint256" },
  { name: "salt", type: "uint256" },
  { name: "predicate", type: "bytes" },
] as const;

export const FILL_PARAMS_ABI = [
  { name: "order", type: "tuple", components: ORDER_STRUCT_ABI },
  { name: "signature", type: "bytes" },
  { name: "fillSize", type: "uint256" },
  { name: "fillPrice", type: "uint256" },
  { name: "taker", type: "address" },
  { name: "preInteraction", type: "bytes" },
  { name: "postInteraction", type: "bytes" },
] as const;

export const LIMIT_ORDER_PROTOCOL_ABI = [
  {
    type: "function", name: "fill", stateMutability: "nonpayable",
    inputs: [{ name: "p", type: "tuple", components: FILL_PARAMS_ABI }],
    outputs: [{ name: "orderHash", type: "bytes32" }],
  },
  {
    type: "function", name: "cancelOrder", stateMutability: "nonpayable",
    inputs: [{ name: "order", type: "tuple", components: ORDER_STRUCT_ABI }],
    outputs: [],
  },
  {
    type: "function", name: "advanceEpoch", stateMutability: "nonpayable",
    inputs: [], outputs: [],
  },
  {
    type: "function", name: "filledSize", stateMutability: "view",
    inputs: [{ name: "orderHash", type: "bytes32" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "event", name: "OrderFilled",
    inputs: [
      { name: "orderHash", type: "bytes32", indexed: true },
      { name: "fillSize", type: "uint256", indexed: false },
      { name: "fillPrice", type: "uint256", indexed: false },
    ],
  },
] as const;
