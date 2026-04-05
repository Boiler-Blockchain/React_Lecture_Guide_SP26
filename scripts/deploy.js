const hre = require("hardhat");

async function main() {
  console.log("Deploying Counter contract to Sepolia...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying from wallet:", deployer.address);

  const Counter = await hre.ethers.getContractFactory("Counter");
  const counter = await Counter.deploy();

  await counter.deployed();

  console.log("");
  console.log("✅ Counter deployed to:", counter.address);
  console.log("");
  console.log("Next steps for the React app:");
  console.log("  1. Open src/contractConfig.js");
  console.log("  2. Set CONTRACT_ADDRESS to:", counter.address);
  console.log("  3. If you changed Counter.sol, copy the \"abi\" array from:");
  console.log("     artifacts/contracts/Counter.sol/Counter.json");
  console.log("     into CONTRACT_ABI in src/contractConfig.js");
  console.log("");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
