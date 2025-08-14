import {
  contract,
  Horizon,
  Keypair,
  Networks,
  TransactionBuilder,
} from "@stellar/stellar-sdk";


export class StellarService {
  constructor() {
    console.log(1)
    const serverUrl = "https://horizon-testnet.stellar.org";
    console.log(2)
    this.server = new Horizon.Server(serverUrl);
    console.log(3)
    this.serverUrl = serverUrl;
    console.log(4)
    this.rpcUrl = "https://soroban-testnet.stellar.org";
    console.log(5)
    this.contractAddress = "CCHPQT2DJCFKI3XLRX6MYRAKHRZURGE5RLVCRY6XGJZIGPJSJJJGNQU2";
    console.log(6)
    this.networkPassphrase = Networks.TESTNET;
    console.log(7)
  }

  async loadAccount(address) {
    return await this.server.loadAccount(address);
  }

  async getTransactions(address) {
    return await this.server.transactions().forAccount(address).call();
  }

  async getPayments(address) {
    return await this.server.payments().forAccount(address).call();
  }

  async buildClient(publicKey, contractAddress) {
    try {
      console.log('Building contract client:', { contractAddress, publicKey });
      
      const client = await contract.Client.from({
        contractId: contractAddress,
        rpcUrl: this.rpcUrl,
        networkPassphrase: this.networkPassphrase,
        publicKey,
      });

      console.log('Contract client built successfully');
      return client;
    } catch (error) {
      console.error('Error building contract client:', error);
      throw new Error(`Failed to build contract client: ${error.message}`);
    }
  }



  async submitTransaction(xdr) {
    try {
      console.log('Submitting transaction with XDR:', xdr);
      
      const transaction = TransactionBuilder.fromXDR(xdr, this.networkPassphrase);
      console.log('Transaction built successfully');
      
      // Log transaction details for debugging
      console.log('Transaction details:', {
        source: transaction.source,
        fee: transaction.fee,
        sequence: transaction.sequence,
        operations: transaction.operations.length
      });
      
      const result = await this.server.submitTransaction(transaction);
      console.log('Transaction submitted successfully:', result.hash);

      return result.hash;
    } catch (error) {
      console.error('Error submitting transaction:', error);
      console.error('XDR that failed:', xdr);
      
      // Log more detailed error information
      if (error.response) {
        console.error('Horizon error response:', error.response.data);
      }
      
      throw error;
    }
  }

  // async checkContractExists(contractAddress) {
  //   try {
  //     console.log(8)
  //     const response = await fetch(`${this.rpcUrl}/contracts/${contractAddress}`);
  //     console.log({response})
  //     if (response.ok) {
  //       console.log(11)
  //       console.log('Contract exists:', contractAddress);
  //       return true;
  //     } else {
  //       console.log(10)
  //       console.error('Contract not found:', contractAddress);
  //       return false;
  //     }
  //   } catch (error) {
  //     console.log(9)
  //     console.error('Error checking contract existence:', error);
  //     return false;
  //   }
  // }

  environment() {
    return {
      rpc: this.serverUrl,
      networkPassphrase: this.networkPassphrase,
    };
  }
}

export const stellarService = new StellarService();