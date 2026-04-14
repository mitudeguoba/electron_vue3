// 把官方工具函数一次性引进来
//@ts-ignore
import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
 
// 把真正的页面组件引进来
import Search from '../pages/searchkey.vue'
import Serial from '../pages/serial.vue'
import Programmer from '../pages/programmer.vue'
import Chart from '../pages/charttest.vue'
import image3d from '../pages/image3d.vue'

const router = createRouter({
  // 3.1 决定浏览器地址栏长什么样
  // createWebHistory() → /home          （好看，但需要后端配合）
  // createWebHashHistory() → /#/home   （带 #，兼容老浏览器）
  history: createWebHashHistory(),
 
  // 3.2 真正的路由表：告诉大脑“什么地址对应什么页面”
  routes: [
    {                       // 访问 /user 时渲染 UserView
      path: '/searchkey',
      name: 'searchkey',
      component: Search
    },
    {                      // 访问 /serial 时渲染 SerialView
      path: '/serial',
      name: 'serial',
      component: Serial
    },
    {
      path: '/programmer',
      name: 'programmer',
      component: Programmer
    },
    {
      path: '/chart',
      name: 'chart',
      component: Chart
    },
    {
      path: '/image3d',
      name: 'image3d',
      component: image3d
    }
  ]
})
 
// 把“大脑”暴露出去，main.ts 里用 app.use(router) 激活
export default router