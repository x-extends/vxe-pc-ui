import { VxeComponentPermissionMethod, VxeComponentPermissionCodeType, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStatusType } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRate: DefineVxeComponentApp<VxeRateProps, VxeRateEventProps, VxeRateSlots, VxeRateMethods>
export type VxeRateComponent = DefineVxeComponentOptions<VxeRateProps>

export type VxeRateInstance = DefineVxeComponentInstance<
  {
    reactData: RateReactData
  },
  VxeRateProps,
  VxeRatePrivateComputed,
  VxeRateMethods
>

export type VxeRateConstructor = VxeRateInstance

export interface RatePrivateRef {}
export interface VxeRatePrivateRef extends RatePrivateRef {}

export namespace VxeRatePropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = undefined | null | number | string
  /**
   * 是否只读
   */
  export type Readonly = boolean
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
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
}

export interface VxeRateProps {
  /**
   * 尺寸大小
   */
  size?: VxeRatePropTypes.Size
  /**
   * v-model 绑定值
   */
  value?: VxeRatePropTypes.ModelValue
  /**
   * 是否只读
   */
  readonly?: VxeRatePropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeRatePropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeRatePropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeRatePropTypes.PermissionMethod
  /**
   * 状态颜色
   */
  status?: VxeRatePropTypes.Status
}

export interface RatePrivateComputed {}
export interface VxeRatePrivateComputed extends RatePrivateComputed {}

export interface RateReactData {
  activeValue: VxeRatePropTypes.ModelValue | null
}

export interface RateMethods {}
export interface VxeRateMethods extends RateMethods {}

export interface RatePrivateMethods {}
export interface VxeRatePrivateMethods extends RatePrivateMethods {}

export type VxeRateEmits = ['input', 'change']

export namespace VxeRateDefines {
  export interface RateEventParams extends VxeComponentEventParams {
    $rate: VxeRateConstructor
  }
}

export type VxeRateEventProps = {}

export interface VxeRateListeners {}

export namespace VxeRateEvents {}

export namespace VxeRateSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeRateSlots {
  default?: (params: VxeRateSlotTypes.DefaultSlotParams) => any
}

export const Rate: typeof VxeRate
export default VxeRate
