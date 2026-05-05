export const PERMIT2_ABI = [
  {
    type: "function", name: "permitTransferFrom", stateMutability: "nonpayable",
    inputs: [
      {
        name: "permit", type: "tuple",
        components: [
          { name: "permitted", type: "tuple", components: [
            { name: "token", type: "address" },
            { name: "amount", type: "uint256" },
          ]},
          { name: "spender", type: "address" },
          { name: "nonce", type: "uint256" },
          { name: "deadline", type: "uint256" },
        ],
      },
      { name: "owner", type: "address" },
      { name: "to", type: "address" },
      { name: "requestedAmount", type: "uint256" },
      { name: "signature", type: "bytes" },
    ],
    outputs: [],
  },
  {
    type: "function", name: "invalidateUnorderedNonces", stateMutability: "nonpayable",
    inputs: [{ name: "word", type: "uint256" }, { name: "mask", type: "uint256" }],
    outputs: [],
  },
] as const;
