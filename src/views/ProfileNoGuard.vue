<template>
  <div class="profile" v-if="state.resolved">
    <p>Name: {{ state.data.displayName }}</p>
    <p>Title: {{ state.data.jobTitle }}</p>
    <p>Mail: {{ state.data.mail }}</p>
    <p>Phone: {{ state.data.businessPhones ? state.data.businessPhones[0] : '' }}</p>
    <p>Location: {{ state.data.officeLocation }}</p>
  </div>
</template>

<script setup>
import { loginRequest } from '@/authConfig'
import { useMsalAuthentication } from '@/composition-api/useMsalAuthentication'
import { callMsGraph } from '@/utils/MsGraphApiCall'
import { InteractionType } from '@azure/msal-browser'
import { onMounted, reactive, watch } from 'vue'

const { result, acquireToken } = useMsalAuthentication(InteractionType.Redirect, loginRequest)

const state = reactive({
  resolved: false,
  data: {},
})
async function getGraphData() {
  console.log(result)
  if (result.value) {
    const graphData = await callMsGraph(result.value.accessToken).catch(() => acquireToken())
    console.log(graphData)
    state.data = graphData
    state.resolved = true
    stopWatcher()
  }
}
onMounted(() => {
  console.log('get graph data')
  getGraphData()
})

const stopWatcher = watch(result, () => {
  if (!state.resolved) {
    getGraphData()
  }
})
</script>

<style scoped>
.profile-guard {
  padding: 20px;
  text-align: center;
}
</style>
