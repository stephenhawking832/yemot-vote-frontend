<!-- src/views/VoteResultsView.vue -->

<script setup>
import { ref, computed } from 'vue'
import { getVoteResults } from '../services/votingService'

// The ID the user enters into the form
const voteIdInput = ref(null)

// Reactive state variables
const results = ref(null) // Will hold the API response object
const loading = ref(false)
const errorMessage = ref('')

// A computed property to find the highest vote count for scaling the bars
const maxVotes = computed(() => {
  if (!results.value || !results.value.breakdown || results.value.breakdown.length === 0) {
    return 0
  }
  // Find the highest vote_count in the breakdown array
  return Math.max(...results.value.breakdown.map((candidate) => candidate.vote_count))
})

const handleFetchResults = async () => {
  // Reset state before fetching
  results.value = null
  errorMessage.value = ''

  if (!voteIdInput.value) {
    errorMessage.value = 'יש להזין מזהה אירוע (ID).'
    return
  }

  loading.value = true

  try {
    const response = await getVoteResults(voteIdInput.value)
    results.value = response.data
  } catch (error) {
    if (error.response && error.response.status === 404) {
      errorMessage.value = `לא נמצא אירוע הצבעה עם המזהה ${voteIdInput.value}.`
    } else {
      errorMessage.value = 'אירעה שגיאה בעת שליפת התוצאות.'
    }
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="results-container">
    <h1>הצגת תוצאות הצבעה</h1>

    <form @submit.prevent="handleFetchResults" class="results-form">
      <label for="voteId">הזן מזהה אירוע הצבעה (ID)</label>
      <div class="input-group">
        <input
          id="voteId"
          v-model.number="voteIdInput"
          type="number"
          placeholder="לדוגמה: 1"
          required
        />
        <button type="submit" :disabled="loading">הצג תוצאות</button>
      </div>
    </form>

    <!-- 1. Loading State -->
    <div v-if="loading" class="feedback-state">
      <div class="spinner"></div>
      <p>מאחזר תוצאות...</p>
    </div>

    <!-- 2. Error State -->
    <div v-else-if="errorMessage" class="feedback-state error">
      <p>{{ errorMessage }}</p>
    </div>

    <!-- 3. Results Display State -->
    <div v-else-if="results" class="results-card">
      <h2 class="results-title">{{ results.vote_title }}</h2>
      <p class="total-votes">
        סה"כ הצבעות: <strong>{{ results.total_votes }}</strong>
      </p>

      <div class="results-breakdown">
        <div v-for="item in results.breakdown" :key="item.candidate_id" class="candidate-result">
          <div class="candidate-info">
            <span class="candidate-name">{{ item.candidate_name }}</span>
            <span class="vote-count">{{ item.vote_count }} הצבעות</span>
          </div>
          <div class="vote-bar-container">
            <div
              class="vote-bar"
              :style="{ width: maxVotes > 0 ? (item.vote_count / maxVotes) * 100 + '%' : '0%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Initial State -->
    <div v-else class="feedback-state">
      <p>אנא הזן מזהה אירוע כדי לראות את התוצאות.</p>
    </div>
  </div>
</template>

<style scoped>
.results-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
}

h1 {
  text-align: center;
  color: #2c3e50;
}

.results-form {
  margin: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.results-form label {
  font-weight: bold;
}

.input-group {
  display: flex;
  gap: 0.5rem;
}

.input-group input {
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  min-width: 200px;
  text-align: center;
}

.input-group button {
  padding: 0.8rem 1.5rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.input-group button:hover {
  background-color: #36a473;
}

.input-group button:disabled {
  background-color: #a5d6a7;
  cursor: not-allowed;
}

.feedback-state {
  text-align: center;
  color: #555;
  font-size: 1.2rem;
  padding: 2rem;
  margin-top: 2rem;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.feedback-state.error {
  color: #c62828;
  background-color: #ffcdd2;
}

.results-card {
  margin-top: 2rem;
  padding: 2rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.results-title {
  text-align: center;
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.total-votes {
  text-align: center;
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 2.5rem;
}

.results-breakdown {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.candidate-result {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.candidate-info {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.candidate-name {
  font-weight: bold;
  font-size: 1.1rem;
}

.vote-count {
  font-size: 1rem;
  color: #333;
}

.vote-bar-container {
  width: 100%;
  background-color: #e9ecef;
  border-radius: 20px;
  height: 20px;
  overflow: hidden;
}

.vote-bar {
  height: 100%;
  background-color: #42b983;
  border-radius: 20px;
  transition: width 0.5s ease-in-out;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
