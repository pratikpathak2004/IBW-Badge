require("dotenv").config();
const HDWalletProvider = require("@truffle/hdwallet-provider");

const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

module.exports = {
  networks: {
    sepolia: {
      provider: () =>
        new HDWalletProvider(PRIVATE_KEY, SEPOLIA_RPC_URL),
      network_id: 11155111, // Sepolia chain id
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true,
    },
  },

  compilers: {
    solc: {
      version: "0.8.20",
    },
  },
};
