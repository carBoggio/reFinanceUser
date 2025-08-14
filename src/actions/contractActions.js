/**
 * Contract Actions for Crowdfunding Contract
 */

import { stellarService } from '../services/stellar.service.js';
import { ICrowdfundingContract } from '../interfaces/contract.interface.js';

/**
 * Get contract client instance
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - User's public key
 * @returns {Promise<ICrowdfundingContract>} Contract client instance
 */
export const getContractClient = async (contractAddress, publicKey) => {
  try {
    const client = await stellarService.buildClient(contractAddress, publicKey);
    return new ICrowdfundingContract(client);
  } catch (error) {
    console.error('Error getting contract client:', error);
    throw error;
  }
};

/**
 * Read campaign details from contract
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - User's public key
 * @param {string} campaignId - Campaign ID
 * @returns {Promise<Object>} Campaign details
 */
export const readCampaignDetails = async (contractAddress, publicKey, campaignId) => {
  try {
    const contract = await getContractClient(contractAddress, publicKey);
    const result = await contract.get_campaign({ campaign_id: campaignId });
    return result;
  } catch (error) {
    console.error('Error reading campaign details:', error);
    throw error;
  }
};

/**
 * Create a new campaign
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - Creator's public key
 * @param {string} creatorAddress - Creator address
 * @param {number} goal - Campaign goal amount
 * @param {number} minDonation - Minimum donation amount
 * @returns {Promise<Object>} Transaction result
 */
export const createCampaign = async (contractAddress, publicKey, creatorAddress, goal, minDonation) => {
  try {
    const contract = await getContractClient(contractAddress, publicKey);
    const result = await contract.create_campaign({ 
      creator: creatorAddress, 
      goal, 
      min_donation: minDonation 
    });
    return result;
  } catch (error) {
    console.error('Error creating campaign:', error);
    throw error;
  }
};

/**
 * Contribute to a campaign
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - Contributor's public key
 * @param {string} contributorAddress - Contributor address
 * @param {string} campaignId - Campaign ID
 * @param {number} amount - Amount to contribute
 * @returns {Promise<Object>} Transaction result
 */
export const contributeToCampaign = async (contractAddress, publicKey, contributorAddress, campaignId, amount) => {
  try {
    const contract = await getContractClient(contractAddress, publicKey);
    const result = await contract.contribute({ 
      contributor: contributorAddress, 
      campaign_id: campaignId, 
      amount 
    });
    return result;
  } catch (error) {
    console.error('Error contributing to campaign:', error);
    throw error;
  }
};

/**
 * Withdraw funds from campaign (creator only)
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - Creator's public key
 * @param {string} creatorAddress - Creator address
 * @returns {Promise<Object>} Transaction result
 */
export const withdrawFromCampaign = async (contractAddress, publicKey, creatorAddress) => {
  try {
    const contract = await getContractClient(contractAddress, publicKey);
    const result = await contract.withdraw({ creator: creatorAddress });
    return result;
  } catch (error) {
    console.error('Error withdrawing from campaign:', error);
    throw error;
  }
};

/**
 * Refund contribution from campaign
 * @param {string} contractAddress - Contract address
 * @param {string} publicKey - Contributor's public key
 * @param {string} contributorAddress - Contributor address
 * @param {string} campaignId - Campaign ID
 * @returns {Promise<Object>} Transaction result
 */
export const refundContribution = async (contractAddress, publicKey, contributorAddress, campaignId) => {
  try {
    const contract = await getContractClient(contractAddress, publicKey);
    const result = await contract.refund({ 
      contributor: contributorAddress, 
      campaign_id: campaignId 
    });
    return result;
  } catch (error) {
    console.error('Error refunding contribution:', error);
    throw error;
  }
}; 