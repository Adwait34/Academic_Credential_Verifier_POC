const Web3 = require("web3");

async function getKeys() {
  const web3 = new Web3("http://127.0.0.1:7545");
  const accounts = await web3.eth.getAccounts();
  
  console.log("=== GANACHE ACCOUNTS ===\n");
  console.log("Use the FIRST account's private key to import into MetaMask.\n");
  
  // Ganache Desktop uses HD wallet - try to get keys via personal API
  // We'll try the debug/personal namespace that Ganache exposes
  for (let i = 0; i < Math.min(accounts.length, 3); i++) {
    const bal = await web3.eth.getBalance(accounts[i]);
    console.log("Account " + i + ": " + accounts[i]);
    console.log("  Balance: " + web3.utils.fromWei(bal, "ether") + " ETH");
  }
  
  console.log("\n=== HOW TO GET THE PRIVATE KEY ===");
  console.log("In Ganache Desktop, go to the ACCOUNTS tab.");
  console.log("Find account: " + accounts[0]);
  console.log("Click the KEY ICON (looks like a small key) on the right side of that row.");
  console.log("A popup will show the private key - copy it.\n");
  
  // Alternative: try using ganache's provider to send personal_listWallets
  try {
    const result = await web3.currentProvider.request({
      method: "personal_listWallets",
      params: []
    });
    console.log("Wallet info:", JSON.stringify(result, null, 2));
  } catch (e) {
    // expected to fail
  }
  
  process.exit(0);
}

getKeys();
