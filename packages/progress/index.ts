import { VueConstructor } from 'vue'
import { VxeUI } from '@vxe-ui/core'
import { dynamicApp } from '../dynamics'
import VxeProgressComponent from './src/progress'

export const VxeProgress = Object.assign({}, VxeProgressComponent, {
  install(app: VueConstructor) {
    app.component(VxeProgressComponent.name as string, VxeProgressComponent)
  }
})

dynamicApp.use(VxeProgress)
VxeUI.component(VxeProgressComponent)

export const Progress = VxeProgress
export default VxeProgress
