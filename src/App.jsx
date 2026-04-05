import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI, ALCHEMY_RPC_URL } from "./contractConfig";
import "./App.css";

function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCount();
  }, []);

  // -------------------------------------------------------
  // SKELETON 1: connectWallet
  // Concepts: window.ethereum, Web3Provider, signer, eth_requestAccounts
  // -------------------------------------------------------
  async function connectWallet() {
    try {
      setError(null);
      // TODO Step 1: Check if window.ethereum exists.
      //              If not, alert the user to install MetaMask and return early.

      // TODO Step 2: Create a Web3Provider by wrapping window.ethereum:
      //              new ethers.providers.Web3Provider(window.ethereum)

      // TODO Step 3: Trigger the MetaMask connection popup:
      //              await provider.send("eth_requestAccounts", [])

      // TODO Step 4: Get the signer — this represents the connected wallet:
      //              provider.getSigner()

      // TODO Step 5: Get the wallet address from the signer:
      //              await signer.getAddress()
      //              Save it to the walletAddress state.
    } catch (err) {
      setError("Failed to connect wallet: " + err.message);
    }
  }

  // -------------------------------------------------------
  // SKELETON 2: getCount
  // Concepts: JsonRpcProvider, read-only contract, BigNumber
  // -------------------------------------------------------
  async function getCount() {
    try {
      setError(null);
      // TODO Step 1: Create a read-only provider using Alchemy:
      //              new ethers.providers.JsonRpcProvider(ALCHEMY_RPC_URL)
      //              No wallet needed — reads are free (no gas).

      // TODO Step 2: Create a contract instance:
      //              new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider)

      // TODO Step 3: Call the view function:
      //              await contract.getCount()
      //              This returns a BigNumber — use .toNumber() to convert it.

      // TODO Step 4: Save the result to the count state.
    } catch (err) {
      setError("Failed to read count: " + err.message);
    }
  }

  // -------------------------------------------------------
  // SKELETON 3: increment
  // Concepts: signer, write transaction, tx.wait(), tx.hash
  // -------------------------------------------------------
  async function increment() {
    try {
      setError(null);
      // TODO Step 1: Check that walletAddress is not null.
      //              If the wallet isn't connected, alert the user and return early.

      // TODO Step 2: Set loading to true.

      // TODO Step 3: Create a Web3Provider using window.ethereum.
      //              For writes, we need MetaMask so the user can sign.

      // TODO Step 4: Get the signer from the provider.

      // TODO Step 5: Create a contract instance connected to the SIGNER (not provider).
      //              This is the key difference from getCount().
      //              new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer)

      // TODO Step 6: Call contract.increment()
      //              This triggers the MetaMask confirmation popup.
      //              It returns a transaction object — NOT a result value.

      // TODO Step 7: Save tx.hash to the txHash state (used for the Etherscan link).

      // TODO Step 8: Await tx.wait() — waits for the tx to be mined.

      // TODO Step 9: Call getCount() to refresh the displayed count.
    } catch (err) {
      setError("Transaction failed: " + err.message);
    } finally {
      // TODO Step 10: Set loading back to false.
    }
  }

  // Decrement — bonus exercise, same pattern as increment
  async function decrement() {
    // TODO: Exact same pattern as increment() above.
    //       Only one line changes — the contract function call.
    //       Replace contract.increment() with contract.decrement()
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          <span>⛓</span> OnChain Counter
        </h1>
        <p className="subtitle">A simple counter living on the Sepolia testnet</p>
      </header>

      <main className="main">
        <section className="card wallet-card">
          {walletAddress ? (
            <div className="wallet-connected">
              <span className="status-dot connected" />
              <span className="wallet-address">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </span>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={connectWallet}>
              Connect MetaMask
            </button>
          )}
        </section>

        <section className="card counter-card">
          <p className="count-label">Current Count</p>
          <p className="count-value">{count !== null ? count : "—"}</p>
          <div className="counter-actions">
            <button
              className="btn btn-secondary"
              onClick={decrement}
              disabled={loading || !walletAddress}
            >
              − Decrement
            </button>
            <button
              className="btn btn-primary"
              onClick={increment}
              disabled={loading || !walletAddress}
            >
              + Increment
            </button>
          </div>
          <button className="btn btn-ghost" onClick={getCount} disabled={loading}>
            ↻ Refresh Count
          </button>
        </section>

        {txHash && (
          <section className="card tx-card">
            <p className="tx-label">Last Transaction</p>
            <a
              className="tx-hash"
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {txHash.slice(0, 12)}...{txHash.slice(-8)} ↗
            </a>
          </section>
        )}

        {error && (
          <section className="card error-card">
            <p className="error-text">⚠ {error}</p>
          </section>
        )}

        {loading && (
          <p className="loading-text">Waiting for transaction confirmation...</p>
        )}
      </main>
    </div>
  );
}

export default App;
