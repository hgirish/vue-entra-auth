<template>
  <div class="welcome-name">
    <span v-if="!!name">Welcome, {{ name }}</span
    >👱‍♂️
  </div>
</template>

<script setup>
import { useMsal } from '@/composition-api/useMsal'
import { computed } from 'vue'

const { accounts } = useMsal()

const name = computed(() => {
  if (accounts.value.length > 0) {
    const accName = accounts.value[0].name
    if (accName) {
      return accName.split(' ')[0]
    }
  }
  return ''
})
</script>

<style scoped>
.welcome-name {
  color: #fff;
}
</style>
