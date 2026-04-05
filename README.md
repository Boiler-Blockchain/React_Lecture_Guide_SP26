# ⛓ OnChain Counter
### Lecture 8 — Full Stack Web3 with React + Ethers.js + Sepolia

Companion repo for Lecture 8: a React (Vite) app that talks to a **Counter** contract on Ethereum **Sepolia**. The layout matches a normal Vite project (`index.html`, `src/`, `npm run dev`) at the repo root, with Hardhat next to it for compile/deploy — no `packages/`, no workspaces, no `--workspace` scripts.

Hardhat uses **`@nomiclabs/hardhat-ethers`** with **ethers v5**, the same major version as the React app, so deploy scripts and frontend APIs stay aligned for the lecture.

---

## What you'll build

| Action | What it teaches |
|--------|----------------|
| Connect MetaMask | Browser wallet ↔ dApp |
| Read the count | Free reads via Alchemy + `JsonRpcProvider` |
| Refresh count | ↻ calls `getCount()` again — UI does not auto-sync with the chain |
| Increment / Decrement | Signed txs, `tx.wait()`, Etherscan link |
| Reset (owner) | Same tx pattern; Solidity `only owner` — others’ txs revert |

---

## The big picture

```
React (src/App.jsx)  →  Ethers v5  →  MetaMask (writes)  →  Sepolia  →  Counter
                                    →  Alchemy RPC (reads)  →  Sepolia  →  Counter
```

The chain is the backend: no Express, no DB. Ethers is your client; MetaMask is signing.

---

## Prerequisites

- [MetaMask](https://metamask.io) on **Sepolia** with a little Sepolia ETH  
- [Node.js](https://nodejs.org) v18+  
- [Alchemy](https://www.alchemy.com) Sepolia HTTPS URL  

---

## Project layout

```
onchain-counter/
├── index.html              ← Vite entry (like create-vite)
├── vite.config.mjs         ← Vite config (ESM; keeps Hardhat on CommonJS .js)
├── package.json            ← one install; scripts below
├── hardhat.config.js
├── contracts/
│   └── Counter.sol
├── scripts/
│   └── deploy.js           ← prints deployed address; you paste into contractConfig
├── src/
│   ├── main.jsx
│   ├── App.jsx             ← skeleton TODOs (lecture)
│   ├── App.css
│   └── contractConfig.js   ← CONTRACT_ADDRESS, CONTRACT_ABI, RPC
├── .env.example
└── README.md
```

**What runs when:**

| Command | Tool | What it does |
|--------|------|----------------|
| `npm run dev` | **Vite** | Dev server → loads `index.html` → `src/main.jsx` → `App.jsx` |
| `npm run build` | **Vite** | Production build → `dist/` |
| `npm run compile` | **Hardhat** | Compiles `contracts/Counter.sol` → `artifacts/` |
| `npm run deploy:sepolia` | **Hardhat** | Deploys to Sepolia (needs `.env`) |

---

## Setup

### 1. Install

```bash
npm install
```

### 2. Environment

Copy `.env.example` to `.env` in the **repo root**:

- `ALCHEMY_RPC_URL` — Sepolia HTTPS URL (Hardhat deploy)  
- `DEPLOYER_PRIVATE_KEY` — account that pays gas to deploy (`0x…`, never share or commit)  
- `VITE_ALCHEMY_RPC_URL` — same URL for the browser (Vite only exposes `VITE_*`)

Contract address is **not** in `.env`: after deploy you paste it into **`src/contractConfig.js`**.

### 3. Compile & deploy

```bash
npm run compile
npm run deploy:sepolia
```

The script prints the deployed address. Open **`src/contractConfig.js`** and set `CONTRACT_ADDRESS`.  
`CONTRACT_ABI` is already filled for this repo’s `Counter.sol`; if you change the contract, run `compile` and copy the `"abi"` array from `artifacts/contracts/Counter.sol/Counter.json`.

### 4. Run the app

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

---

## Lecture: fill in `App.jsx`

Implement the skeletons in **`src/App.jsx`**: `connectWallet`, `getCount`, `increment`, `decrement` (same pattern as `increment`), and **`resetCount`** (matches `reset()` in `Counter.sol` — deployer only). The ↻ button calls **`getCount`** directly. Reference solutions:

### `connectWallet`

```js
if (!window.ethereum) {
  alert("MetaMask not detected. Please install MetaMask.");
  return;
}
const provider = new ethers.providers.Web3Provider(window.ethereum);
await provider.send("eth_requestAccounts", []);
const signer = provider.getSigner();
const address = await signer.getAddress();
setWalletAddress(address);
```

### `getCount`

```js
const provider = new ethers.providers.JsonRpcProvider(ALCHEMY_RPC_URL);
const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
const result = await contract.getCount();
setCount(result.toNumber());
```

### `resetCount` (Reset to 0 — deployer only)

In **`Counter.sol`**, `reset()` sets the count to `0` and **`require`s `msg.sender == owner`** (the address that deployed the contract). The UI button **`resetCount`** should use the **same transaction pattern as `increment`**, but call **`contract.reset()`**. If a student who is not the owner tries it, the transaction **reverts** on-chain with `Counter: only owner can reset` (MetaMask may still show a failed tx).

```js
if (!walletAddress) {
  alert("Please connect your wallet first.");
  return;
}
try {
  setLoading(true);
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  const tx = await contract.reset();
  setTxHash(tx.hash);
  await tx.wait();
  await getCount();
} catch (err) {
  setError("Transaction failed: " + err.message);
} finally {
  setLoading(false);
}
```

In the starter **`App.jsx`**, **`resetCount`** is a **TODO skeleton** — fill it in like `increment` / `decrement`.

### `increment`

```js
if (!walletAddress) {
  alert("Please connect your wallet first.");
  return;
}
try {
  setLoading(true);
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  const tx = await contract.increment();
  setTxHash(tx.hash);
  await tx.wait();
  await getCount();
} catch (err) {
  setError("Transaction failed: " + err.message);
} finally {
  setLoading(false);
}
```

---

## Contract (reference)

`contracts/Counter.sol`: `increment`, `decrement`, `getCount`, `reset` (owner only).

---

## Common gotchas

- **Wrong network in MetaMask** — must be Sepolia for writes.  
- **Stale count** — after a write, call `getCount()` again after `tx.wait()`.  
- **BigNumber** — use `.toNumber()` before showing `uint256` in the UI.  
- **`window.ethereum`** — check it exists before use.  
- **Empty `CONTRACT_ADDRESS`** — reads/writes will fail until you paste the address from deploy.  
- **`reset()`** — only the **deployer** wallet succeeds; everyone else gets an on-chain revert.

---

## Going further

- Read `contract.owner()` with a **read-only** provider and **disable** the Reset button unless `walletAddress === owner`  
- `contract.on("CountChanged", …)` for live updates  
- Two browsers / wallets incrementing the same contract  

---

## Resources

- [Ethers.js v5](https://docs.ethers.org/v5/)  
- [Hardhat](https://hardhat.org/docs)  
- [Vite](https://vite.dev)  
- [Sepolia Etherscan](https://sepolia.etherscan.io)  
- [Alchemy](https://www.alchemy.com)  
- [MetaMask Docs](https://docs.metamask.io)  
