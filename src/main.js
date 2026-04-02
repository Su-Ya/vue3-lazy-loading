import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import { Quasar } from 'quasar'

import './styles/main.scss'

createApp(App).use(Quasar).use(router).mount('#app')
