

import { stellarService } from '../services/stellar.service.js';
import { getWalletAddress, getWalletKit } from '../services/wallet.service.js';
import { xlmToStroops } from '../utils/stellar.utils.js';

export const handleAddContribute = async (amount, campaignId, contractAddress, closeModal) => {
  try {
    const currentAccount = await getWalletAddress();
    console.log('Current account:', currentAccount);
    
    // Load account to get current sequence number
    const account = await stellarService.loadAccount(currentAccount);
    console.log('Account loaded, sequence:', account.sequence);
    

    
    const contractClient = await stellarService.buildClient(currentAccount, contractAddress);
    console.log('Contract client built for campaign:', campaignId);

    const xdr = (
      await contractClient.contribute({
        contributor: currentAccount,
        campaign_id: campaignId,
        amount: xlmToStroops(amount),
      })
    ).toXDR();

    console.log('Raw XDR generated:', xdr);

    const signedTx = await getWalletKit().signTransaction(xdr);
    console.log('Transaction signed:', signedTx);

    // Extract the signed XDR from the response
    const signedXDR = signedTx.signedTxXdr || signedTx.xdr || signedTx;
    console.log('Final signed XDR:', signedXDR);
    
    const hash = await stellarService.submitTransaction(signedXDR);
    console.log('Transaction submitted successfully, hash:', hash);

    closeModal();
  } catch (error) {
    console.error('Error in handleAddContribute:', error);
    throw error;
  }
}; 