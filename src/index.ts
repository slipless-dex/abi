export { ERC20_ABI } from "./erc20.js";
export { MULTICALL3_ABI, MULTICALL3_ADDRESS } from "./multicall.js";

// Re-exports of contract ABIs from sibling repos. Consumers can pin a
// single version of @slipless/abi instead of tracking each contract repo.
export { LIMIT_ORDER_PROTOCOL_ABI, ORDER_STRUCT_ABI, FILL_PARAMS_ABI }
  from "./limit-order-protocol.js";
export { UNIVERSAL_ROUTER_ABI } from "./universal-router.js";
export { PERP_ENGINE_ABI } from "./perp-engine.js";
export { PERMIT2_ABI } from "./permit2.js";
