import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf } from '@vxe-ui/core'
import { VxeCheckboxPropTypes } from './checkbox'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCheckboxButton: DefineVxeComponentApp<VxeCheckboxButtonProps, VxeCheckboxButtonEventProps, VxeCheckboxButtonSlots, VxeCheckboxButtonMethods>
export type VxeCheckboxButtonComponent = DefineVxeComponentOptions<VxeCheckboxButtonProps, VxeCheckboxButtonEventProps>

export type VxeCheckboxButtonInstance = DefineVxeComponentInstance<VxeCheckboxButtonProps, VxeCheckboxButtonConstructor>

export interface VxeCheckboxButtonConstructor extends VxeComponentBaseOptions, VxeCheckboxButtonMethods {
  props: VxeCheckboxButtonProps
  context: SetupContext<VxeCheckboxButtonEmits>
  reactData: CheckboxButtonReactData
  getRefMaps(): CheckboxButtonPrivateRef
  getComputeMaps(): CheckboxButtonPrivateComputed
  renderVN: RenderFunction
}

export interface CheckboxButtonPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCheckboxButtonPrivateRef extends CheckboxButtonPrivateRef {}

export namespace VxeCheckboxButtonPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeCheckboxPropTypes.Size
  /**
   * v-model 绑定值
   */
  export type ModelValue = any
  /**
   * 已废弃，请使用 checked-value
   */
  export type Label = VxeCheckboxPropTypes.Label
  /**
   * 标题
   */
  export type Title = VxeCheckboxPropTypes.Title
  /**
   * 选中时的值
   */
  export type CheckedValue = VxeCheckboxPropTypes.CheckedValue
  /**
   * 未选中时的值
   */
  export type UncheckedValue = VxeCheckboxPropTypes.UncheckedValue
  /**
   * 显示内容
   */
  export type Content = VxeCheckboxPropTypes.Content
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 是否禁用
   */
  export type Disabled = VxeCheckboxPropTypes.Disabled
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
}

export interface VxeCheckboxButtonProps {
  /**
   * 尺寸
   */
  size?: VxeCheckboxButtonPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCheckboxButtonPropTypes.ModelValue
  /**
   * 已废弃，请使用 checked-value
   */
  label?: VxeCheckboxButtonPropTypes.Label
  /**
   * 标题
   */
  title?: VxeCheckboxButtonPropTypes.Title
  /**
   * 选中时的值
   */
  checkedValue?: VxeCheckboxButtonPropTypes.CheckedValue
  /**
   * 未选中时的值
   */
  uncheckedValue?: VxeCheckboxButtonPropTypes.UncheckedValue
  /**
   * 显示内容
   */
  content?: VxeCheckboxButtonPropTypes.Content
  /**
   * 图标
   */
  icon?: VxeCheckboxButtonPropTypes.Icon
  /**
   * 是否禁用
   */
  disabled?: VxeCheckboxButtonPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeCheckboxButtonPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeCheckboxButtonPropTypes.PermissionMethod
}

export interface CheckboxButtonPrivateComputed {}
export interface VxeCheckboxButtonPrivateComputed extends CheckboxButtonPrivateComputed {}

export interface CheckboxButtonReactData {}

export interface CheckboxButtonMethods {
  dispatchEvent(type: ValueOf<VxeCheckboxButtonEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCheckboxButtonMethods extends CheckboxButtonMethods {}

export interface CheckboxButtonPrivateMethods {}
export interface VxeCheckboxButtonPrivateMethods extends CheckboxButtonPrivateMethods {}

export type VxeCheckboxButtonEmits = ['update:modelValue', 'change']

export namespace VxeCheckboxButtonDefines {
  interface CheckboxButtonEventParams extends VxeComponentEventParams {
    $checkboxButton: VxeCheckboxButtonConstructor
  }

  export interface ChangeParams {
    value: any
    label: any
  }
  export interface ChangeEventParams extends CheckboxButtonEventParams, ChangeParams {}
}

export type VxeCheckboxButtonEventProps = {
  'onUpdate:modelValue'?: VxeCheckboxButtonEvents.UpdateModelValue
  onChange?: VxeCheckboxButtonEvents.Change
}

export interface VxeCheckboxButtonListeners {
  'update:modelValue'?: VxeCheckboxButtonEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeCheckboxButtonEvents.Change
}

export namespace VxeCheckboxButtonEvents {
  export type UpdateModelValue = (modelValue: VxeCheckboxButtonPropTypes.ModelValue) => void
  export type Change = (params: VxeCheckboxButtonDefines.ChangeEventParams) => void
}

export namespace VxeCheckboxButtonSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCheckboxButtonSlots {
  default?: (params: VxeCheckboxButtonSlotTypes.DefaultSlotParams) => any
}

export const CheckboxButton: typeof VxeCheckboxButton
export default VxeCheckboxButton
