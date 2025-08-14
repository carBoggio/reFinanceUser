import { useState } from 'react';
import { openWalletModal, getWalletKit, disconnectWallet } from '../services/wallet.service.js';

const WalletButton = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConnectWallet = async () => {
    setIsLoading(true);
    
    try {
      await openWalletModal({
        onWalletSelected: async (option) => {
          console.log('Wallet selected:', option);
          // Set the selected wallet
          getWalletKit().setWallet(option.id);
          // Get the wallet address
          const { address } = await getWalletKit().getAddress();
          // Update wallet status
          setIsConnected(true);
          setWalletAddress(address);
        },
        onClosed: (error) => {
          if (error) {
            console.error('Modal closed with error:', error);
          }
          setIsLoading(false);
        },
        modalTitle: 'Conectar Wallet Stellar',
        notAvailableText: 'No hay wallets disponibles'
      });
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setIsLoading(false);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    setIsConnected(false);
    setWalletAddress('');
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (isConnected) {
    return (
      <div className="relative group">
        <div
          className="w-10 h-10 bg-refinance-blue rounded-full flex items-center justify-center text-white font-bold text-lg"
          title={formatAddress(walletAddress)}
        >
          {walletAddress ? walletAddress.slice(0, 2).toUpperCase() : 'W'}
        </div>
        
        {/* Tooltip with address */}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          {formatAddress(walletAddress)}
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnectWallet}
      disabled={isLoading}
      className="px-4 py-2 bg-refinance-blue text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {isLoading ? 'Conectando...' : 'Conectar Wallet'}
    </button>
  );
};

export default WalletButton; 