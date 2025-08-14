import { createContext, useContext, useState, useEffect } from 'react';
import { getWalletKit, isWalletConnected, getWalletAddress } from '../services/wallet.service.js';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize wallet kit on mount
  useEffect(() => {
    const initializeWallet = () => {
      try {
        // This will create the singleton instance
        getWalletKit();
        setIsInitialized(true);
        checkConnectionStatus();
      } catch (error) {
        console.error('Error initializing wallet:', error);
        setIsInitialized(true);
      }
    };

    initializeWallet();
  }, []);

  const checkConnectionStatus = async () => {
    try {
      const connected = isWalletConnected();
      setIsConnected(connected);
      
      if (connected) {
        try {
          const address = await getWalletAddress();
          setWalletAddress(address);
        } catch (addressError) {
          console.error('Error getting wallet address:', addressError);
          setIsConnected(false);
          setWalletAddress('');
        }
      }
    } catch (error) {
      console.error('Error checking connection status:', error);
      setIsConnected(false);
      setWalletAddress('');
    }
  };

  const updateWalletStatus = (connected, address = '') => {
    setIsConnected(connected);
    setWalletAddress(address);
  };

  const value = {
    isConnected,
    walletAddress,
    isInitialized,
    updateWalletStatus,
    checkConnectionStatus
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}; 