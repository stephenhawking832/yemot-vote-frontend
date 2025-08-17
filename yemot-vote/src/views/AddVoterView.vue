<!-- src/views/AddVoterView.vue -->

<script setup>
import { ref } from 'vue';
import { addVoter } from '../services/votingService';

// Refs to bind to form inputs
const voterName = ref('');
const voterPhone = ref('');
const groupId = ref(null);

// Refs for user feedback
const successMessage = ref('');
const errorMessage = ref('');

// Function to handle form submission
const handleSubmit = async () => {
  // Clear previous messages
  successMessage.value = '';
  errorMessage.value = '';

  // Basic validation
  if (!voterName.value || !voterPhone.value || !groupId.value) {
    errorMessage.value = 'אנא מלא את כל השדות.';
    return;
  }

  const newVoter = {
    voter_name: voterName.value,
    voter_phone: voterPhone.value,
    groups_id: Number(groupId.value) // Ensure group_id is a number
  };

  try {
    const response = await addVoter(newVoter);
    if (response.status === 201) {
      // Set success message
      successMessage.value = `המצביע "${response.data.voter_name}" נוסף בהצלחה!`;

      // Clear the form fields
      voterName.value = '';
      voterPhone.value = '';
      groupId.value = null;
    }
  } catch (error) {
    // Handle API errors (e.g., 409 Conflict)
    if (error.response && error.response.data && error.response.data.detail) {
      errorMessage.value = `אירעה שגיאה: ${error.response.data.detail}`;
    } else {
      errorMessage.value = 'אירעה שגיאה לא ידועה בעת ניסיון להוסיף מצביע.';
    }
  }
};
</script>

<template>
  <div class="add-voter-container">
    <h1>הוספת מצביע חדש</h1>
    <form @submit.prevent="handleSubmit" class="voter-form">
      <div class="form-group">
        <label for="voterName">שם המצביע</label>
        <input
          id="voterName"
          v-model.trim="voterName"
          type="text"
          placeholder="לדוגמה: ישראל ישראלי"
          required
        />
      </div>
      <div class="form-group">
        <label for="voterPhone">מספר טלפון</label>
        <input
          id="voterPhone"
          v-model.trim="voterPhone"
          type="tel"
          placeholder="לדוגמה: 0501234567"
          required
        />
      </div>
      <div class="form-group">
        <label for="groupId">מזהה קבוצה (ID)</label>
        <input
          id="groupId"
          v-model.number="groupId"
          type="number"
          placeholder="לדוגמה: 1"
          required
        />
      </div>
      <button type="submit" class="submit-btn">הוסף מצביע</button>
    </form>

    <!-- Feedback Messages -->
    <div v-if="successMessage" class="feedback success">
      {{ successMessage }}
    </div>
    <div v-if="errorMessage" class="feedback error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<style scoped>
.add-voter-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  color: #2c3e50;
}

.voter-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #333;
}

.form-group input {
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.submit-btn {
  padding: 0.9rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #36a473;
}

.feedback {
  margin-top: 1.5rem;
  padding: 1rem;
  border-radius: 4px;
  text-align: center;
}

.success {
  background-color: #e0f2f1;
  color: #00796b;
  border: 1px solid #00796b;
}

.error {
  background-color: #ffcdd2;
  color: #c62828;
  border: 1px solid #c62828;
}
</style>