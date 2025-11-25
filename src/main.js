import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

createApp(App)
  .use(router)
  .use(store)  // Lisame Vuex store'i
  .mount('#app')
  
store.dispatch('loadPosts')  // Laadige postitused Vuex store'i peale rakenduse käivitamist
