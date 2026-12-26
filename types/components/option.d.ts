import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSlotType } from '@vxe-ui/core'
import { VxeSelectConstructor } from './select'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeOption: DefineVxeComponentApp<VxeOptionProps, VxeOptionEventProps, VxeOptionSlots, VxeOptionMethods>
export type VxeOptionComponent = DefineVxeComponentOptions<VxeOptionProps, VxeOptionEventProps>

export type VxeOptionInstance = DefineVxeComponentInstance<VxeOptionProps, VxeOptionConstructor>

export interface VxeOptionConstructor extends VxeComponentBaseOptions, VxeOptionMethods {
  props: VxeOptionProps
  context: SetupContext<VxeOptionEmits>
  getRefMaps(): OptionPrivateRef
  getComputeMaps(): OptionPrivateComputed
  renderVN: RenderFunction
}

export interface OptionPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeOptionPrivateRef extends OptionPrivateRef {}

export namespace VxeOptionPropTypes {
  /**
   * v-model 绑定值
   */
  export type Value = any
  /**
   * 显示内容
   */
  export type Label = string | number | boolean
  /**
   * 是否显示
   */
  export type Visible = boolean
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { option: any; $select: VxeSelectConstructor }) => string)
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 自定义插槽模板
   */
  export type Slots = {
    default?: string | ((params: { option: any; $select: VxeSelectConstructor }) => VxeComponentSlotType | VxeComponentSlotType[]) | null
  }
}

export interface VxeOptionProps {
  /**
   * v-model 绑定值
   */
  value?: VxeOptionPropTypes.Value
  /**
   * 显示内容
   */
  label?: VxeOptionPropTypes.Label
  /**
   * 是否显示
   */
  visible?: VxeOptionPropTypes.Visible
  /**
   * 附加 className
   */
  className?: VxeOptionPropTypes.ClassName
  /**
   * 是否禁用
   */
  disabled?: VxeOptionPropTypes.Disabled
  /**
   * 自定义插槽模板
   */
  slots?: VxeOptionPropTypes.Slots
}

export interface OptionPrivateComputed {}
export interface VxeOptionPrivateComputed extends OptionPrivateComputed {}

export interface OptionReactData {}

export interface OptionMethods {}
export interface VxeOptionMethods extends OptionMethods {}

export interface OptionPrivateMethods {}
export interface VxeOptionPrivateMethods extends OptionPrivateMethods {}

export type VxeOptionEmits = []

export namespace VxeOptionDefines {
  export interface OptionEventParams extends VxeComponentEventParams {
    $option: VxeOptionConstructor
  }
}

export type VxeOptionEventProps = {}

export interface VxeOptionListeners {}

export namespace VxeOptionEvents {}

export namespace VxeOptionSlotTypes {
  export interface DefaultSlotParams {
    option: any
  }
}

export interface VxeOptionSlots {
  /**
   * 自定义选项显示内容模板
   */
  default?: (params: VxeOptionSlotTypes.DefaultSlotParams) => any
}

export const Option: typeof VxeOption
export default VxeOption
