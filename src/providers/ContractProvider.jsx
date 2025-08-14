import { createContext, useContext } from 'react';

export const ContractContext = createContext();

export const useContract = () => {
  const context = useContext(ContractContext);
  if (!context) {
    throw new Error('useContract must be used within a ContractProvider');
  }
  return context;
};

export const ContractProvider = ({ children }) => {
  // Configuración simple del contrato
  const contractConfig = {
    address: "CCHPQT2DJCFKI3XLRX6MYRAKHRZURGE5RLVCRY6XGJZIGPJSJJJGNQU2",
    network: "TESTNET"
  };

  const value = {
    contractAddress: contractConfig.address,
    network: contractConfig.network
  };

  return (
    <ContractContext.Provider value={value}>
      {children}
    </ContractContext.Provider>
  );
}; 