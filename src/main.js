import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Casdoor from 'casdoor-vue-sdk'

const app = createApp(App)

const config = {
  serverUrl: 'http://localhost:8000',
  clientId: 'ab86ee3e92eb808b6428',
  organizationName: 'Barrzen',
  appName: 'barrzen-web',
  redirectPath: '/callback',
}

app.use(router)

// This is the correct way to initialize and use the Casdoor SDK.
app.use(Casdoor, config)

app.mount('#app')
