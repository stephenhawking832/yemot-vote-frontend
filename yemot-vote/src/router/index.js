// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router';
import AddVoterView from '../views/AddVoterView.vue';
import EventCandidatesView from '../views/EventCandidatesView.vue';
import VoteResultsView from '../views/VoteResultsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/voters/add' // Redirect home to the Add Voter page
    },
    {
      path: '/voters/add',
      name: 'add-voter',
      component: AddVoterView
    },
    {
      path: '/events/:id/candidates', // Dynamic segment for the event ID
      name: 'event-candidates',
      component: EventCandidatesView
    },
    {
      path: '/results',
      name: 'vote-results',
      component: VoteResultsView
    }
  ]
});

export default router;