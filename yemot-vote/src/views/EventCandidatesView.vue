<!-- src/views/EventCandidatesView.vue -->

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getEventCandidates } from '../services/votingService'

// Get the current route object to access URL parameters
const route = useRoute()

// Reactive state variables
const candidates = ref([])
const eventTitle = ref('') // We'll use the ID for now
const loading = ref(true)
const errorMessage = ref('')

// This function runs when the component is first mounted
onMounted(async () => {
  const eventId = route.params.id
  eventTitle.value = `אירוע הצבעה #${eventId}` // Set a temporary title

  try {
    const response = await getEventCandidates(eventId)
    if (response.data && response.data.length > 0) {
      candidates.value = response.data
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      errorMessage.value = `לא נמצא אירוע הצבעה עם המזהה ${eventId}.`
    } else {
      errorMessage.value = 'אירעה שגיאה בעת טעינת המידע.'
    }
    console.error(error) // Log the full error for debugging
  } finally {
    // This will run after the try/catch block is finished
    loading.value = false
  }
})
</script>

<template>
  <div class="candidates-container">
    <h1>המועמדים עבור {{ eventTitle }}</h1>

    <!-- 1. Loading State -->
    <div v-if="loading" class="feedback-state">
      <div class="spinner"></div>
      <p>טוען מועמדים...</p>
    </div>

    <!-- 2. Error State -->
    <div v-else-if="errorMessage" class="feedback-state error">
      <p>{{ errorMessage }}</p>
    </div>

    <!-- 3. Success State (with candidates) -->
    <ul v-else-if="candidates.length > 0" class="candidates-list">
      <li v-for="candidate in candidates" :key="candidate.candidates_id" class="candidate-item">
        <span class="candidate-name">{{ candidate.candidate_name }}</span>
        <span class="candidate-details">מזהה קבוצה: {{ candidate.groups_id }}</span>
      </li>
    </ul>

    <!-- 4. Success State (no candidates) -->
    <div v-else class="feedback-state">
      <p>לא נמצאו מועמדים המשויכים לאירוע הצבעה זה.</p>
    </div>
  </div>
</template>

<style scoped>
.candidates-container {
  max-width: 700px;
  margin: 0 auto;
  padding: 1rem;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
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

.candidates-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.candidate-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.candidate-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.candidate-name {
  font-weight: bold;
  font-size: 1.2rem;
  color: #333;
}

.candidate-details {
  font-size: 0.9rem;
  color: #666;
  background-color: #e9ecef;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

/* Spinner Animation */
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
