# Contributing to Academic-Verify

Thank you for your interest in contributing to the Academic-Verify project! This document provides a comprehensive guide on how the system is implemented, how to set it up locally, and how to use its core features.

## 🏗 System Architecture

Academic-Verify is a decentralized application (DApp) designed to manage and verify academic records using the Ethereum blockchain.

- **Smart Contracts (Solidity):** 
  - `Admin.sol`: Manages user registrations and role assignments (Admin, Employee, Organization).
  - `Employee.sol`: Stores individual student data, skills, certifications, and endorsements.
  - `OrganizationEndorser.sol`: Manages organization profiles and verification logic.
- **Frontend (React):** 
  - Uses `Web3.js` to interface with the blockchain.
  - `Semantic UI React` for a clean, professional interface.
  - `Chart.js` for visualizing endorsement ratings and competitive platform data.
- **Blockchain Env:** Local development is powered by **Truffle** and **Ganache**.

---

## 🚀 Local Development Setup

Follow these steps to get the environment running on your machine.

### 1. Prerequisites
- **Node.js:** v16.x or v18.x recommended.
- **Ganache:** [Download Ganache Desktop](https://trufflesuite.com/ganache/) or use `npm install -g ganache`.
- **Truffle:** `npm install -g truffle`.
- **MetaMask:** Browser extension installed.

### 2. Installations
Clone the repository and install dependencies:
```bash
npm install --legacy-peer-deps
```
> [!NOTE]
> We use `--legacy-peer-deps` to handle specific version requirements for the QR scanning library (`react-qr-reader v2.2.1`).

### 3. Blockchain Setup
1. Open **Ganache Desktop**.
2. Create a "New Workspace" and point it to your `truffle-config.js`.
3. Ensure the RPC Server is set to `127.0.0.1` and Port `7545`.
4. In your terminal, compile and deploy the contracts:
   ```bash
   truffle compile
   truffle migrate --reset
   ```

### 4. MetaMask Configuration
To interact with the app, you must connect MetaMask to your local Ganache network:
1. Open MetaMask > Networks > **Add Network** > **Add a network manually**.
2. **Network Name:** Ganache Local
3. **New RPC URL:** `http://127.0.0.1:7545`
4. **Chain ID:** `1337` (Default for Ganache)
5. **Currency Symbol:** ETH
6. Save and switch to this network.
7. **Import Account:** Copy a Private Key from one of the accounts in Ganache and "Import Account" in MetaMask to have funds to work with.

---

## 📖 Using the Application (Core Workflow)

To test the full capability of the system, follow this standard workflow:

### Step 1: Register as an Organization
1. Connect MetaMask to the **Admin Account** (the one that deployed the contracts).
2. Go to the **"Create User"** tab.
3. Fill in the name of a University (e.g., "MIT").
4. Copy a **second address** from Ganache (e.g., Account 2) and paste it into the "Address" field.
5. Select **"Organization Endorser"** from the dropdown and click **Register**.

### Step 2: Register as an Employee (Student)
1. Switch your MetaMask account back to the Admin.
2. Register a student name (e.g., "John Doe").
3. Copy a **third address** from Ganache (Account 3) for the student.
4. Select **"Employee"** and click **Register**.

### Step 3: Add Educational Details
1. Switch MetaMask to the **Student Account** (Account 3).
2. Go to **"Update Profile"**.
3. Click the **(+)** icon next to Education.
4. **CRITICAL:** In the "Institute Address" field, you MUST paste the **Account 2 address** (the Organization you created in Step 1). 
5. Save the details.

### Step 4: The Endorsement
1. Switch MetaMask to the **Organization Account** (Account 2).
2. Go to the **"Endorse Section"**.
3. Paste the **Student's Address** (Account 3).
4. Select **"Endorse Education"** and click **Endorse**.
5. Once the transaction clears, the student's profile will show "Endorsed" in green!

---

## 🛠 Troubleshooting

- **"Invalid Address Checksum":** Ensure you copy the address directly from MetaMask/Ganache. Ethereum addresses are case-sensitive for checksums.
- **"Contract does not exist":** This usually happens if MetaMask is on the wrong network ID. The app is configured to force a switch to Chain ID `1337`. Ensure you have re-run `truffle migrate --reset` after any changes to contracts.
- **QR Code Scanning:** Use the "Upload QR" button for static images. Ensure the image contains a valid 42-character `0x` address.

---

## 🤝 Contribution Guidelines

1. **Bug Fixes:** Ensure you test with a local Ganache instance before submitting.
2. **UI Changes:** We use `Semantic UI React`. Please follow the existing dark-themed aesthetic.
3. **Contract Changes:** If you modify `.sol` files, you must update the ABIs in `src/abis/` by running `truffle compile`.

*Happy Coding!* 🚀
