// src/services/votingService.js

import axios from 'axios';

// --- IMPORTANT ---
// Replace '<your_server_address>' with the actual address of your API.
// For local development, this might be 'localhost:8000' or similar.
const apiClient = axios.create({
  baseURL: 'http://<your_server_address>/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

// --- Voter Endpoints ---

/**
 * Adds one new voter to the system.
 * @param {object} voterData - The voter's data { voter_name, voter_phone, groups_id }.
 * @returns {Promise} Axios response promise.
 */
export const addVoter = (voterData) => {
  return apiClient.post('/voters/', voterData);
};


// --- Vote Event Endpoints ---

/**
 * Retrieves a list of all candidates participating in a specific vote event.
 * @param {number} voteId - The ID of the vote event.
 * @returns {Promise} Axios response promise.
 */
export const getEventCandidates = (voteId) => {
  return apiClient.get(`/votes/${voteId}/candidates/`);
};


// --- Results Endpoints ---

/**
 * Gets the tallied results for a single voting event.
 * @param {number} voteId - The ID of the vote event.
 * @returns {Promise} Axios response promise.
 */
export const getVoteResults = (voteId) => {
  return apiClient.get(`/votes/${voteId}/results/`);
};