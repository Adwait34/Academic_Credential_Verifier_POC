const Web3 = require("web3");
const fs = require("fs");

async function diagnose() {
  console.log("=== GANACHE DIAGNOSTIC ===\n");

  // 1. Connect to Ganache
  const web3 = new Web3("http://127.0.0.1:7545");
  try {
    const netId = await web3.eth.net.getId();
    console.log("1. Ganache Network ID:", netId, "(type:", typeof netId, ")");
    console.log("   As string:", String(netId));

    const chainId = await web3.eth.getChainId();
    console.log("2. Ganache Chain ID:", chainId, "(type:", typeof chainId, ")");

    const blockNum = await web3.eth.getBlockNumber();
    console.log("3. Current block number:", blockNum);

    const accounts = await web3.eth.getAccounts();
    console.log("4. Ganache accounts:", accounts.length);
    console.log("   First account:", accounts[0]);
    const bal = await web3.eth.getBalance(accounts[0]);
    console.log("   First account balance:", web3.utils.fromWei(bal, "ether"), "ETH");
  } catch (e) {
    console.error("ERROR: Cannot connect to Ganache at http://127.0.0.1:7545");
    console.error(e.message);
    return;
  }

  // 2. Check ABI files
  const adminAbi = JSON.parse(fs.readFileSync("./src/abis/Admin.json"));
  const skillsAbi = JSON.parse(fs.readFileSync("./src/abis/Skills.json"));

  console.log("\n5. Admin.json network keys:", Object.keys(adminAbi.networks));
  for (const [key, val] of Object.entries(adminAbi.networks)) {
    console.log("   Network", key, "-> address:", val.address);
    // Check if contract code exists at this address
    const code = await web3.eth.getCode(val.address);
    console.log("   Code at that address:", code === "0x" ? "EMPTY (contract NOT deployed here!)" : "EXISTS (" + code.length + " chars)");
  }

  console.log("\n6. Skills.json network keys:", Object.keys(skillsAbi.networks));
  for (const [key, val] of Object.entries(skillsAbi.networks)) {
    console.log("   Network", key, "-> address:", val.address);
    const code = await web3.eth.getCode(val.address);
    console.log("   Code at that address:", code === "0x" ? "EMPTY (contract NOT deployed here!)" : "EXISTS (" + code.length + " chars)");
  }

  // 3. Also check build directory
  if (fs.existsSync("./build/contracts/Admin.json")) {
    const buildAdmin = JSON.parse(fs.readFileSync("./build/contracts/Admin.json"));
    console.log("\n7. build/contracts/Admin.json network keys:", Object.keys(buildAdmin.networks));
    for (const [key, val] of Object.entries(buildAdmin.networks)) {
      console.log("   Network", key, "-> address:", val.address);
      const code = await web3.eth.getCode(val.address);
      console.log("   Code at that address:", code === "0x" ? "EMPTY" : "EXISTS (" + code.length + " chars)");
    }
  }

  console.log("\n=== DONE ===");
  process.exit(0);
}

diagnose();
