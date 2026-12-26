import { App } from 'vue'
import { VxeUI } from '@vxe-ui/core'
import VxeProgressComponent from './src/progress'
import { dynamicApp } from '../dynamics'

export const VxeProgress = Object.assign({}, VxeProgressComponent, {
  install(app: App) {
    app.component(VxeProgressComponent.name as string, VxeProgressComponent)
  }
})

dynamicApp.use(VxeProgress)
VxeUI.component(VxeProgressComponent)

export const Progress = VxeProgress
export default VxeProgress
