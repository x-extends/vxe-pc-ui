import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf } from '@vxe-ui/core'
import { VxeRadioPropTypes } from './radio'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRadioButton: DefineVxeComponentApp<VxeRadioButtonProps, VxeRadioButtonEventProps, VxeRadioButtonSlots, VxeRadioButtonMethods>
export type VxeRadioButtonComponent = DefineVxeComponentOptions<VxeRadioButtonProps, VxeRadioButtonEventProps>

export type VxeRadioButtonInstance = DefineVxeComponentInstance<VxeRadioButtonProps, VxeRadioButtonConstructor>

export interface VxeRadioButtonConstructor extends VxeComponentBaseOptions, VxeRadioButtonMethods {
  props: VxeRadioButtonProps
  context: SetupContext<VxeRadioButtonEmits>
  reactData: RadioButtonReactData
  getRefMaps(): RadioButtonPrivateRef
  getComputeMaps(): RadioButtonPrivateComputed
  renderVN: RenderFunction
}

export interface RadioButtonPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeRadioButtonPrivateRef extends RadioButtonPrivateRef {}

export namespace VxeRadioButtonPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeRadioPropTypes.Size
  /**
   * v-model 绑定值
   */
  export type ModelValue = any
  /**
   * 严格模式，选中后不能取消
   */
  export type Strict = boolean
  /**
   * 值
   */
  export type CheckedValue = VxeRadioPropTypes.CheckedValue
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 显示内容
   */
  export type Content = string | number
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod

  /**
   * 已废弃，被 checked-value 替换
   */
  export type Label = VxeRadioPropTypes.Label
}

export interface VxeRadioButtonProps {
  /**
   * 尺寸
   */
  size?: VxeRadioButtonPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeRadioButtonPropTypes.ModelValue
  /**
   * 严格模式，选中后不能取消
   */
  strict?: VxeRadioButtonPropTypes.Strict
  /**
   * 值
   */
  checkedValue?: VxeRadioButtonPropTypes.CheckedValue
  /**
   * 标题
   */
  title?: VxeRadioButtonPropTypes.Title
  /**
   * 显示内容
   */
  content?: VxeRadioButtonPropTypes.Content
  /**
   * 图标
   */
  icon?: VxeRadioButtonPropTypes.Icon
  /**
   * 是否禁用
   */
  disabled?: VxeRadioButtonPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeRadioButtonPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeRadioButtonPropTypes.PermissionMethod

  /**
   * 已废弃，被 checked-value 替换
   */
  label?: VxeRadioButtonPropTypes.Label
}

export interface RadioButtonPrivateComputed {}
export interface VxeRadioButtonPrivateComputed extends RadioButtonPrivateComputed {}

export interface RadioButtonReactData {}

export interface RadioButtonMethods {
  dispatchEvent(type: ValueOf<VxeRadioButtonEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeRadioButtonMethods extends RadioButtonMethods {}

export interface RadioButtonPrivateMethods {}
export interface VxeRadioButtonPrivateMethods extends RadioButtonPrivateMethods {}

export type VxeRadioButtonEmits = ['update:modelValue', 'change']

export namespace VxeRadioButtonDefines {
  interface RadioButtonEventParams extends VxeComponentEventParams {
    $radioButton: VxeRadioButtonConstructor
  }

  export interface ChangeParams {
    label: any
  }
  export interface ChangeEventParams extends RadioButtonEventParams, ChangeParams {}
}

export type VxeRadioButtonEventProps = {
  'onUpdate:modelValue'?: VxeRadioButtonEvents.UpdateModelValue
  onChange?: VxeRadioButtonEvents.Change
}

export interface VxeRadioButtonListeners {
  'update:modelValue'?: VxeRadioButtonEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeRadioButtonEvents.Change
}

export namespace VxeRadioButtonEvents {
  export type UpdateModelValue = (modelValue: VxeRadioButtonPropTypes.ModelValue) => void
  export type Change = (params: VxeRadioButtonDefines.ChangeEventParams) => void
}

export namespace VxeRadioButtonSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeRadioButtonSlots {
  default?: (params: VxeRadioButtonSlotTypes.DefaultSlotParams) => any
}

export const RadioButton: typeof VxeRadioButton
export default VxeRadioButton
