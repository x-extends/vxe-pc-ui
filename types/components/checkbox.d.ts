import { VxeComponentPermissionMethod, VxeComponentPermissionCodeType, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCheckbox: DefineVxeComponentApp<VxeCheckboxProps, VxeCheckboxEventProps, VxeCheckboxSlots, VxeCheckboxMethods>
export type VxeCheckboxComponent = DefineVxeComponentOptions<VxeCheckboxProps>

export type VxeCheckboxInstance = DefineVxeComponentInstance<
  {
    reactData: CheckboxReactData
  },
  VxeCheckboxProps,
  VxeCheckboxPrivateComputed,
  VxeCheckboxMethods
>

export type VxeCheckboxConstructor = VxeCheckboxInstance

export interface CheckboxPrivateRef {}
export interface VxeCheckboxPrivateRef extends CheckboxPrivateRef {}

export namespace VxeCheckboxPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | boolean | null
  /**
   * 已废弃，请使用 checked-value
   */
  export type Label = string | number
  /**
   * 是否不确定状态
   */
  export type Indeterminate = boolean
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 选中时的值
   */
  export type CheckedValue = string | number | boolean
  /**
   * 未选中时的值
   */
  export type UncheckedValue = string | number | boolean
  /**
   * 内容（支持开启国际化）
   */
  export type Content = string | number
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
}

export type VxeCheckboxProps = {
  /**
   * 尺寸
   */
  size?: VxeCheckboxPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCheckboxPropTypes.ModelValue
  /**
   * 已废弃，请使用 checked-value
   */
  label?: VxeCheckboxPropTypes.Label
  /**
   * 是否不确定状态
   */
  indeterminate?: VxeCheckboxPropTypes.Indeterminate
  /**
   * 标题
   */
  title?: VxeCheckboxPropTypes.Title
  /**
   * 选中时的值
   */
  checkedValue?: VxeCheckboxPropTypes.CheckedValue
  /**
   * 未选中时的值
   */
  uncheckedValue?: VxeCheckboxPropTypes.UncheckedValue
  /**
   * 内容（支持开启国际化）
   */
  content?: VxeCheckboxPropTypes.Content
  /**
   * 是否禁用
   */
  disabled?: VxeCheckboxPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeCheckboxPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeCheckboxPropTypes.PermissionMethod
}

export interface CheckboxPrivateComputed {}
export interface VxeCheckboxPrivateComputed extends CheckboxPrivateComputed {}

export interface CheckboxReactData {}

export interface CheckboxMethods {
  dispatchEvent(type: ValueOf<VxeCheckboxEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCheckboxMethods extends CheckboxMethods {}

export interface CheckboxPrivateMethods {}
export interface VxeCheckboxPrivateMethods extends CheckboxPrivateMethods {}

export type VxeCheckboxEmits = ['model-value', 'modelValue', 'input', 'change']

export namespace VxeCheckboxDefines {
  export interface CheckboxEventParams extends VxeComponentEventParams {
    $checkbox: VxeCheckboxConstructor
  }

  export interface ChangeParams {
    checked: boolean
    label: any
  }
  export interface ChangeEventParams extends CheckboxEventParams, ChangeParams {}
}

export type VxeCheckboxEventProps = {
  onChange?: VxeCheckboxEvents.Change
}

export interface VxeCheckboxListeners {
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeCheckboxEvents.Change
}

export namespace VxeCheckboxEvents {
  export type Change = (params: VxeCheckboxDefines.ChangeEventParams) => void
}

export namespace VxeCheckboxSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCheckboxSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeCheckboxSlotTypes.DefaultSlotParams) => any
}

export const Checkbox: typeof VxeCheckbox
export default VxeCheckbox
