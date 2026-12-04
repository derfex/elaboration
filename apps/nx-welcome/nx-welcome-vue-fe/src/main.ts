import './styles.sass'
import { createApp } from 'vue'
import App from '||/app/App.vue'
import router from '||/integrator/router'

const app = createApp(App)
app.use(router)
app.mount('#root')
