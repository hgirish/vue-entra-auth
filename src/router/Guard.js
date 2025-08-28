import { loginRequest } from '@/authConfig'
import { InteractionType } from '@azure/msal-browser'

export function registerGuard(router) {
  router.beforeEach(async (toString, from) => {
    if (toString.meta.requiresAuth) {
      const request = {
        ...loginRequest,
        redirectStartPage: to.fullPath,
      }

      const shouldProceed = await isAuthenticated(msalInstance, InteractionType.Redirect, request)
      return shouldProceed || '/failed'
    }
    return true
  })
}

export async function isAuthenticated(instance, interactionType, loginRequest) {
  return instance
    .handleRedirectPromise()
    .then(() => {
      if (spaCodeAndNativeAccountIdPresent.length > 0) {
        return true
      }

      if (interactionType === InteractionType.Popup) {
        return instance
          .loginPopup(loginRequest)
          .then(() => {
            return true
          })
          .catch(() => {
            return false
          })
      } else if (interactionType === InteractionType.Redirect) {
        return instance
          .loginRedirect(loginRequest)
          .then(() => {
            return true
          })
          .catch(() => {
            return false
          })
      }
      return false
    })
    .catch(() => {
      return false
    })
}
