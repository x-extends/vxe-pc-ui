import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, VxeComponentBaseOptions, VxeComponentPermissionCodeType, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStatusType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeAlert: DefineVxeComponentApp<VxeAlertProps, VxeAlertEventProps, VxeAlertSlots, VxeAlertMethods>
export type VxeAlertComponent = DefineVxeComponentOptions<VxeAlertProps, VxeAlertEventProps>

export type VxeAlertInstance = DefineVxeComponentInstance<VxeAlertProps, VxeAlertConstructor>

export interface VxeAlertConstructor extends VxeComponentBaseOptions, VxeAlertMethods {
  props: VxeAlertProps
  context: SetupContext<VxeAlertEmits>
  reactData: AlertReactData
  getRefMaps(): AlertPrivateRef
  getComputeMaps(): AlertPrivateComputed
  renderVN: RenderFunction
}

export interface AlertPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeAlertPrivateRef extends AlertPrivateRef {}

export namespace VxeAlertPropTypes {
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 是否显示图标
   */
  export type ShowIcon = boolean
  /**
   * 是否显示关闭按钮
   */
  export type ShowClose = boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
}

export type VxeAlertProps = {
  /**
   * 权限码
   */
  permissionCode?: VxeAlertPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeAlertPropTypes.PermissionMethod
  /**
   * 标题
   */
  title?: VxeAlertPropTypes.Title
  /**
   * 内容
   */
  content?: VxeAlertPropTypes.Content
  /**
   * 状态颜色
   */
  status?: VxeAlertPropTypes.Status
  /**
   * 是否显示图标
   */
  showIcon?: VxeAlertPropTypes.ShowIcon
  /**
   * 是否显示关闭按钮
   */
  showClose?: VxeAlertPropTypes.ShowClose
  /**
   * 图标
   */
  icon?: VxeAlertPropTypes.Icon
  /**
   * 尺寸大小
   */
  size?: VxeAlertPropTypes.Size
}

export interface AlertPrivateComputed {}
export interface VxeAlertPrivateComputed extends AlertPrivateComputed {}

export interface AlertReactData {}

export interface AlertMethods {
  dispatchEvent(type: ValueOf<VxeAlertEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeAlertMethods extends AlertMethods {}

export interface AlertPrivateMethods {}
export interface VxeAlertPrivateMethods extends AlertPrivateMethods {}

export type VxeAlertEmits = ['close']

export namespace VxeAlertDefines {
  export interface AlertEventParams extends VxeComponentEventParams {
    $alert: VxeAlertConstructor
  }
}

export type VxeAlertEventProps = {}

export interface VxeAlertListeners {}

export namespace VxeAlertEvents {}

export namespace VxeAlertSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeAlertSlots {
  default?: (params: VxeAlertSlotTypes.DefaultSlotParams) => any
  title?: (params: VxeAlertSlotTypes.DefaultSlotParams) => any
  icon?: (params: VxeAlertSlotTypes.DefaultSlotParams) => any
}

export const Alert: typeof VxeAlert
export default VxeAlert
