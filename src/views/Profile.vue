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
import { useMsal } from '@/composition-api/useMsal'
import { callMsGraph } from '@/utils/MsGraphApiCall'
import { InteractionRequiredAuthError, InteractionStatus } from '@azure/msal-browser'
import { onMounted, reactive, watch } from 'vue'

const { instance, inProgress } = useMsal()

const state = reactive({
  resolved: false,
  data: {},
})
async function getGraphData() {
  const response = await instance
    .acquireTokenSilent({
      ...loginRequest,
    })
    .catch(async (e) => {
      if (e instanceof InteractionRequiredAuthError) {
        await instance.acquireTokenRedirect(loginRequest)
      }
      throw e
    })
  if (inProgress.value === InteractionStatus.None) {
    const graphData = await callMsGraph(response.accessToken)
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

const stopWatcher = watch(inProgress, () => {
  if (!state.resolved) {
    getGraphData()
  }
})
</script>

<style scoped>
.profile {
  padding: 20px;
  text-align: center;
}
</style>
