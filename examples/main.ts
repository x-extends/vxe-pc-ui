import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './styles/index.scss'

// 引入组件库
import VxeUIBase, { VxeUI } from '../packages'
import enUS from '../packages/language/en-US'
import '../styles/all.scss'

import VxeUITable from 'vxe-table'
import 'vxe-table/lib/style.css'

import VxeUIGantt from 'vxe-gantt'
import 'vxe-gantt/lib/style.css'

// 模拟用户路由权限数据
const userRouteMaps: Record<string, boolean> = {
  HomePage: true,
  UserManagePage: true,
  SystemManagePage: true
}
// 模拟用户无操作权限数据
const userBtnMaps: Record<string, boolean> = {
  AddUserBtn1: true,
  DeleteUserBtn1: true
}

VxeUI.setConfig({
  // 全局权限码控制方法
  permissionMethod ({ code }) {
    if (userRouteMaps[code]) {
      return {
        // 是否可视
        visible: true,
        // 是否禁用
        disabled: false
      }
    }
    if (userBtnMaps[code]) {
      return {
        // 是否可视
        visible: true,
        // 是否禁用
        disabled: true
      }
    }
    return {
      visible: false,
      disabled: false
    }
  }
})

VxeUI.setI18n('en-US', enUS)
VxeUI.setLanguage((localStorage.getItem('VXE_LANGUAGE') as 'zh-CN' | 'en-US') || 'zh-CN')

const app = createApp(App)

app.use(router)
app.use(VxeUIBase)
app.use(VxeUITable)
app.use(VxeUIGantt)

app.mount('#app')
