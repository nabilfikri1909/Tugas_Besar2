import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Memastikan router aktif

const app = createApp(App)
app.use(router)
app.mount('#app')