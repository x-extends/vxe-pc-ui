import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeCollapsePaneProps, VxeCollapsePaneDefines, VxeCollapsePanePropTypes } from './collapse-pane'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCollapse: DefineVxeComponentApp<VxeCollapseProps, VxeCollapseEventProps, VxeCollapseSlots, VxeCollapseMethods>
export type VxeCollapseComponent = DefineVxeComponentOptions<VxeCollapseProps, VxeCollapseEventProps>

export type VxeCollapseInstance = DefineVxeComponentInstance<VxeCollapseProps, VxeCollapseConstructor>

export interface VxeCollapseConstructor extends VxeComponentBaseOptions, VxeCollapseMethods {
  props: VxeCollapseProps
  context: SetupContext<VxeCollapseEmits>
  reactData: CollapseReactData
  internalData: CollapseInternalData
  getRefMaps(): CollapsePrivateRef
  getComputeMaps(): CollapsePrivateComputed
  renderVN: RenderFunction
}

export interface CollapsePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCollapsePrivateRef extends CollapsePrivateRef {}

export namespace VxeCollapsePropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = VxeCollapsePanePropTypes.Name[]
  /**
   * 列表配置
   */
  export type Options = VxeCollapsePaneProps[]
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 展开配置项
   */
  export interface ExpandConfig {
    accordion?: boolean
    /**
     * 显示边距
     */
    padding?: boolean
    showIcon?: boolean
    iconOpen?: string
    iconClose?: string
  }
}

export type VxeCollapseProps = {
  /**
   * 尺寸大小
   */
  size?: VxeCollapsePropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCollapsePropTypes.ModelValue
  /**
   * 列表配置
   */
  options?: VxeCollapsePropTypes.Options
  /**
   * 显示边距
   */
  padding?: VxeCollapsePropTypes.Padding
  /**
   * 显示边框
   */
  border?: VxeCollapsePropTypes.Border
  /**
   * 展开配置项
   */
  expandConfig?: VxeCollapsePropTypes.ExpandConfig
}

export interface CollapsePrivateComputed {}
export interface VxeCollapsePrivateComputed extends CollapsePrivateComputed {}

export interface CollapseReactData {
  staticPanes: VxeCollapsePaneDefines.CollapseConfig[]
  cachePaneMaps: Record<string, VxeCollapseDefines.CacheItemObj>
  activeKeyFlag: number
  openKeyFlag: number
}

export interface CollapseInternalData {
  esTime?: any
  activeKeyMaps: Record<string, boolean>
  openKeyMaps: Record<string, boolean>
}

export interface CollapseMethods {}
export interface VxeCollapseMethods extends CollapseMethods {}

export interface CollapsePrivateMethods {}
export interface VxeCollapsePrivateMethods extends CollapsePrivateMethods {}

export type VxeCollapseEmits = ['update:modelValue', 'load', 'change', 'toggle-expand']

export namespace VxeCollapseDefines {
  export interface CacheItemObj {
    height: number
    loading: boolean
  }
  export interface CollapseEventParams extends VxeComponentEventParams {
    $collapse: VxeCollapseConstructor
  }
  export interface ChangeEventParams extends CollapseEventParams {
    value: (string | number)[]
    name: VxeCollapsePanePropTypes.Name
  }
  export interface ToggleExpandEventParams extends CollapseEventParams {
    value: (string | number)[]
    name: VxeCollapsePanePropTypes.Name
    expanded: boolean
  }
}

export type VxeCollapseEventProps = {
  onChange?: VxeCollapseEvents.Change
  onToggleExpand?: VxeCollapseEvents.ToggleExpand
}

export interface VxeCollapseListeners {
  /**
   * 在展开关闭面板时会触发该事件
   */
  change?: VxeCollapseEvents.Change
  onToggleExpand?: VxeCollapseEvents.ToggleExpand
}

export namespace VxeCollapseEvents {
  export type Change = (params: VxeCollapseDefines.ChangeEventParams) => void
  export type ToggleExpand = (params: VxeCollapseDefines.ToggleExpandEventParams) => void
}

export namespace VxeCollapseSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCollapseSlots {
  /**
   * 自定义插槽模板
   */
  [key: string]: ((params: { [key: string]: any }) => any) | undefined

  default?: (params: VxeCollapseSlotTypes.DefaultSlotParams) => any
}

export const Collapse: typeof VxeCollapse
export default VxeCollapse
