/**
 * Interface for Crowdfunding Contract
 * This interface defines the methods available on the Soroban contract
 */

export class ICrowdfundingContract {
  constructor(client) {
    this.client = client;
  }

  /**
   * Initialize the contract with admin and token
   * @param {string} admin - Admin address
   * @param {string} token - Token address
   * @returns {Promise<Object>} Result
   */
  async __constructor({ admin, token }) {
    try {
      const result = await this.client.call(
        '__constructor',
        admin,
        token
      );
      return result;
    } catch (error) {
      console.error('Error calling __constructor:', error);
      throw error;
    }
  }

  /**
   * Create a new campaign
   * @param {Object} params - Campaign parameters
   * @param {string} params.creator - Creator address
   * @param {number} params.goal - Campaign goal amount
   * @param {number} params.min_donation - Minimum donation amount
   * @returns {Promise<Object>} Result
   */
  async create_campaign({ creator, goal, min_donation }) {
    try {
      const result = await this.client.call(
        'create_campaign',
        creator,
        goal,
        min_donation
      );
      return result;
    } catch (error) {
      console.error('Error calling create_campaign:', error);
      throw error;
    }
  }

  /**
   * Get campaign details
   * @param {Object} params - Campaign parameters
   * @param {string} params.campaign_id - Campaign ID
   * @returns {Promise<Object>} Campaign details
   */
  async get_campaign({ campaign_id }) {
    try {
      const result = await this.client.call(
        'get_campaign',
        campaign_id
      );
      return result;
    } catch (error) {
      console.error('Error calling get_campaign:', error);
      throw error;
    }
  }

  /**
   * Contribute to a campaign
   * @param {Object} params - Contribution parameters
   * @param {string} params.contributor - Contributor address
   * @param {string} params.campaign_id - Campaign ID
   * @param {number} params.amount - Amount to contribute
   * @returns {Promise<Object>} Result
   */
  async contribute({ contributor, campaign_id, amount }) {
    try {
      const result = await this.client.call(
        'contribute',
        contributor,
        campaign_id,
        amount
      );
      return result;
    } catch (error) {
      console.error('Error calling contribute:', error);
      throw error;
    }
  }

  /**
   * Withdraw funds from campaign (creator only)
   * @param {Object} params - Withdrawal parameters
   * @param {string} params.creator - Creator address
   * @returns {Promise<Object>} Result
   */
  async withdraw({ creator }) {
    try {
      const result = await this.client.call(
        'withdraw',
        creator
      );
      return result;
    } catch (error) {
      console.error('Error calling withdraw:', error);
      throw error;
    }
  }

  /**
   * Refund contribution from campaign
   * @param {Object} params - Refund parameters
   * @param {string} params.contributor - Contributor address
   * @param {string} params.campaign_id - Campaign ID
   * @returns {Promise<Object>} Result
   */
  async refund({ contributor, campaign_id }) {
    try {
      const result = await this.client.call(
        'refund',
        contributor,
        campaign_id
      );
      return result;
    } catch (error) {
      console.error('Error calling refund:', error);
      throw error;
    }
  }

  /**
   * Log proof for a campaign (admin only)
   * @param {Object} params - Proof parameters
   * @param {string} params.campaign - Campaign address
   * @param {string} params.uri - Proof URI
   * @param {string} params.desc - Proof description
   * @returns {Promise<Object>} Result
   */
  async log_proof({ campaign, uri, desc }) {
    try {
      const result = await this.client.call(
        'log_proof',
        campaign,
        uri,
        desc
      );
      return result;
    } catch (error) {
      console.error('Error calling log_proof:', error);
      throw error;
    }
  }

  /**
   * Get proof details by index
   * @param {Object} params - Proof parameters
   * @param {string} params.campaign - Campaign address
   * @param {number} params.index - Proof index
   * @returns {Promise<Object>} Proof details
   */
  async get_proof({ campaign, index }) {
    try {
      const result = await this.client.call(
        'get_proof',
        campaign,
        index
      );
      return result;
    } catch (error) {
      console.error('Error calling get_proof:', error);
      throw error;
    }
  }
} 