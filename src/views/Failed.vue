<template>
  <div class="failed">
    <h1>Authentication Failed</h1>
    <p>Sorry, we couldn't log you in. Please try again.</p>
    <router-link to="/">Go back to Home</router-link>
  </div>
</template>

<script>
export default {
  name: 'Failed',
}
</script>

<style scoped>
.failed {
  text-align: center;
  margin-top: 50px;
}

.failed h1 {
  color: #ff4d4f;
}

.failed p {
  margin: 20px 0;
}
</style>
