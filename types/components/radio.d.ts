import { VxeComponentPermissionMethod, VxeComponentPermissionCodeType, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRadio: DefineVxeComponentApp<VxeRadioProps, VxeRadioEventProps, VxeRadioSlots, VxeRadioMethods>
export type VxeRadioComponent = DefineVxeComponentOptions<VxeRadioProps>

export type VxeRadioInstance = DefineVxeComponentInstance<
  {
    reactData: RadioReactData
  },
  VxeRadioProps,
  VxeRadioPrivateComputed,
  VxeRadioMethods
>

export type VxeRadioConstructor = VxeRadioInstance

export interface RadioPrivateRef {}
export interface VxeRadioPrivateRef extends RadioPrivateRef {}

export namespace VxeRadioPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 严格模式，选中后不能取消
   */
  export type Strict = boolean
  /**
   * v-model 绑定值
   */
  export type ModelValue = any
  /**
   * 已废弃，被 checked-value 替换
   */
  export type Label = any
  /**
   * 值
   */
  export type CheckedValue = any
  /**
   * 原生 title 属性
   */
  export type Title = string | number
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
  /**
   * 原生 name 属性
   */
  export type Name = string
}

export interface VxeRadioProps {
  /**
   * 尺寸
   */
  size?: VxeRadioPropTypes.Size
  /**
   * 严格模式，选中后不能取消
   */
  strict?: VxeRadioPropTypes.Strict
  /**
   * v-model 绑定值
   */
  modelValue?: VxeRadioPropTypes.ModelValue
  /**
   * 值
   */
  checkedValue?: VxeRadioPropTypes.CheckedValue
  /**
   * 原生 title 属性
   */
  title?: VxeRadioPropTypes.Title
  /**
   * 内容（支持开启国际化）
   */
  content?: VxeRadioPropTypes.Content
  /**
   * 是否禁用
   */
  disabled?: VxeRadioPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeRadioPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeRadioPropTypes.PermissionMethod
  /**
   * 原生 name 属性
   */
  name?: VxeRadioPropTypes.Name

  /**
   * 已废弃，被 checked-value 替换
   */
  label?: VxeRadioPropTypes.Label
}

export interface RadioPrivateComputed {}
export interface VxeRadioPrivateComputed extends RadioPrivateComputed {}

export interface RadioReactData {}

export interface RadioMethods {
  dispatchEvent(type: ValueOf<VxeRadioEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeRadioMethods extends RadioMethods {}

export interface RadioPrivateMethods {}
export interface VxeRadioPrivateMethods extends RadioPrivateMethods {}

export type VxeRadioEmits = ['model-value', 'modelValue', 'input', 'change']

export namespace VxeRadioDefines {
  interface RadioEventParams extends VxeComponentEventParams {
    $radio: VxeRadioConstructor
  }

  export interface ChangeParams {
    label: any
  }
  export interface ChangeEventParams extends RadioEventParams, ChangeParams {}
}

export type VxeRadioEventProps = {
  onChange?: VxeRadioEvents.Change
}

export interface VxeRadioListeners {
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeRadioEvents.Change
}

export namespace VxeRadioEvents {
  export type Change = (params: VxeRadioDefines.ChangeEventParams) => void
}

export namespace VxeRadioSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeRadioSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeRadioSlotTypes.DefaultSlotParams) => any
}

export const Radio: typeof VxeRadio
export default VxeRadio
