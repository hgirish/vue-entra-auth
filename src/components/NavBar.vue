<template>
  <nav class="navbar">
    <ul class="nav-links">
      <li><a href="/">Home</a></li>
      <li>
        <router-link to="/profile">Profile protected by Guard</router-link>
      </li>
      <li>
        <router-link to="/profilenoguard">Profile protected by useMsal</router-link>
      </li>
      <li>
        <SignOutButton v-if="isAuthenticated" />
        <SignInButton v-else />
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { useIsAuthenticated } from '@/composition-api/useIsAuthenticated'

import SignInButton from './SignInButton.vue'
import SignOutButton from './SignOutButton.vue'

const isAuthenticated = useIsAuthenticated()
</script>

<style scoped>
.navbar {
  background-color: #333;
  padding: 1rem;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: white;
  text-decoration: none;
}

.nav-links a:hover {
  text-decoration: underline;
}
</style>
