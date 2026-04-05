// Paste your deployed contract address (printed by `npm run deploy:sepolia`).
export const CONTRACT_ADDRESS = "";

// ABI for this repo's Counter.sol. If you edit the Solidity, run `npm run compile`
// and copy the "abi" array from artifacts/contracts/Counter.sol/Counter.json.
export const CONTRACT_ABI = [
  
];

// Sepolia RPC for read-only calls (JsonRpcProvider). Set in .env — see .env.example.
export const ALCHEMY_RPC_URL =
  import.meta.env.VITE_ALCHEMY_RPC_URL ||
  "https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY_HERE";
