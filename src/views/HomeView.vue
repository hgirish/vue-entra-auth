<script setup>
import { useIsAuthenticated } from '@/composition-api/useIsAuthenticated'
import { useRouter } from 'vue-router'

const isAuthenticated = useIsAuthenticated()
const router = useRouter()

function goToProfile() {
  router.push('/profile')
}
</script>

<template>
  <main>
    <div class="home">
      <span v-if="!isAuthenticated">Please sign-in to see your profile information</span>
      <button v-else type="primary" v-on:click="goToProfile">Request Profile Information</button>
    </div>
  </main>
</template>
