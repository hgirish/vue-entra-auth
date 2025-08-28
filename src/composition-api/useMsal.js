import { InteractionStatus } from '@azure/msal-browser'
import { getCurrentInstance, toRefs } from 'vue'

export function useMsal() {
  const internalInstace = getCurrentInstance()
  if (!internalInstace) {
    throw 'useMsal() cannot be called outside the setup() function of componenet'
  }
  const { instance, accounts, inProgress } = toRefs(
    internalInstace.appContext.config.globalProperties.$msal,
  )

  if (!instance || !accounts || !inProgress) {
    throw 'Please install the msalPlugin'
  }

  if (inProgress.value === InteractionStatus.Startup) {
    instance.value.initialize().then(() => {
      instance.value.handleRedirectPromise().catch(() => {
        return
      })
    })
  }

  return {
    instance: instance.value,
    accounts,
    inProgress,
  }
}
