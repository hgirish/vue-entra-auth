import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { CustomNavigationClient } from './router/NavigationClient'
import { msalInstance } from './authConfig'
import { EventType } from '@azure/msal-browser'
import { msalPlugin } from './plugins/msalPlugin'

await msalInstance.initialize()

const navigationClient = new CustomNavigationClient(router)
msalInstance.setNavigationClient(navigationClient)

const accounts = msalInstance.getAllAccounts()
if (accounts.length > 0) {
  msalInstance.setActiveAccount(accounts[0])
}

msalInstance.addEventCallback((event) => {
  if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
    const payload = event.payload
    const account = payload.account
    msalInstance.setActiveAccount(account)
  }
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(msalPlugin, msalInstance)

router.isReady().then(() => {
  // waiting for the router to be ready to prevent race conditions when returning from a loginRedirect or acquireTokenRedirect
  app.mount('#app')
})
