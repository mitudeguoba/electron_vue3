import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './routes/index'  // 导入路
import {createPinia} from 'pinia'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia) 
app.use(ElementPlus)
app.use(router)  // 使用路由
app.mount('#app').$nextTick(() => {
  // Use contextBridge
  window.ipcRenderer.on('main-process-message', (_event, message) => {
    console.log(message)
  })
})
