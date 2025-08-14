import {
  StellarWalletsKit,
  WalletNetwork,
  allowAllModules,
  XBULL_ID
} from '@creit.tech/stellar-wallets-kit';

// Singleton instance to ensure only one instance is created
let kitInstance = null;

/**
 * Get or create the StellarWalletsKit instance
 * @returns {StellarWalletsKit} The kit instance
 */
export const getWalletKit = () => {
  if (!kitInstance) {
    kitInstance = new StellarWalletsKit({
      network: WalletNetwork.TESTNET,
      selectedWalletId: XBULL_ID,
      modules: allowAllModules(),
    });
  }
  return kitInstance;
};

/**
 * Open wallet selection modal
 * @param {Object} params - Modal parameters
 * @param {Function} params.onWalletSelected - Callback when wallet is selected
 * @param {Function} params.onClosed - Callback when modal is closed
 * @param {string} params.modalTitle - Custom modal title
 * @param {string} params.notAvailableText - Custom not available text
 */
export const openWalletModal = async (params) => {
  const kit = getWalletKit();
  return await kit.openModal(params);
};

/**
 * Get current wallet address
 * @returns {Promise<string>} The wallet address
 */
export const getWalletAddress = async () => {
  const kit = getWalletKit();
  try {
    // Wait a bit for wallet to be fully connected
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const { address } = await kit.getAddress();
    if (!address) {
      throw new Error('No address returned from wallet');
    }
    return address;
  } catch (error) {
    console.error('Error getting wallet address:', error);
    throw error;
  }
};

/**
 * Check if wallet is connected
 * @returns {boolean} True if wallet is connected
 */
export const isWalletConnected = () => {
  const kit = getWalletKit();
  if (!kit) return false;
  
  try {
    // Check if the wallet has been selected and is available
    return kit.getAddress !== undefined && kit.getWallet !== undefined;
  } catch (error) {
    console.error('Error checking wallet connection:', error);
    return false;
  }
};

/**
 * Disconnect wallet
 */
export const disconnectWallet = () => {
  const kit = getWalletKit();
  kit.disconnect();
};
