import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'
import { VxeOptionPropTypes } from './option'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeOptgroup: DefineVxeComponentApp<VxeOptgroupProps, VxeOptgroupEventProps, VxeOptgroupSlots, VxeOptgroupMethods>
export type VxeOptgroupComponent = DefineVxeComponentOptions<VxeOptgroupProps, VxeOptgroupEventProps>

export type VxeOptgroupInstance = DefineVxeComponentInstance<VxeOptgroupProps, VxeOptgroupConstructor>

export interface VxeOptgroupConstructor extends VxeComponentBaseOptions, VxeOptgroupMethods {
  props: VxeOptgroupProps
  context: SetupContext<VxeOptgroupEmits>
  getRefMaps(): OptgroupPrivateRef
  getComputeMaps(): OptgroupPrivateComputed
  renderVN: RenderFunction
}

export interface OptgroupPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeOptgroupPrivateRef extends OptgroupPrivateRef {}

export namespace VxeOptgroupPropTypes {
  /**
   * v-model 绑定值
   */
  export type Value = VxeOptionPropTypes.Value
  /**
   * 显示内容
   */
  export type Label = VxeOptionPropTypes.Label
  /**
   * 是否显示
   */
  export type Visible = VxeOptionPropTypes.Visible
  /**
   * 附加 className
   */
  export type ClassName = VxeOptionPropTypes.ClassName
  /**
   * 是否禁用
   */
  export type Disabled = VxeOptionPropTypes.Disabled
  /**
   * 自定义插槽模板
   */
  export type Slots = VxeOptionPropTypes.Slots
}

export interface VxeOptgroupProps {
  /**
   * 显示内容
   */
  label?: VxeOptgroupPropTypes.Label
  /**
   * 是否显示
   */
  visible?: VxeOptgroupPropTypes.Visible
  /**
   * 附加 className
   */
  className?: VxeOptgroupPropTypes.ClassName
  /**
   * 是否禁用
   */
  disabled?: VxeOptgroupPropTypes.Disabled
}

export interface OptgroupPrivateComputed {}
export interface VxeOptgroupPrivateComputed extends OptgroupPrivateComputed {}

export interface OptgroupReactData {}

export interface OptgroupMethods {}
export interface VxeOptgroupMethods extends OptgroupMethods {}

export interface OptgroupPrivateMethods {}
export interface VxeOptgroupPrivateMethods extends OptgroupPrivateMethods {}

export type VxeOptgroupEmits = []

export namespace VxeOptgroupDefines {
  export interface OptgroupEventParams extends VxeComponentEventParams {
    $optgroup: VxeOptgroupConstructor
  }
}

export type VxeOptgroupEventProps = {}

export interface VxeOptgroupListeners {}

export namespace VxeOptgroupEvents {}

export namespace VxeOptgroupSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeOptgroupSlots {
  /**
   * 自定义选项显示内容模板
   */
  default?: (params: VxeOptgroupSlotTypes.DefaultSlotParams) => any
}

export const Optgroup: typeof VxeOptgroup
export default VxeOptgroup
